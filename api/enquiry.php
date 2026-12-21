<?php
/**
 * Enquiry endpoint — Hostinger / any PHP host.
 *
 * Functional twin of api/enquiry.ts, which is the Vercel edge version. Shared
 * hosting has no serverless runtime, but it does run PHP, so this closes the
 * one gap that would otherwise force a second hosting vendor.
 *
 * Whichever host is used, the browser posts to /api/enquiry and gets the same
 * JSON back, so the frontend needs no knowledge of where it is deployed.
 *
 * Configuration lives in environment variables, NOT in this file, so the API
 * key never enters the repository:
 *   RESEND_API_KEY, ENQUIRY_TO, ENQUIRY_FROM
 *
 * On Hostinger shared hosting there is NO env-var setting: hPanel's
 * environment-variables feature is documented for Node.js apps only, and
 * direct php.ini access is disabled on Web and Cloud plans. So on Hostinger
 * the config file below is the primary method, not a fallback.
 *
 * Create api/config.php (which .gitignore excludes) containing:
 *   <?php
 *   putenv('RESEND_API_KEY=re_...');
 *   putenv('ENQUIRY_TO=sales@goodluck-wic.com');
 *   putenv('ENQUIRY_FROM=website@goodluck-wic.com');
 */

declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed']);
    exit;
}

// Optional local config, for hosts without environment variables.
$configFile = __DIR__ . '/config.php';
if (is_readable($configFile)) {
    require $configFile;
}

$apiKey = getenv('RESEND_API_KEY') ?: '';
$to     = getenv('ENQUIRY_TO') ?: '';
$from   = getenv('ENQUIRY_FROM') ?: '';

if ($apiKey === '' || $to === '' || $from === '') {
    error_log('[enquiry] missing RESEND_API_KEY / ENQUIRY_TO / ENQUIRY_FROM');
    http_response_code(500);
    echo json_encode(['error' => 'Email is not configured']);
    exit;
}

$raw  = file_get_contents('php://input') ?: '';
$body = json_decode($raw, true);
if (!is_array($body)) {
    http_response_code(400);
    echo json_encode(['error' => 'Invalid JSON']);
    exit;
}

/** Trim, cap length, and never trust the type we were given. */
function field(array $b, string $k, int $max = 5000): string {
    $v = $b[$k] ?? '';
    return is_string($v) ? mb_substr(trim($v), 0, $max) : '';
}

// Honeypot: hidden from people, filled by bots. Answer 200 so the bot
// believes it succeeded and does not retry.
if (field($body, 'company_website', 200) !== '') {
    echo json_encode(['ok' => true]);
    exit;
}

$name    = field($body, 'name', 200);
$email   = field($body, 'email', 320);
$message = field($body, 'message') ?: field($body, 'notes');

if ($name === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode(['error' => 'Name and a valid email are required']);
    exit;
}

$kind = field($body, 'kind', 40) === 'quote' ? 'Quote request' : 'Contact enquiry';

$rows = [
    'Name'     => $name,
    'Email'    => $email,
    'Phone'    => field($body, 'phone', 60),
    'Company'  => field($body, 'company', 200),
    'Category' => field($body, 'category', 80),
    'Facility' => field($body, 'facility', 2000),
    'Flow'     => field($body, 'flow', 200),
    'Language' => field($body, 'locale', 8),
    'Message'  => $message,
];

$html = '<h2 style="font-family:system-ui,sans-serif">'
      . htmlspecialchars($kind, ENT_QUOTES, 'UTF-8')
      . ' — goodluck-wic.com</h2><table style="font-family:system-ui,sans-serif;border-collapse:collapse">';
foreach ($rows as $label => $value) {
    if ($value === '') {
        continue;
    }
    $html .= '<tr><td style="padding:6px 14px 6px 0;vertical-align:top;color:#5F6E84">'
           . htmlspecialchars($label, ENT_QUOTES, 'UTF-8')
           . '</td><td style="padding:6px 0;white-space:pre-wrap">'
           . htmlspecialchars($value, ENT_QUOTES, 'UTF-8')
           . '</td></tr>';
}
$html .= '</table>';

$payload = json_encode([
    'from'     => $from,
    'to'       => [$to],
    // So replying in the mail client reaches the customer, not this address.
    'reply_to' => $email,
    'subject'  => $kind . ' from ' . $name,
    'html'     => $html,
], JSON_UNESCAPED_UNICODE);

$ch = curl_init('https://api.resend.com/emails');
curl_setopt_array($ch, [
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_POST           => true,
    CURLOPT_POSTFIELDS     => $payload,
    CURLOPT_TIMEOUT        => 20,
    CURLOPT_HTTPHEADER     => [
        'Authorization: Bearer ' . $apiKey,
        'Content-Type: application/json',
    ],
]);
$response = curl_exec($ch);
$status   = (int) curl_getinfo($ch, CURLINFO_HTTP_CODE);
$curlErr  = curl_error($ch);
curl_close($ch);

if ($curlErr !== '' || $status < 200 || $status >= 300) {
    error_log('[enquiry] provider rejected: ' . $status . ' ' . $curlErr . ' ' . (string) $response);
    http_response_code(502);
    echo json_encode(['error' => 'Could not send']);
    exit;
}

echo json_encode(['ok' => true]);

#!/usr/bin/env python3
"""
Generate host configuration from the route data, for Apache and for Vercel.

Both files carry the same legacy redirects, derived from the `legacyPath`
fields in src/data/services.ts. Generating them means the two can never
disagree with each other, or drift from the routes they point at.

    python3 scripts/gen-deploy-config.py

Writes:
    public/.htaccess   Hostinger / any Apache or LiteSpeed host
    vercel.json        Vercel
"""
import json
import os
import re
import subprocess
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
APP = os.path.dirname(HERE)
SERVICES = os.path.join(APP, "src", "data", "services.ts")

MANUAL = [
    ("/index.php", "/"),
    ("/about-us.php", "/about"),
    ("/contact.php", "/contact"),
    ("/services.php", "/services"),
    ("/industrial-chemical.php", "/products/industrial-chemicals"),
    ("/footer.php", "/"),
]


def product_redirects():
    s = open(SERVICES, encoding="utf-8").read()
    pairs = []
    for b in re.split(r"\n  \{\n", s):
        slug = re.search(r"slug: '([^']+)'", b)
        cat = re.search(r"category: '([a-z]+)'", b)
        lp = re.search(r"legacyPath: '([^']+)'", b)
        if slug and cat and lp:
            pairs.append((f"/{lp.group(1)}", f"/solutions/{cat.group(1)}/{slug.group(1)}"))
    return sorted(set(pairs))


def write_vercel(pairs):
    cfg = {
        "$schema": "https://openapi.vercel.sh/vercel.json",
        "buildCommand": "npm run build",
        "outputDirectory": "dist",
        "framework": "vite",
        # 301s must be declared as redirects, NOT rewrites. A rewrite would
        # serve the new page at the old URL and return 200, which looks fine
        # to a human and quietly keeps the dead .php address in the index.
        "redirects": [
            {"source": src, "destination": dst, "permanent": True}
            for src, dst in MANUAL + pairs
        ] + [
            {"source": "/:path*.php", "destination": "/", "permanent": True},
        ],
        # Everything not a real file is handled by React Router. The /api
        # routes are excluded so the serverless function still receives them.
        "rewrites": [
            {"source": "/((?!api/).*)", "destination": "/index.html"},
        ],
        "headers": [
            {
                # Vite fingerprints /assets, so those are safe to cache forever.
                "source": "/assets/(.*)",
                "headers": [
                    {"key": "Cache-Control", "value": "public, max-age=31536000, immutable"},
                ],
            },
            {
                # index.html must never be cached, or visitors keep booting an
                # old build that points at asset hashes which no longer exist.
                "source": "/",
                "headers": [
                    {"key": "Cache-Control", "value": "no-cache, must-revalidate"},
                ],
            },
            {
                "source": "/(.*)",
                "headers": [
                    {"key": "X-Content-Type-Options", "value": "nosniff"},
                    {"key": "X-Frame-Options", "value": "SAMEORIGIN"},
                    {"key": "Referrer-Policy", "value": "strict-origin-when-cross-origin"},
                    {"key": "Permissions-Policy", "value": "geolocation=(), microphone=(), camera=()"},
                ],
            },
        ],
    }
    path = os.path.join(APP, "vercel.json")
    with open(path, "w", encoding="utf-8") as f:
        json.dump(cfg, f, indent=2)
        f.write("\n")
    return path


def main():
    pairs = product_redirects()

    # Reuse the existing Apache generator so the two stay in lockstep.
    htaccess = os.path.join(HERE, "gen-htaccess.py")
    if os.path.exists(htaccess):
        subprocess.run([sys.executable, htaccess], check=True)

    vpath = write_vercel(pairs)
    print(f"wrote {vpath}")
    print(f"  {len(pairs)} product + {len(MANUAL)} page redirects, shared with .htaccess")


if __name__ == "__main__":
    main()

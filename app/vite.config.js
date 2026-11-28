import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "node:path";
// https://vitejs.dev/config/
export default defineConfig({
    plugins: [react()],
    resolve: {
        alias: {
            "@": path.resolve(__dirname, "./src"),
        },
    },
    build: {
        outDir: "dist",
        emptyOutDir: true,
        sourcemap: false,
        target: "es2020",
    },
    server: {
        host: "0.0.0.0",
        port: 5173,
        allowedHosts: ['nonrecurently-wickless-tiffany.ngrok-free.dev'],
    },
});

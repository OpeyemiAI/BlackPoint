---
name: Imported full-stack apps
description: Durable setup lessons for imported Vite client and Express server repositories on Replit.
---

For imported repositories with separate frontend and backend packages, preserve
their existing structure and run them as two processes behind one Replit web
preview. Proxy API and WebSocket paths through the frontend so browser requests
remain same-origin.

**Why:** Replit previews expose the web process through a proxy, while a
separate backend port is not automatically the browser's same-origin endpoint.

**How to apply:** Bind the frontend to port 5000, allow proxied hosts, keep the
backend on its application port, and use a single workflow that starts both.
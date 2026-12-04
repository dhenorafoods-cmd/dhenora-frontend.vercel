# DHENORA frontend

This folder is the Vercel Root Directory.

- `index.html` is the customer storefront.
- `admin.html` is the administrator dashboard.
- `track.html`, `contact.html`, and `reset-password.html` are additional public pages.
- `/api/*` is proxied by `vercel.json` to `https://dhenora-api.onrender.com/api/*`.

Vercel settings:
- Root Directory: `dhenora-frontend`
- Framework Preset: Other
- Build Command: blank
- Output Directory: default/blank

Customer sign-in uses email + password. Customer signup also collects a unique username, Indian mobile number, and terms acceptance. No customer OTP flow is included.

Admin sign-in uses `dhenorafoods@gmail.com` as the prefilled administrator email and verifies the password through the Render API. No admin OTP/TOTP flow is included. The password is not stored in this frontend.

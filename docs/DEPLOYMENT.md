# Deployment

1. Use Node.js 20 or newer.
2. Copy `.env.example` to `.env.local` and set the production `SITE_URL`.
3. Install with `npm install` and validate with `npm run lint`, `npm run typecheck`, `npm run test`, and `npm run build`.
4. Deploy the Next.js output to a Node-compatible platform and run `npm start`.

The default `ConsoleLeadProvider` is for development only. Do not select webhook or CRM providers until endpoints, authentication, retention, privacy and operational ownership have been configured. Attachment upload is intentionally disabled until storage is configured.

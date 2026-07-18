# Deployment

1. Use Node.js 20 or newer.
2. Copy `.env.example` to `.env.local`. The formal domain is `https://www.vtw-robotics.ai`; DNS, hosting, SSL and deployment of this build still require external verification.
3. Install with `npm install` and validate with `npm run lint`, `npm run typecheck`, `npm run test`, and `npm run build`.
4. Deploy the Next.js output to a Node-compatible platform and run `npm start`.

The default `ConsoleLeadProvider` is for development only and returns `persisted: false`. Do not select webhook or CRM providers until implementation, endpoints, authentication, persistence, retention, privacy and operational ownership have been configured and tested. Attachment upload is intentionally disabled until secure storage is configured.

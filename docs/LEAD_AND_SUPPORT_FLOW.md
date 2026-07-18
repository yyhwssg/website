# Lead and support flow

## Current development state

Both `POST /api/leads` and `POST /api/support` validate JSON with Zod, strip basic markup, reject the honeypot field and apply an in-memory per-process rate limit. The default `ConsoleLeadProvider` masks email/phone details and writes sanitized data to the server log.

It does **not**:

- persist data to a database;
- send an email;
- create a CRM record;
- create a support ticket;
- notify an accountable employee;
- store attachments or remote logs;
- survive process termination;
- provide a distributed production-grade rate limit.

The development API therefore returns a non-persistent delivery state. The frontend must say that the technical test submission was received but not forwarded to an operational system.

## Production requirements

Before launch, select and configure an owned provider and operational flow:

1. Receive and validate the request.
2. Persist it before acknowledging business delivery.
3. Route sales/manufacturer/integration leads to an accountable owner.
4. Create a numbered support ticket for service incidents.
5. Notify the requester and internal owner.
6. Store attachments under an approved retention/access policy.
7. Record delivery errors and retries.
8. Define privacy, deletion, access and incident handling.

Required configuration includes CRM/database/email or webhook credentials, support routing, file storage, sender identity, retention policy and monitoring. `WebhookLeadProvider` and `CRMLeadProvider` remain explicit unconfigured interfaces; the code must not imply that they work without implementation and credentials.

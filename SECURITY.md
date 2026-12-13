# Security

- **Boundary:** stateless Cloudflare Worker. No storage, no secrets, no outbound requests, no access to user accounts or files.
- **No sign-in:** intentional, because the tools only transform the arguments they receive. Do not send confidential or personal data.
- **Limits:** request bodies over 256 KB are refused; list inputs are capped per tool; batch requests are capped at 20 messages. The Workers Free plan caps the service at 100,000 requests a day, so abuse cannot create charges.
- **Logging:** Workers observability is disabled for this service.

## Reporting a vulnerability

Contact BNM on +91 98006 01411 to arrange a secure follow-up. Do not post vulnerabilities in public issues.

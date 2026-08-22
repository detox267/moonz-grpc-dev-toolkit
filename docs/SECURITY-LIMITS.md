# Security and Operational Limits

## Authentication

The Moonz gRPC endpoint is publicly accessible and requires no authentication token.

Treat the token as a credential.

Do not commit it to Git.

Do not put it into frontend JavaScript.

Do not include it in URLs.

## Reconnection

Use bounded exponential backoff.

Recommended starting pattern:

1 second

2 seconds

4 seconds

8 seconds

15 seconds

30 seconds maximum

Add jitter for multiple workers.

## Connection limits

Current preview controls include:

5 simultaneous streams per real client IP

100 total service clients

10 second subscription handshake window

4 MiB maximum gRPC message size

approximately 15 second server heartbeat

These are operational limits and may change as Moonz capacity changes.

## Invalid authentication

Do not continuously retry a subscription filter that returns PERMISSION_DENIED.

## Invalid scope

Do not continuously retry an unchanged filter that returns PERMISSION_DENIED.

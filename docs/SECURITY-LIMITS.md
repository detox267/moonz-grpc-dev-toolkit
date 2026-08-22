# Security and Operational Limits

## Public access

The Moonz gRPC endpoint is publicly accessible.

No API key, access token or Moonz authentication credential is required.

Public access does not remove the server side Moonz scope restrictions.

## Moonz scope enforcement

Transaction subscriptions are restricted to confirmed transactions involving the Moonz program:

DBc9SEQghiJUj52YPqTKk8R4CMRgagBxi2LU1yBbeMpk

Account subscriptions are restricted to accounts directly owned by the Moonz program.

Requests outside the permitted Moonz scope are rejected.

## Current service limits

5 simultaneous streams per real client IP

100 total service clients

10 second subscription handshake window

4 MiB maximum gRPC message size

Approximately 15 second server heartbeat

Confirmed commitment only

## Reconnection

Clients should use bounded exponential backoff.

A reasonable progression is:

1 second

2 seconds

4 seconds

8 seconds

15 seconds

30 seconds maximum

Add jitter when operating multiple workers.

## PERMISSION_DENIED

This means the requested subscription exceeds the permitted Moonz scope.

Do not continuously retry an unchanged invalid filter.

## RESOURCE_EXHAUSTED

This means a stream or service capacity limit has been reached.

Back off before reconnecting.

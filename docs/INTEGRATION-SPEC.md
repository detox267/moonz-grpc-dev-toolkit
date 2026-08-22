# Moonz Geyser Integration Specification

## Endpoint

grpc.moonz.fun:443

TLS is required.

Service:

geyser.Geyser

## Program

DBc9SEQghiJUj52YPqTKk8R4CMRgagBxi2LU1yBbeMpk

The Moonz server enforces this program scope.

## Commitment

Only CONFIRMED commitment is currently accepted.

## Transaction subscription

A client may request a Moonz transaction stream using:

vote: false

failed: false

account_include:

DBc9SEQghiJUj52YPqTKk8R4CMRgagBxi2LU1yBbeMpk

The service rejects requests attempting to subscribe to unrelated program activity.

Unsupported transaction filters include:

account_exclude

account_required

signature filtering

vote: true

failed: true

non Moonz account_include values

## Account subscription

Program account updates use:

owner:

DBc9SEQghiJUj52YPqTKk8R4CMRgagBxi2LU1yBbeMpk

Only accounts directly owned by the Moonz program are included.

SPL Token accounts and token vaults are owned by the SPL Token Program and are not automatically included in this owner subscription.

## Stream limits

Maximum transaction filters per stream:

1

Maximum account filters per stream:

1

Maximum concurrent accepted streams per real client IP:

5

Global client limit:

100

Maximum gRPC message size:

4 MiB

Subscription handshake window:

10 seconds

## Heartbeats

Accepted streams receive a Yellowstone compatible server ping approximately every 15 seconds.

Clients may also send Subscribe ping messages and receive the corresponding pong.

## Supported RPCs

Subscribe

Ping

GetVersion

Other RPCs present in the protocol definition may return UNIMPLEMENTED.

## Common gRPC errors

PERMISSION_DENIED

The requested subscription is outside the permitted Moonz scope.

PERMISSION_DENIED

Requested subscription exceeds the permitted Moonz scope.

RESOURCE_EXHAUSTED

Connection or stream limit reached.

UNIMPLEMENTED

The requested RPC exists in the protobuf but is not implemented by Moonz.

## Canonical Moonz program metadata

The exact verified Anchor IDL is included at:

`idl/aaped_launch.json`

Canonical instruction definitions and discriminators:

`docs/CANONICAL-INSTRUCTIONS.md`

Canonical event definitions and discriminators:

`docs/CANONICAL-EVENTS.md`

Moonz owned account definitions:

`docs/PROGRAM-ACCOUNTS.md`

PDA seed definitions:

`docs/PDA-SEEDS.md`

Indexer reference:

`docs/INDEXING-GUIDE.md`

Verified source and executable information:

`docs/PROGRAM-VERIFICATION.md`

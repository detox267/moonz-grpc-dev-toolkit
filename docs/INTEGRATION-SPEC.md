# Moonz gRPC Integration Specification

## Endpoint

grpc.moonz.fun:443

Transport: TLS and HTTP/2 gRPC

Service: geyser.Geyser

Authentication: None

Access: Public

## Network

Solana Mainnet

## Moonz Program

DBc9SEQghiJUj52YPqTKk8R4CMRgagBxi2LU1yBbeMpk

Moonz program scope is enforced server side.

## Commitment

Only CONFIRMED is currently accepted.

## Supported RPCs

Geyser.Subscribe

Geyser.Ping

Geyser.GetVersion

Other Yellowstone RPCs may return UNIMPLEMENTED.

## Transaction subscriptions

A stream may contain at most one transaction filter.

Transactions are restricted to confirmed transactions involving the Moonz Program ID.

The service rejects attempts to subscribe to unrelated programs or broaden the permitted transaction scope.

Unsupported transaction filter features include account exclusions, required accounts, signature filtering, failed transactions and vote transactions.

## Account subscriptions

A stream may contain at most one account filter.

Accounts are restricted to accounts directly owned by the Moonz program.

SPL Token accounts and vaults are owned by the SPL Token Program and are not part of this owner scoped account stream.

Individual account address filters, account data filters and account data slices are not currently supported.

## Heartbeats

Accepted streams receive a Yellowstone compatible server heartbeat approximately every 15 seconds.

Clients may send Subscribe ping requests and receive the corresponding pong.

## Current limits

5 simultaneous streams per real client IP

100 total service clients

10 second subscription handshake window

4 MiB maximum gRPC message size

## PERMISSION_DENIED

The requested subscription exceeds the permitted Moonz scope.

## RESOURCE_EXHAUSTED

A per client or global service capacity limit has been reached.

## UNIMPLEMENTED

The requested RPC is not implemented by the Moonz bridge.

## Compatibility note

The Moonz endpoint is Yellowstone compatible but is not a validator native Geyser plugin.

Account updates expose write_version = 0 because the current upstream account source does not provide validator native write version semantics.

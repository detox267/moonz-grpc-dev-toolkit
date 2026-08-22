# Protocol Definitions

This directory contains the protocol definitions used by the Moonz Yellowstone compatible gRPC interface.

## Files

`geyser.proto`

`solana-storage.proto`

## Upstream

These protocol definitions originate from:

`https://github.com/rpcpool/yellowstone-grpc`

Upstream directory:

`yellowstone-grpc-proto/proto/`

The upstream project explicitly licenses the `yellowstone-grpc-proto` directory under Apache-2.0.

See:

`../THIRD-PARTY-NOTICES.md`

and:

`../licenses/Apache-2.0-Yellowstone.txt`

## Moonz compatibility

Including the upstream protobuf definitions does not mean that Moonz implements every RPC, filter or semantic available from a validator native Yellowstone deployment.

Supported Moonz functionality is documented in:

`../docs/INTEGRATION-SPEC.md`

and:

`../docs/KNOWN-LIMITATIONS.md`

# Moonz Program Geyser

Moonz provides a Yellowstone compatible gRPC interface for developers and data integrations that need live activity associated with the Moonz Solana program.

## Endpoint

Network: Solana Mainnet

Endpoint:

grpc.moonz.fun:443

Program:

DBc9SEQghiJUj52YPqTKk8R4CMRgagBxi2LU1yBbeMpk

Transport:

TLS + HTTP/2 + gRPC

Service:

geyser.Geyser

Commitment:

CONFIRMED

Current service version:

moonz-program-geyser/0.7.0

## Authentication

None.

The Moonz gRPC endpoint is publicly accessible and does not require an API key, access token or Moonz authentication credential.
## Supported functionality

Moonz currently supports:

Geyser.Subscribe

Geyser.Ping

Geyser.GetVersion

The Subscribe stream supports confirmed Moonz program transactions and accounts directly owned by the Moonz program.

Subscription scope is enforced by the server.

Clients cannot use this endpoint as a general Solana firehose.

## Protocol files

Validated Yellowstone protocol definitions are included in the proto directory.

See:

PROTOCOL-CHECKSUMS.txt

## Node example

A working Node example is provided under:

examples/node

Run:

npm ci

Then create:

.env

from the supplied .env.example. No authentication token is required.

Connection test:

node client.js --check

Live subscription:

node client.js

## Compatibility note

This service is a Yellowstone compatible Moonz bridge.

It is not a validator native Geyser plugin.

The current upstream account source does not expose native validator write_version information.

Moonz therefore reports account write_version as 0.

Consumers must not interpret this value as a validator native write ordering value.

Read the documentation in the docs directory before production integration.

## Authoritative Program Metadata

The developer kit includes the exact verified Moonz Anchor IDL and canonical program metadata.

Verified program source:

`https://github.com/detox267/moonz-launchpad/tree/91b5e18452e44d9889493cb788f3eae2536c9884`

Verified commit:

`91b5e18452e44d9889493cb788f3eae2536c9884`

IDL:

`idl/aaped_launch.json`

IDL SHA256:

`06e8d2ce708fde49702f4f2f2cde74f362de20f96840278fe67992c1f2e84183`

Additional integration references:

* `docs/PROGRAM-VERIFICATION.md`
* `docs/PROGRAM-METADATA.md`
* `docs/CANONICAL-INSTRUCTIONS.md`
* `docs/CANONICAL-EVENTS.md`
* `docs/PROGRAM-ACCOUNTS.md`
* `docs/PDA-SEEDS.md`
* `docs/INDEXING-GUIDE.md`

## Third Party Protocol Licensing

The bundled Yellowstone protocol definitions under `proto/` originate from the Triton One Yellowstone gRPC project.

Those upstream protocol definitions are licensed under Apache-2.0.

See:

* `THIRD-PARTY-NOTICES.md`
* `licenses/Apache-2.0-Yellowstone.txt`
* `proto/README.md`

## License

Moonz authored files in this developer integration kit are licensed under the Apache License, Version 2.0.

See:

* `LICENSE`
* `NOTICE`

Bundled Yellowstone protocol definitions have separate upstream attribution documented in:

* `THIRD-PARTY-NOTICES.md`
* `licenses/Apache-2.0-Yellowstone.txt`

No API key or Moonz authentication token is required.

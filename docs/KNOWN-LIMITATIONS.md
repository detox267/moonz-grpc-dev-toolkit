# Known Limitations

## Not validator native Geyser

The Moonz service uses Yellowstone compatible protocol messages but is not a validator native Geyser plugin.

Integrators must not assume every field available from a native Yellowstone provider is populated.

## write_version

Native validator write_version data is not available from the current Moonz upstream account source.

Moonz account updates currently expose:

write_version = 0

Do not use this field for native validator write ordering.

## Commitment

Only confirmed commitment is currently supported.

## Account ownership scope

The account stream is limited to accounts owned directly by the Moonz program.

It is not a general SPL Token account stream.

## Historical replay

Historical replay is not currently part of the public integration interface.

The service is intended as a live Moonz program stream.

## General Solana data

Moonz deliberately rejects subscriptions for unrelated Solana programs, accounts and transactions.

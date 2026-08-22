# Moonz Program Account Types

The verified IDL declares two Moonz owned account types.

## `LaunchEscrow`

Discriminator: `93, 81, 13, 55, 235, 248, 79, 165`

| Field | Type |
| --- | --- |
| `bump` | `u8` |
| `escrow_sol_bump` | `u8` |
| `creator` | `pubkey` |
| `mint` | `pubkey` |
| `create_fee_lamports` | `u64` |
| `dev_buy_lamports` | `u64` |
| `dev_buy_min_tokens_out` | `u64` |
| `deposited_lamports` | `u64` |
| `metadata_commitment` | `[u8; 32]` |
| `created_at` | `i64` |
| `initialized` | `bool` |
| `executed` | `bool` |
| `refunded` | `bool` |

## `LaunchState`

Discriminator: `190, 149, 142, 151, 19, 196, 133, 100`

| Field | Type |
| --- | --- |
| `bump` | `u8` |
| `escrow_sol_bump` | `u8` |
| `state` | `u8` |
| `dev_buy_done` | `bool` |
| `escrow_settled` | `bool` |
| `metadata_initialized` | `bool` |
| `mint_finalized` | `bool` |
| `mint` | `pubkey` |
| `creator` | `pubkey` |
| `metadata_commitment` | `[u8; 32]` |
| `sale_vault` | `pubkey` |
| `lp_vault` | `pubkey` |
| `treasury_wsol_vault` | `pubkey` |
| `treasury_usdc_vault` | `pubkey` |
| `escrow_sol_vault` | `pubkey` |
| `sale_supply` | `u64` |
| `tokens_sold` | `u64` |
| `sol_collected` | `u128` |
| `quote_asset` | `u8` |
| `pending_quote_asset` | `u8` |
| `last_pool_switch_ts` | `i64` |
| `switch_started_at` | `i64` |
| `switch_fee_escrowed_lamports` | `u64` |
| `switch_amount_in` | `u64` |
| `switch_min_amount_out` | `u64` |
| `switch_swap_executed` | `bool` |
| `last_trade_ts` | `i64` |
| `metadata` | `pubkey` |

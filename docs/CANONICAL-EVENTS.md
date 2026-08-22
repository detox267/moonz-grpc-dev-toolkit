# Canonical Moonz Events

These are the canonical Anchor event names used by the verified Moonz program.

Indexers should preserve the exact event names and discriminators shown below.

## `AmmBuyEvent`

Discriminator: `49, 113, 75, 208, 243, 103, 62, 31`

| Field | Type |
| --- | --- |
| `mint` | `pubkey` |
| `user` | `pubkey` |
| `quote_asset` | `u8` |
| `input_amount` | `u64` |
| `input_mint` | `pubkey` |
| `output_amount` | `u64` |
| `output_mint` | `pubkey` |
| `quote_amount` | `u64` |
| `token_amount` | `u64` |
| `trade_fee` | `u64` |
| `creator_fee` | `u64` |
| `platform_fee` | `u64` |
| `lp_fee` | `u64` |
| `tokens_sold_total` | `u64` |
| `quote_collected_total` | `u64` |
| `timestamp` | `i64` |

## `AmmSellEvent`

Discriminator: `213, 236, 52, 41, 192, 148, 213, 124`

| Field | Type |
| --- | --- |
| `mint` | `pubkey` |
| `user` | `pubkey` |
| `quote_asset` | `u8` |
| `input_amount` | `u64` |
| `input_mint` | `pubkey` |
| `output_amount` | `u64` |
| `output_mint` | `pubkey` |
| `quote_amount` | `u64` |
| `token_amount` | `u64` |
| `trade_fee` | `u64` |
| `creator_fee` | `u64` |
| `platform_fee` | `u64` |
| `lp_fee` | `u64` |
| `tokens_sold_total` | `u64` |
| `quote_collected_total` | `u64` |
| `timestamp` | `i64` |

## `BuyEvent`

Discriminator: `103, 244, 82, 31, 44, 245, 119, 119`

| Field | Type |
| --- | --- |
| `mint` | `pubkey` |
| `user` | `pubkey` |
| `quote_asset` | `u8` |
| `input_amount` | `u64` |
| `input_mint` | `pubkey` |
| `output_amount` | `u64` |
| `output_mint` | `pubkey` |
| `quote_amount` | `u64` |
| `token_amount` | `u64` |
| `trade_fee` | `u64` |
| `creator_fee` | `u64` |
| `platform_fee` | `u64` |
| `lp_fee` | `u64` |
| `tokens_sold_total` | `u64` |
| `quote_collected_total` | `u64` |
| `timestamp` | `i64` |

## `ClaimFeesEvent`

Discriminator: `99, 18, 253, 103, 60, 21, 60, 242`

| Field | Type |
| --- | --- |
| `creator` | `pubkey` |
| `fee_mint` | `pubkey` |
| `amount` | `u64` |

## `CreatedTxn`

Discriminator: `119, 190, 1, 35, 228, 218, 129, 94`

| Field | Type |
| --- | --- |
| `mint` | `pubkey` |
| `devbuy` | `u64` |
| `curve_change` | `u64` |
| `ipfs_cid` | `string` |

## `LaunchEscrowFundedEvent`

Discriminator: `166, 152, 140, 151, 243, 216, 190, 96`

| Field | Type |
| --- | --- |
| `mint` | `pubkey` |
| `creator` | `pubkey` |
| `create_fee_lamports` | `u64` |
| `dev_buy_lamports` | `u64` |
| `dev_buy_min_tokens_out` | `u64` |
| `deposited_lamports` | `u64` |

## `LaunchEscrowRefundedEvent`

Discriminator: `169, 205, 96, 195, 46, 162, 151, 230`

| Field | Type |
| --- | --- |
| `mint` | `pubkey` |
| `creator` | `pubkey` |
| `refunded_lamports` | `u64` |

## `MigratedEvent`

Discriminator: `141, 208, 161, 247, 69, 106, 122, 55`

| Field | Type |
| --- | --- |
| `mint` | `pubkey` |

## `PoolSwitchCancelledEvent`

Discriminator: `169, 193, 202, 205, 31, 56, 222, 167`

| Field | Type |
| --- | --- |
| `mint` | `pubkey` |
| `creator` | `pubkey` |
| `active_asset` | `u8` |
| `cancelled_at` | `i64` |

## `PoolSwitchCompletedEvent`

Discriminator: `117, 236, 53, 80, 203, 251, 72, 181`

| Field | Type |
| --- | --- |
| `mint` | `pubkey` |
| `creator` | `pubkey` |
| `new_asset` | `u8` |

## `PoolSwitchStartedEvent`

Discriminator: `12, 17, 8, 74, 0, 167, 14, 157`

| Field | Type |
| --- | --- |
| `mint` | `pubkey` |
| `creator` | `pubkey` |
| `from_asset` | `u8` |
| `to_asset` | `u8` |
| `amount_in` | `u64` |
| `min_amount_out` | `u64` |
| `switch_fee_lamports` | `u64` |

## `PoolSwitchSwapExecutedEvent`

Discriminator: `161, 234, 176, 65, 168, 56, 239, 74`

| Field | Type |
| --- | --- |
| `mint` | `pubkey` |
| `executor` | `pubkey` |
| `from_asset` | `u8` |
| `to_asset` | `u8` |
| `amount_in` | `u64` |
| `amount_out` | `u64` |
| `source_remaining` | `u64` |
| `destination_balance` | `u64` |

## `SellEvent`

Discriminator: `62, 47, 55, 10, 165, 3, 220, 42`

| Field | Type |
| --- | --- |
| `mint` | `pubkey` |
| `user` | `pubkey` |
| `quote_asset` | `u8` |
| `input_amount` | `u64` |
| `input_mint` | `pubkey` |
| `output_amount` | `u64` |
| `output_mint` | `pubkey` |
| `quote_amount` | `u64` |
| `token_amount` | `u64` |
| `trade_fee` | `u64` |
| `creator_fee` | `u64` |
| `platform_fee` | `u64` |
| `lp_fee` | `u64` |
| `tokens_sold_total` | `u64` |
| `quote_collected_total` | `u64` |
| `timestamp` | `i64` |

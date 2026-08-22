# Moonz Indexing Guide

## Recommended event indexing

For complete Moonz lifecycle coverage, index all canonical events emitted by the program.

* `AmmBuyEvent` discriminator `49, 113, 75, 208, 243, 103, 62, 31`
* `AmmSellEvent` discriminator `213, 236, 52, 41, 192, 148, 213, 124`
* `BuyEvent` discriminator `103, 244, 82, 31, 44, 245, 119, 119`
* `ClaimFeesEvent` discriminator `99, 18, 253, 103, 60, 21, 60, 242`
* `CreatedTxn` discriminator `119, 190, 1, 35, 228, 218, 129, 94`
* `LaunchEscrowFundedEvent` discriminator `166, 152, 140, 151, 243, 216, 190, 96`
* `LaunchEscrowRefundedEvent` discriminator `169, 205, 96, 195, 46, 162, 151, 230`
* `MigratedEvent` discriminator `141, 208, 161, 247, 69, 106, 122, 55`
* `PoolSwitchCancelledEvent` discriminator `169, 193, 202, 205, 31, 56, 222, 167`
* `PoolSwitchCompletedEvent` discriminator `117, 236, 53, 80, 203, 251, 72, 181`
* `PoolSwitchStartedEvent` discriminator `12, 17, 8, 74, 0, 167, 14, 157`
* `PoolSwitchSwapExecutedEvent` discriminator `161, 234, 176, 65, 168, 56, 239, 74`
* `SellEvent` discriminator `62, 47, 55, 10, 165, 3, 220, 42`

## Canonical instruction names

If instruction level indexing is required, the verified program exposes these exact instruction names:

* `abort_pool_switch_route_invalid` discriminator `61, 10, 49, 16, 80, 90, 94, 143`
* `amm_buy_usdc` discriminator `83, 76, 243, 144, 63, 114, 67, 204`
* `amm_sell_usdc` discriminator `106, 86, 126, 169, 50, 179, 73, 176`
* `begin_pool_switch` discriminator `166, 172, 182, 250, 62, 116, 234, 35`
* `buy` discriminator `102, 6, 61, 18, 1, 218, 235, 234`
* `cancel_initialized_launch` discriminator `35, 217, 222, 66, 56, 106, 102, 238`
* `cancel_pool_switch` discriminator `48, 24, 78, 137, 30, 205, 254, 152`
* `claim_fees` discriminator `82, 251, 233, 156, 12, 52, 184, 202`
* `complete_pool_switch` discriminator `125, 23, 191, 7, 218, 13, 161, 249`
* `dev_buy_start_curve_from_escrow` discriminator `80, 105, 8, 206, 163, 34, 86, 66`
* `execute_pool_switch_swap` discriminator `92, 152, 92, 50, 223, 231, 58, 252`
* `finalize_mint_authorities` discriminator `173, 69, 87, 229, 58, 62, 113, 169`
* `fund_launch_escrow` discriminator `123, 72, 12, 85, 142, 93, 105, 205`
* `initialize_launch` discriminator `90, 201, 220, 142, 112, 253, 100, 13`
* `initialize_metadata` discriminator `35, 215, 241, 156, 122, 208, 206, 212`
* `refund_launch_escrow` discriminator `44, 206, 175, 102, 2, 232, 13, 23`
* `sell` discriminator `51, 230, 133, 164, 1, 127, 131, 173`
* `settle_escrow_to_platform` discriminator `200, 207, 226, 74, 142, 252, 231, 221`

Do not rename these values in an integration schema that claims to expose canonical Moonz instruction or event names.

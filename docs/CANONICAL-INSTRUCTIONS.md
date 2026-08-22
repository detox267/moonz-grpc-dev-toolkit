# Canonical Moonz Instructions

Program:

`DBc9SEQghiJUj52YPqTKk8R4CMRgagBxi2LU1yBbeMpk`

These names and discriminators are generated directly from the verified Anchor IDL.

## `abort_pool_switch_route_invalid`

Discriminator: `61, 10, 49, 16, 80, 90, 94, 143`

Arguments: none

Accounts:

| Name | Writable | Signer | PDA |
| --- | --- | --- | --- |
| `platform_signer` | yes | yes | no |
| `launch_state` | yes | no | yes |
| `creator` | yes | no | no |

## `amm_buy_usdc`

Discriminator: `83, 76, 243, 144, 63, 114, 67, 204`

Arguments:

| Name | Type |
| --- | --- |
| `usdc_in` | `u64` |
| `min_tokens_out` | `u64` |

Accounts:

| Name | Writable | Signer | PDA |
| --- | --- | --- | --- |
| `buyer` | yes | yes | no |
| `launch_state` | yes | no | yes |
| `lp_vault` | yes | no | no |
| `buyer_ata` | yes | no | no |
| `buyer_usdc_ata` | yes | no | no |
| `treasury_usdc_vault` | yes | no | no |
| `creator_fee_authority` | no | no | yes |
| `creator_fee_usdc_vault` | yes | no | no |
| `platform_usdc_ata` | yes | no | no |
| `token_program` | no | no | no |

## `amm_sell_usdc`

Discriminator: `106, 86, 126, 169, 50, 179, 73, 176`

Arguments:

| Name | Type |
| --- | --- |
| `tokens_in` | `u64` |
| `min_usdc_out` | `u64` |

Accounts:

| Name | Writable | Signer | PDA |
| --- | --- | --- | --- |
| `seller` | yes | yes | no |
| `launch_state` | yes | no | yes |
| `lp_vault` | yes | no | no |
| `seller_ata` | yes | no | no |
| `seller_usdc_ata` | yes | no | no |
| `treasury_usdc_vault` | yes | no | no |
| `creator_fee_authority` | no | no | yes |
| `creator_fee_usdc_vault` | yes | no | no |
| `platform_usdc_ata` | yes | no | no |
| `token_program` | no | no | no |

## `begin_pool_switch`

Discriminator: `166, 172, 182, 250, 62, 116, 234, 35`

Arguments:

| Name | Type |
| --- | --- |
| `target_quote_asset` | `u8` |
| `expected_pool_amount` | `u64` |
| `min_amount_out` | `u64` |

Accounts:

| Name | Writable | Signer | PDA |
| --- | --- | --- | --- |
| `creator` | yes | yes | no |
| `launch_state` | yes | no | yes |
| `source_quote_vault` | no | no | no |
| `platform_wallet` | yes | no | no |
| `system_program` | no | no | no |

## `buy`

Discriminator: `102, 6, 61, 18, 1, 218, 235, 234`

Arguments:

| Name | Type |
| --- | --- |
| `wsol_in` | `u64` |
| `min_tokens_out` | `u64` |

Accounts:

| Name | Writable | Signer | PDA |
| --- | --- | --- | --- |
| `buyer` | yes | yes | no |
| `launch_state` | yes | no | yes |
| `sale_vault` | yes | no | no |
| `lp_vault` | yes | no | no |
| `buyer_ata` | yes | no | no |
| `buyer_wsol_ata` | yes | no | no |
| `treasury_wsol_vault` | yes | no | no |
| `creator_fee_authority` | no | no | yes |
| `creator_fee_wsol_vault` | yes | no | no |
| `platform_wsol_ata` | yes | no | no |
| `token_program` | no | no | no |

## `cancel_initialized_launch`

Discriminator: `35, 217, 222, 66, 56, 106, 102, 238`

Arguments: none

Accounts:

| Name | Writable | Signer | PDA |
| --- | --- | --- | --- |
| `creator` | yes | yes | no |
| `mint` | no | no | no |
| `launch_escrow` | yes | no | yes |
| `launch_state` | yes | no | yes |
| `escrow_sol_vault` | yes | no | yes |
| `system_program` | no | no | no |

## `cancel_pool_switch`

Discriminator: `48, 24, 78, 137, 30, 205, 254, 152`

Arguments: none

Accounts:

| Name | Writable | Signer | PDA |
| --- | --- | --- | --- |
| `launch_state` | yes | no | yes |
| `creator` | yes | yes | no |
| `treasury_wsol_vault` | yes | no | no |
| `treasury_usdc_vault` | yes | no | no |

## `claim_fees`

Discriminator: `82, 251, 233, 156, 12, 52, 184, 202`

Arguments: none

Accounts:

| Name | Writable | Signer | PDA |
| --- | --- | --- | --- |
| `creator` | yes | yes | no |
| `creator_fee_authority` | no | no | yes |
| `creator_fee_vault` | yes | no | no |
| `creator_receiver_ata` | yes | no | no |
| `token_program` | no | no | no |

## `complete_pool_switch`

Discriminator: `125, 23, 191, 7, 218, 13, 161, 249`

Arguments: none

Accounts:

| Name | Writable | Signer | PDA |
| --- | --- | --- | --- |
| `platform_signer` | no | no | no |
| `platform_fee_receiver` | yes | no | no |
| `launch_state` | yes | no | yes |
| `treasury_wsol_vault` | yes | no | no |
| `treasury_usdc_vault` | yes | no | no |

## `dev_buy_start_curve_from_escrow`

Discriminator: `80, 105, 8, 206, 163, 34, 86, 66`

Arguments:

| Name | Type |
| --- | --- |
| `min_tokens_out` | `u64` |
| `ipfs_cid` | `string` |

Accounts:

| Name | Writable | Signer | PDA |
| --- | --- | --- | --- |
| `platform_signer` | yes | yes | no |
| `mint` | no | no | no |
| `launch_escrow` | yes | no | yes |
| `launch_state` | yes | no | yes |
| `escrow_sol_vault` | yes | no | yes |
| `creator_receiver` | yes | no | no |
| `sale_vault` | yes | no | no |
| `creator_ata` | yes | no | no |
| `treasury_wsol_vault` | yes | no | no |
| `creator_fee_authority` | no | no | yes |
| `creator_fee_wsol_vault` | yes | no | no |
| `platform_wsol_ata` | yes | no | no |
| `token_program` | no | no | no |
| `system_program` | no | no | no |

## `execute_pool_switch_swap`

Discriminator: `92, 152, 92, 50, 223, 231, 58, 252`

Arguments:

| Name | Type |
| --- | --- |
| `swap_data` | `bytes` |

Accounts:

| Name | Writable | Signer | PDA |
| --- | --- | --- | --- |
| `platform_signer` | yes | yes | no |
| `launch_state` | yes | no | yes |
| `source_quote_vault` | yes | no | no |
| `destination_quote_vault` | yes | no | no |
| `swap_program` | no | no | no |

## `finalize_mint_authorities`

Discriminator: `173, 69, 87, 229, 58, 62, 113, 169`

Arguments:

| Name | Type |
| --- | --- |
| `_metadata_bump` | `u8` |

Accounts:

| Name | Writable | Signer | PDA |
| --- | --- | --- | --- |
| `platform_signer` | no | yes | no |
| `mint_authority` | no | no | yes |
| `mint` | yes | no | no |
| `launch_state` | yes | no | yes |
| `metadata` | yes | no | yes |
| `token_program` | no | no | no |
| `launch_escrow` | no | no | yes |

## `fund_launch_escrow`

Discriminator: `123, 72, 12, 85, 142, 93, 105, 205`

Arguments:

| Name | Type |
| --- | --- |
| `dev_buy_lamports` | `u64` |
| `dev_buy_min_tokens_out` | `u64` |
| `metadata_commitment` | `[u8; 32]` |

Accounts:

| Name | Writable | Signer | PDA |
| --- | --- | --- | --- |
| `creator` | yes | yes | no |
| `mint` | no | yes | no |
| `launch_escrow` | yes | no | yes |
| `escrow_sol_vault` | yes | no | yes |
| `system_program` | no | no | no |
| `rent` | no | no | no |

## `initialize_launch`

Discriminator: `90, 201, 220, 142, 112, 253, 100, 13`

Arguments:

| Name | Type |
| --- | --- |
| `params` | `InitializeParams` |

Accounts:

| Name | Writable | Signer | PDA |
| --- | --- | --- | --- |
| `platform_signer` | yes | yes | no |
| `mint_authority` | no | no | yes |
| `mint` | yes | no | no |
| `launch_escrow` | yes | no | yes |
| `wsol_mint` | no | no | no |
| `usdc_mint` | no | no | no |
| `launch_state` | yes | no | yes |
| `sale_vault` | yes | no | yes |
| `lp_vault` | yes | no | yes |
| `treasury_wsol_vault` | yes | no | yes |
| `treasury_usdc_vault` | yes | no | yes |
| `escrow_sol_vault` | yes | no | yes |
| `token_program` | no | no | no |
| `system_program` | no | no | no |
| `rent` | no | no | no |

## `initialize_metadata`

Discriminator: `35, 215, 241, 156, 122, 208, 206, 212`

Arguments:

| Name | Type |
| --- | --- |
| `_metadata_bump` | `u8` |
| `params` | `MetadataParams` |

Accounts:

| Name | Writable | Signer | PDA |
| --- | --- | --- | --- |
| `payer` | yes | yes | no |
| `mint_authority` | no | no | yes |
| `mint` | yes | no | no |
| `launch_state` | yes | no | yes |
| `metadata` | yes | no | yes |
| `token_metadata_program` | no | no | no |
| `system_program` | no | no | no |
| `rent` | no | no | no |
| `launch_escrow` | no | no | yes |

## `refund_launch_escrow`

Discriminator: `44, 206, 175, 102, 2, 232, 13, 23`

Arguments: none

Accounts:

| Name | Writable | Signer | PDA |
| --- | --- | --- | --- |
| `creator` | yes | yes | no |
| `mint` | no | no | no |
| `launch_escrow` | yes | no | yes |
| `escrow_sol_vault` | yes | no | yes |
| `system_program` | no | no | no |

## `sell`

Discriminator: `51, 230, 133, 164, 1, 127, 131, 173`

Arguments:

| Name | Type |
| --- | --- |
| `tokens_in` | `u64` |
| `min_wsol_out` | `u64` |

Accounts:

| Name | Writable | Signer | PDA |
| --- | --- | --- | --- |
| `seller` | yes | yes | no |
| `launch_state` | yes | no | yes |
| `sale_vault` | yes | no | no |
| `lp_vault` | yes | no | no |
| `seller_ata` | yes | no | no |
| `seller_wsol_ata` | yes | no | no |
| `treasury_wsol_vault` | yes | no | no |
| `creator_fee_authority` | no | no | yes |
| `creator_fee_wsol_vault` | yes | no | no |
| `platform_wsol_ata` | yes | no | no |
| `token_program` | no | no | no |

## `settle_escrow_to_platform`

Discriminator: `200, 207, 226, 74, 142, 252, 231, 221`

Arguments: none

Accounts:

| Name | Writable | Signer | PDA |
| --- | --- | --- | --- |
| `platform_signer` | yes | yes | no |
| `mint` | no | no | no |
| `launch_state` | yes | no | yes |
| `launch_escrow` | yes | no | yes |
| `launch_fee_receiver` | yes | no | no |
| `escrow_sol_vault` | yes | no | yes |
| `system_program` | no | no | no |

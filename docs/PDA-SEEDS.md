# Moonz PDA Seed Definitions

These PDA definitions are derived directly from the verified Anchor IDL.

Program ID:

`DBc9SEQghiJUj52YPqTKk8R4CMRgagBxi2LU1yBbeMpk`

## `creator_fee_authority`

Seeds:

```text
b"creator_fees"
<creator>
```

PDA program:

Moonz program

Used by instructions:

`amm_buy_usdc`, `amm_sell_usdc`, `buy`, `claim_fees`, `dev_buy_start_curve_from_escrow`, `sell`

## `escrow_sol_vault`

Seeds:

```text
b"escrow_sol"
<mint>
```

PDA program:

Moonz program

Used by instructions:

`cancel_initialized_launch`, `dev_buy_start_curve_from_escrow`, `fund_launch_escrow`, `initialize_launch`, `refund_launch_escrow`, `settle_escrow_to_platform`

## `launch_escrow`

Seeds:

```text
b"launch_escrow"
<mint>
```

PDA program:

Moonz program

Used by instructions:

`cancel_initialized_launch`, `dev_buy_start_curve_from_escrow`, `finalize_mint_authorities`, `fund_launch_escrow`, `initialize_launch`, `initialize_metadata`, `refund_launch_escrow`, `settle_escrow_to_platform`

## `launch_state`

Seeds:

```text
b"launch_state"
<mint>
```

PDA program:

Moonz program

Used by instructions:

`abort_pool_switch_route_invalid`, `amm_buy_usdc`, `amm_sell_usdc`, `begin_pool_switch`, `buy`, `cancel_initialized_launch`, `cancel_pool_switch`, `complete_pool_switch`, `dev_buy_start_curve_from_escrow`, `execute_pool_switch_swap`, `finalize_mint_authorities`, `initialize_launch`, `initialize_metadata`, `sell`, `settle_escrow_to_platform`

## `lp_vault`

Seeds:

```text
b"lp_vault"
<mint>
```

PDA program:

Moonz program

Used by instructions:

`initialize_launch`

## `metadata`

Seeds:

```text
b"metadata"
metaqbxxUerdq28cj1RbAWkYQm3ybzjb6a8bt518x1s
<mint>
```

PDA program:

`metaqbxxUerdq28cj1RbAWkYQm3ybzjb6a8bt518x1s`

Used by instructions:

`finalize_mint_authorities`, `initialize_metadata`

## `mint_authority`

Seeds:

```text
b"mint_authority"
```

PDA program:

Moonz program

Used by instructions:

`finalize_mint_authorities`, `initialize_launch`, `initialize_metadata`

## `sale_vault`

Seeds:

```text
b"sale_vault"
<mint>
```

PDA program:

Moonz program

Used by instructions:

`initialize_launch`

## `treasury_usdc_vault`

Seeds:

```text
b"treasury_usdc"
<mint>
```

PDA program:

Moonz program

Used by instructions:

`initialize_launch`

## `treasury_wsol_vault`

Seeds:

```text
b"treasury_wsol"
<mint>
```

PDA program:

Moonz program

Used by instructions:

`initialize_launch`

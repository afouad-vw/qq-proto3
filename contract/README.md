# The typed contract

`src/contract/contract.ts` is the contract every screen calls; `src/contract/seedAdapter.ts` answers it from the seed. The OpenAPI document the backend implements is generated from the Entity and Data Model Brief once the CTO confirms storage and keys; until then the TypeScript interface is the contract, and its shapes come from `seed/schema.ts`.

import {
  ensureDistinctStellarFields,
  validateExactStellarFields,
  validateStellarPublicKey,
  type ValidationResult,
} from '@stellarmint/stellar-core'

const assetAddressSpecs = [
  { field: 'issuerPublicKey', kind: 'publicKey' },
  { field: 'distributorPublicKey', kind: 'publicKey' },
  { field: 'contractId', kind: 'contractId', required: false },
] as const

const holderAddressSpecs = [{ field: 'holderAddress', kind: 'publicKey' }] as const

const muxedDestinationSpecs = [{ field: 'destination', kind: 'muxedAccount' }] as const

export type AssetAddressPayload = {
  issuerPublicKey?: string
  distributorPublicKey?: string
  contractId?: string
}

export function validateAssetAddressPayload(input: unknown): ValidationResult<AssetAddressPayload> {
  const result = validateExactStellarFields(input, assetAddressSpecs)

  return ensureDistinctStellarFields(
    result,
    'issuerPublicKey',
    'distributorPublicKey',
    'issuerPublicKey and distributorPublicKey must be different accounts'
  )
}

export function validateHolderAddressPayload(
  input: unknown
): ValidationResult<{ holderAddress?: string }> {
  return validateExactStellarFields(input, holderAddressSpecs)
}

export function validateMuxedDestinationPayload(
  input: unknown
): ValidationResult<{ destination?: string }> {
  return validateExactStellarFields(input, muxedDestinationSpecs)
}

export function validateHolderRouteAddress(address: unknown): ValidationResult<string> {
  return validateStellarPublicKey(address, 'address')
}

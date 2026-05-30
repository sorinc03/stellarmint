import { Keypair, StrKey } from '@stellar/stellar-sdk'
import { describe, expect, it } from 'vitest'

import {
  validateExactStellarFields,
  validateStellarContractId,
  validateStellarMuxedAccount,
  validateStellarPublicKey,
} from '@stellarmint/stellar-core'
import {
  validateAssetAddressPayload,
  validateHolderAddressPayload,
  validateHolderRouteAddress,
  validateMuxedDestinationPayload,
} from '../src/app/http/validators/stellar'

const publicKey = () => Keypair.random().publicKey()
const contractId = () => StrKey.encodeContract(Buffer.alloc(32, 1))
const muxedAccount = () => {
  const payload = Buffer.alloc(40, 2)
  payload.writeBigUInt64BE(7n, 32)

  return StrKey.encodeMed25519PublicKey(payload)
}

describe('Stellar core address validators', () => {
  it('accepts valid public keys, contract IDs, and muxed accounts', () => {
    expect(validateStellarPublicKey(publicKey()).ok).toBe(true)
    expect(validateStellarContractId(contractId()).ok).toBe(true)
    expect(validateStellarMuxedAccount(muxedAccount()).ok).toBe(true)
  })

  it('returns field-level errors for invalid, unsafe, and missing values', () => {
    expect(validateStellarPublicKey('not-a-key', 'issuerPublicKey')).toMatchObject({
      ok: false,
      errors: [{ field: 'issuerPublicKey', code: 'invalid_stellar_address' }],
    })
    expect(validateStellarContractId(` ${contractId()}`, 'contractId')).toMatchObject({
      ok: false,
      errors: [{ field: 'contractId', code: 'unsafe_value' }],
    })
    expect(validateStellarMuxedAccount('', 'destination')).toMatchObject({
      ok: false,
      errors: [{ field: 'destination', code: 'missing_field' }],
    })
    expect(validateStellarPublicKey(null, 'issuerPublicKey')).toMatchObject({
      ok: false,
      errors: [{ field: 'issuerPublicKey', code: 'invalid_type' }],
    })
  })

  it('validates exact DTO fields and rejects unknown properties', () => {
    const result = validateExactStellarFields(
      {
        issuerPublicKey: publicKey(),
        contractId: contractId(),
        extra: publicKey(),
      },
      [
        { field: 'issuerPublicKey', kind: 'publicKey' },
        { field: 'contractId', kind: 'contractId', required: false },
      ] as const
    )

    expect(result).toMatchObject({
      ok: false,
      errors: [{ field: 'extra', code: 'unknown_field' }],
    })
  })
})

describe('API Stellar validators', () => {
  it('validates asset address DTOs and catches issuer/distributor mismatches', () => {
    const issuerPublicKey = publicKey()
    const validResult = validateAssetAddressPayload({
      issuerPublicKey,
      distributorPublicKey: publicKey(),
      contractId: contractId(),
    })

    expect(validResult.ok).toBe(true)
    if (validResult.ok) {
      expect(validResult.data.issuerPublicKey).toBe(issuerPublicKey)
    }

    expect(
      validateAssetAddressPayload({
        issuerPublicKey,
        distributorPublicKey: issuerPublicKey,
      })
    ).toMatchObject({
      ok: false,
      errors: [{ field: 'distributorPublicKey', code: 'matching_accounts' }],
    })
  })

  it('returns field-level errors for holder and muxed destination payloads', () => {
    expect(validateHolderAddressPayload({ holderAddress: publicKey() }).ok).toBe(true)
    expect(validateHolderRouteAddress(publicKey()).ok).toBe(true)
    expect(validateMuxedDestinationPayload({ destination: muxedAccount() }).ok).toBe(true)

    expect(validateHolderAddressPayload({ holderAddress: 'bad', unsafe: 'x' })).toMatchObject({
      ok: false,
      errors: [
        { field: 'unsafe', code: 'unknown_field' },
        { field: 'holderAddress', code: 'invalid_stellar_address' },
      ],
    })
    expect(validateMuxedDestinationPayload({ destination: publicKey() })).toMatchObject({
      ok: false,
      errors: [{ field: 'destination', code: 'invalid_stellar_address' }],
    })
  })
})

import { StrKey } from '@stellar/stellar-sdk'

export type StellarAddressKind = 'publicKey' | 'contractId' | 'muxedAccount'

export type ValidationErrorCode =
  | 'invalid_type'
  | 'invalid_stellar_address'
  | 'missing_field'
  | 'unsafe_value'
  | 'unknown_field'
  | 'matching_accounts'

export interface FieldValidationError {
  field: string
  code: ValidationErrorCode
  message: string
}

export type ValidationResult<T> =
  | {
      ok: true
      data: T
      errors: []
    }
  | {
      ok: false
      errors: FieldValidationError[]
    }

export interface StellarFieldSpec {
  field: string
  kind: StellarAddressKind
  required?: boolean
}

export type ValidatedFields<TSpec extends readonly StellarFieldSpec[]> = {
  [K in TSpec[number]['field']]?: string
}

const addressKindLabels: Record<StellarAddressKind, string> = {
  publicKey: 'Stellar public key',
  contractId: 'Soroban contract ID',
  muxedAccount: 'Stellar muxed account',
}

export function validateStellarPublicKey(
  value: unknown,
  field = 'publicKey'
): ValidationResult<string> {
  return validateStellarAddress(value, 'publicKey', field)
}

export function validateStellarContractId(
  value: unknown,
  field = 'contractId'
): ValidationResult<string> {
  return validateStellarAddress(value, 'contractId', field)
}

export function validateStellarMuxedAccount(
  value: unknown,
  field = 'muxedAccount'
): ValidationResult<string> {
  return validateStellarAddress(value, 'muxedAccount', field)
}

export function validateStellarAddress(
  value: unknown,
  kind: StellarAddressKind,
  field: string
): ValidationResult<string> {
  if (typeof value !== 'string') {
    return invalid(field, 'invalid_type', `${addressKindLabels[kind]} must be a string`)
  }

  if (value.length === 0) {
    return invalid(field, 'missing_field', `${addressKindLabels[kind]} is required`)
  }

  if (value !== value.trim()) {
    return invalid(field, 'unsafe_value', `${addressKindLabels[kind]} cannot include whitespace`)
  }

  if (!isValidStellarAddress(value, kind)) {
    return invalid(field, 'invalid_stellar_address', `${addressKindLabels[kind]} is invalid`)
  }

  return { ok: true, data: value, errors: [] }
}

export function isValidStellarAddress(value: string, kind: StellarAddressKind): boolean {
  switch (kind) {
    case 'publicKey':
      return StrKey.isValidEd25519PublicKey(value)
    case 'contractId':
      return StrKey.isValidContract(value)
    case 'muxedAccount':
      return StrKey.isValidMed25519PublicKey(value)
  }
}

export function validateExactStellarFields<TSpec extends readonly StellarFieldSpec[]>(
  input: unknown,
  specs: TSpec
): ValidationResult<ValidatedFields<TSpec>> {
  if (!isRecord(input)) {
    return {
      ok: false,
      errors: [
        {
          field: '$',
          code: 'invalid_type',
          message: 'Payload must be an object',
        },
      ],
    }
  }

  const allowedFields = new Set(specs.map((spec) => spec.field))
  const errors: FieldValidationError[] = []
  const data: ValidatedFields<TSpec> = {}

  for (const field of Object.keys(input)) {
    if (!allowedFields.has(field)) {
      errors.push({
        field,
        code: 'unknown_field',
        message: `${field} is not allowed`,
      })
    }
  }

  for (const spec of specs) {
    const required = spec.required ?? true
    const value = input[spec.field]

    if (value === undefined || value === null) {
      if (required) {
        errors.push({
          field: spec.field,
          code: 'missing_field',
          message: `${addressKindLabels[spec.kind]} is required`,
        })
      }
      continue
    }

    const result = validateStellarAddress(value, spec.kind, spec.field)
    if (result.ok) {
      data[spec.field as TSpec[number]['field']] = result.data
    } else {
      errors.push(...result.errors)
    }
  }

  if (errors.length > 0) {
    return { ok: false, errors }
  }

  return { ok: true, data, errors: [] }
}

export function ensureDistinctStellarFields<T extends Record<string, string | undefined>>(
  result: ValidationResult<T>,
  leftField: keyof T & string,
  rightField: keyof T & string,
  message = `${leftField} and ${rightField} must be different accounts`
): ValidationResult<T> {
  if (!result.ok) {
    return result
  }

  const left = result.data[leftField]
  const right = result.data[rightField]

  if (left && right && left === right) {
    return {
      ok: false,
      errors: [
        {
          field: rightField,
          code: 'matching_accounts',
          message,
        },
      ],
    }
  }

  return result
}

function invalid(
  field: string,
  code: ValidationErrorCode,
  message: string
): ValidationResult<string> {
  return {
    ok: false,
    errors: [{ field, code, message }],
  }
}

function isRecord(input: unknown): input is Record<string, unknown> {
  return typeof input === 'object' && input !== null && !Array.isArray(input)
}

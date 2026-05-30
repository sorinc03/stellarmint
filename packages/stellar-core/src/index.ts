export * from './validation'

export interface TransactionResult {
  txHash: string
  ledger: number
  successful: boolean
}

export interface Holder {
  address: string
  balance: string
  trustlineStatus: 'authorized' | 'frozen' | 'pending'
}

export interface AssetInfo {
  assetCode: string
  issuerPublicKey: string
  amount: string
  numAccounts: number
  flags: {
    authRequired: boolean
    authRevocable: boolean
    clawbackEnabled: boolean
  }
}

export async function issueAsset(params: IssueAssetParams): Promise<IssuedAsset> {
  // TODO: implement
  throw new Error('Not implemented')
}

export async function setAssetFlags(params: SetFlagsParams): Promise<TransactionResult> {
  // TODO: implement
  throw new Error('Not implemented')
}

export async function revokeAsset(params: RevokeParams): Promise<TransactionResult> {
  // TODO: implement
  throw new Error('Not implemented')
}

export async function approveHolder(params: ApproveHolderParams): Promise<TransactionResult> {
  // TODO: implement
  throw new Error('Not implemented')
}

export async function revokeHolder(params: RevokeHolderParams): Promise<TransactionResult> {
  // TODO: implement
  throw new Error('Not implemented')
}

export async function freezeHolder(params: FreezeParams): Promise<TransactionResult> {
  // TODO: implement
  throw new Error('Not implemented')
}

export async function getAssetHolders(
  assetCode: string,
  issuerPublicKey: string
): Promise<Holder[]> {
  // TODO: implement
  throw new Error('Not implemented')
}

export async function getAssetInfo(assetCode: string, issuerPublicKey: string): Promise<AssetInfo> {
  // TODO: implement
  throw new Error('Not implemented')
}

export interface IssueAssetParams {
  assetCode: string
  issuerSecret: string
  limit?: string
}
export interface IssuedAsset {
  assetCode: string
  issuerPublicKey: string
  txHash: string
}
export interface SetFlagsParams {
  assetCode: string
  issuerSecret: string
  authRequired?: boolean
  authRevocable?: boolean
  clawbackEnabled?: boolean
}
export interface RevokeParams {
  assetCode: string
  issuerSecret: string
  fromAddress: string
  amount: string
}
export interface ApproveHolderParams {
  assetCode: string
  issuerPublicKey: string
  issuerSecret: string
  holderAddress: string
}
export interface RevokeHolderParams extends ApproveHolderParams {}
export interface FreezeParams extends ApproveHolderParams {}

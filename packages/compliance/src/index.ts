export interface KycEvent {
  holderAddress: string
  status: 'passed' | 'failed' | 'pending'
  externalId: string
  provider: string
  rawPayload: unknown
}

export interface KycAdapter {
  parseWebhook(payload: unknown): KycEvent
  verifySignature(payload: unknown, signature: string, secret: string): boolean
}

export class SumsubAdapter implements KycAdapter {
  parseWebhook(payload: unknown): KycEvent {
    // TODO: implement
    throw new Error('Not implemented')
  }

  verifySignature(payload: unknown, signature: string, secret: string): boolean {
    // TODO: implement
    throw new Error('Not implemented')
  }
}

export class PersonaAdapter implements KycAdapter {
  parseWebhook(payload: unknown): KycEvent {
    // TODO: implement
    throw new Error('Not implemented')
  }

  verifySignature(payload: unknown, signature: string, secret: string): boolean {
    // TODO: implement
    throw new Error('Not implemented')
  }
}

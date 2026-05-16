import { Model } from '@arkstack/database'

import { IssuerFactory } from './../../database/factories/IssuerFactory'

export class Issuer extends Model {
    protected static override table = 'issuers'
    protected static override factoryClass = IssuerFactory
}

import { ModelFactory } from 'arkormx'
import { Issuer } from './../../app/models/Issuer'

export class IssuerFactory extends ModelFactory<Issuer> {
    protected model = Issuer

    protected definition (_sequence: number) {
        return {}
    }
}

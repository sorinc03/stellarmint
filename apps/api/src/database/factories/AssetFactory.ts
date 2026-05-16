import { ModelFactory } from 'arkormx'
import { Asset } from './../../app/models/Asset'

export class AssetFactory extends ModelFactory<Asset> {
    protected model = Asset

    protected definition (_sequence: number) {
        return {}
    }
}

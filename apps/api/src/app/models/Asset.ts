import { Model } from '@arkstack/database'

import { AssetFactory } from './../../database/factories/AssetFactory'

export class Asset extends Model {
    protected static override table = 'assets'
    protected static override factoryClass = AssetFactory
}

import { ResourceCollection } from 'resora'
import AssetResource from './AssetResource'

/**
 * AssetCollection
 */
export default class AssetCollection extends ResourceCollection {
    /**
 * The resource that this collection collects.
 */
collects = AssetResource
    /**
     * Transform the resource into a plain JavaScript object.
     *
     * @memberof AssetCollection
     */
    data () {
        return this.toObject()
    }
}

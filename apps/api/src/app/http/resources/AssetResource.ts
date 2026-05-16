import { Resource } from 'resora'

/**
 * AssetResource
 */
export default class AssetResource extends Resource {
    /**
     * Transform the resource into a plain JavaScript object.
     *
     * @memberof AssetResource
     */
    data () {
        return this.toObject()
    }
}

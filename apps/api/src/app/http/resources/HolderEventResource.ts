import { Resource } from 'resora'

/**
 * HolderEventResource
 */
export default class HolderEventResource extends Resource {
    /**
     * Transform the resource into a plain JavaScript object.
     *
     * @memberof HolderEventResource
     */
    data () {
        return this.toObject()
    }
}

import { Resource } from 'resora'

/**
 * KycCheckResource
 */
export default class KycCheckResource extends Resource {
    /**
     * Transform the resource into a plain JavaScript object.
     *
     * @memberof KycCheckResource
     */
    data () {
        return this.toObject()
    }
}

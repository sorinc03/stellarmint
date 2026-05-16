import { Migration, SchemaBuilder } from 'arkormx'

export default class CreateKycChecksTableMigration extends Migration {
    public async up (schema: SchemaBuilder): Promise<void> {
    }

    public async down (schema: SchemaBuilder): Promise<void> {
    }
}

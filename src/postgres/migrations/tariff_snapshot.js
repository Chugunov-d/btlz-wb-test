/**
 * @param {import("knex").Knex} knex
 * @returns {Promise<void>}
 */
export async function up(knex) {
    return knex.schema.createTable('tariff_snapshots', (table) => {
        table.increments('id').primary();
        table.date('date').notNullable();
        table.integer('box_id').notNullable();
        table.string('box_name').notNullable();
        table.decimal('volume_from', 10, 2);
        table.decimal('volume_to', 10, 2);
        table.decimal('coefficient', 5, 3);
        table.timestamp('created_at').defaultTo(knex.fn.now());

        table.unique(['date', 'box_id']);
    });
}

/**
 * @param {import("knex").Knex} knex
 * @returns {Promise<void>}
 */
export async function down(knex) {
    return knex.schema.dropTable('tariff_snapshots');
}
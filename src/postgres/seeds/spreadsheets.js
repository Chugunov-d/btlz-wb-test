/**
 * @param {import("knex").Knex} knex
 * @returns {Promise<void>}
 */
export async function seed(knex) {
    await knex("spreadsheets")
        .insert([
            { spreadsheet_id: '1abc123def456ghi789' },
            { spreadsheet_id: '2xyz987wvu654' },
        ])
        .onConflict(["spreadsheet_id"])
        .ignore();
}

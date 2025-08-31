import knex from '#postgres/knex.js';
import { BoxTariff } from '../types/tariff.types.js';
import { format } from 'date-fns';

class DBService {
    async saveTodayTariffs(boxes: BoxTariff[]): Promise<void> {
        const today = format(new Date(), 'yyyy-MM-dd');
        const rows = boxes.map(box => ({
            date: today,
            box_id: box.id,
            box_name: box.name,
            volume_from: box.volumeFrom,
            volume_to: box.volumeTo,
            coefficient: box.coefficient,
        }));

        await knex('tariff_snapshots')
            .insert(rows)
            .onConflict(['date', 'box_id'])
            .merge();
    }

    async getSpreadsheetIds(): Promise<{ spreadsheet_id: string }[]> {
        return await knex('spreadsheets').select('spreadsheet_id');
    }

    async getTodayTariffsSorted(): Promise<any[]> {
        return await knex('tariff_snapshots')
            .where('date', knex.raw('CURRENT_DATE'))
            .orderBy('coefficient', 'asc');
    }
}

export default new DBService();
import { getGoogleSheetsClient } from '#config/google-auth.js';
import DBService from './db.service.js';

const SHEET_NAME = 'stocks_coefs';

class GoogleSheetsService {
    async updateAllSheets(): Promise<void> {
        const sheets = await getGoogleSheetsClient();
        const spreadsheetIds = await DBService.getSpreadsheetIds();
        const tariffs = await DBService.getTodayTariffsSorted();

        const rows = [
            ['ID', 'Name', 'Volume From', 'Volume To', 'Coefficient'],
            ...tariffs.map(t => [
                t.box_id,
                t.box_name,
                t.volume_from,
                t.volume_to,
                t.coefficient,
            ]),
        ];

        for (const { spreadsheet_id } of spreadsheetIds) {
            try {
                // Очистка
                await sheets.spreadsheets.values.clear({
                    spreadsheetId: spreadsheet_id,
                    range: SHEET_NAME,
                });

                // Запись
                await sheets.spreadsheets.values.update({
                    spreadsheetId: spreadsheet_id,
                    range: `${SHEET_NAME}!A1`,
                    valueInputOption: 'RAW',
                    requestBody: { values: rows },
                });

                console.log(`Таблица обновлена: ${spreadsheet_id}`);
            } catch (error: any) {
                console.error(`Ошибка при обновлении таблицы ${spreadsheet_id}:`, error.message);
            }
        }
    }
}

export default new GoogleSheetsService();
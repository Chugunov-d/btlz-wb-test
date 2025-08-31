import WBTariffService from './wb-api.service.js';
import DBService from './db.service.js';
import GoogleSheetsService from './google-sheets.service.js';

class SchedulerService {
    start(): void {
        this.fetchAndSave();
        this.updateSheets();

        setInterval(() => this.fetchAndSave(), 60 * 60 * 1000); // Каждый час
        setInterval(() => this.updateSheets(), 6 * 60 * 60 * 1000); // Каждые 6 часов
    }

    private async fetchAndSave(): Promise<void> {
        try {
            const res = await WBTariffService.fetchTariffs();
            if (!res.error && res.data?.boxes) {
                await DBService.saveTodayTariffs(res.data.boxes);
                console.log(`Тарифы сохранены за ${new Date().toISOString()}`);
            } else {
                console.warn('⚠️ Ответ от WB содержит ошибку:', res.errorText);
            }
        } catch (error) {
            console.error('Ошибка при получении тарифов:', error);
        }
    }

    private async updateSheets(): Promise<void> {
        try {
            await GoogleSheetsService.updateAllSheets();
        } catch (error) {
            console.error('Ошибка при обновлении Google Sheets:', error);
        }
    }
}

export default new SchedulerService();
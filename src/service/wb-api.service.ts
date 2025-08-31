import axios from 'axios';
import { WBTariffResponse } from '../types/tariff.types.js';

class WBTariffService {
    private apiUrl = 'https://common-api.wildberries.ru/api/v1/tariffs/box';

    async fetchTariffs(): Promise<WBTariffResponse> {
        try {
            const res = await axios.get<WBTariffResponse>(this.apiUrl);
            return res.data;
        } catch (e: any) {
            console.error('Ошибка при запросе к WB API:', e.message);
            throw e;
        }
    }
}

export default new WBTariffService();
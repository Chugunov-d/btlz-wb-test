import knex from '#postgres/knex.js';
import { migrate, seed } from '#postgres/knex.js';
import SchedulerService from '../src/service/scheduler.service.js';

async function start() {
    try {
        await migrate.latest();
        await seed.run();
        console.log('✅ Миграции и сиды выполнены');

        await knex.raw('SELECT 1');
        console.log('✅ Подключение к PostgreSQL установлено');

        SchedulerService.start();
        console.log('🚀 Сервис запущен: сбор тарифов WB и выгрузка в Google Sheets');
    } catch (error) {
        console.error('❌ Ошибка при запуске:', error);
        process.exit(1);
    }
}

start();
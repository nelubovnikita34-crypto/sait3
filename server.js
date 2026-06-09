const express = require('express');
const cors = require('cors');
const app = express();

// Разрешаем запросы с других доменов (чтобы фронтенд мог достучаться до бэкенда)
app.use(cors());

// Включаем поддержку чтения JSON-данных в теле запроса
app.use(express.json());

// Обработка POST-запроса от формы обратной связи
app.post('/api/feedback', (req, res) => {
    // Получаем данные, которые прислал фронтенд
    const { name, email, comment } = req.body;

    // Логируем полученные данные в консоль сервера (для демонстрации на аттестации)
    console.log('====== ПОЛУЧЕНЫ НОВЫЕ ДАННЫЕ ======');
    console.log(`Имя: ${name}`);
    console.log(`Email: ${email}`);
    console.log(`Комментарий: ${comment}`);
    console.log('===================================');

    // Базовая проверка на стороне сервера
    if (!name || !email || !comment) {
        return res.status(400).json({ 
            success: false, 
            message: 'Ошибка сервера: Все поля должны быть заполнены!' 
        });
    }

    // Отправляем успешный ответ обратно на фронтенд
    res.status(200).json({ 
        success: true, 
        message: `Сервер успешно принял данные! Спасибо, ${name}.` 
    });
});

// --- НАСТРОЙКА ПОРТА ПОД ТРЕБОВАНИЯ АТТЕСТАЦИИ ---
// Сервер будет слушать порт из переменной окружения process.env.PORT, либо 3000 на локальном ПК
const port = process.env.PORT || 3000;

app.listen(port, () => {
    console.log("Listening on", port);
});
const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

const products = {
  cement: {
    slug: 'cement',
    title: 'Цемент «Монолит М500», 50 кг',
    short: 'Высокопрочный портландцемент для фундаментных и монтажных работ.',
    characteristics: 'Прочность: М500; фасовка: 50 кг; срок хранения: до 6 месяцев; расход: 1,7 кг на 1 м² при слое 1 мм.',
    appearance: 'Упаковка — влагостойкий бумажный мешок. Смесь однородная, без комков, серого цвета.',
    details: 'Подходит для бетона, стяжек, кладочных и штукатурных растворов при частном и коммерческом строительстве.',
    detailsList: [
      'Температура работ: от +5°C до +30°C.',
      'Для замеса используется только чистая вода.',
      'Готовый раствор рекомендуется выработать за 90 минут.',
      'Хранить на поддонах в сухом помещении.'
    ],
    fullImage: '/images/cement-full.svg',
    thumbImage: '/images/cement-thumb.svg'
  },
  paint: {
    slug: 'paint',
    title: 'Краска фасадная акриловая, 10 л',
    short: 'Износостойкая фасадная краска для бетонных, штукатурных и кирпичных поверхностей.',
    characteristics: 'Объем: 10 л; цвет: белый; расход: 1 л на 7–10 м²; высыхание: 2 часа до отлипа.',
    appearance: 'Герметичное пластиковое ведро с ручкой. Состав легко наносится валиком и кистью.',
    details: 'Подходит для новых и ранее окрашенных оснований. Формирует ровное матовое атмосферостойкое покрытие.',
    detailsList: [
      'Рекомендуется наносить в 2 слоя.',
      'Интервал между слоями — 2–4 часа.',
      'Разбавление водой допускается до 5%.',
      'Хранить при температуре от +5°C до +35°C.'
    ],
    fullImage: '/images/paint-full.svg',
    thumbImage: '/images/paint-thumb.svg'
  }
};

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

app.use((req, res, next) => {
  res.locals.currentPath = req.path;
  next();
});

app.get('/', (req, res) => {
  res.render('index', { title: 'Добрострой — Главная' });
});

app.get('/catalog', (req, res) => {
  res.render('catalog', {
    title: 'Добрострой — Каталог',
    products: [products.cement, products.paint]
  });
});

app.get('/contacts', (req, res) => {
  res.render('contacts', { title: 'Добрострой — Контакты' });
});

app.get('/product/:slug', (req, res) => {
  const product = products[req.params.slug];

  if (!product) {
    return res.status(404).render('not-found', { title: 'Страница не найдена' });
  }

  return res.render('product', {
    title: `Добрострой — ${product.title}`,
    product
  });
});

app.get('/promo', (req, res) => {
  res.render('promo', { title: 'Промо-акция' });
});

app.use((req, res) => {
  res.status(404).render('not-found', { title: 'Страница не найдена' });
});

app.listen(PORT, () => {
  console.log(`Добрострой запущен: http://localhost:${PORT}`);
});

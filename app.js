/* Course Marketplace — кликабельный прототип (без настоящих функций) */
'use strict';

/* ================= ICONS ================= */
const P = {
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  moon:'<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>',
  home:'<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
  search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  play:'<path d="M8 5v14l11-7z" fill="currentColor"/>',
  pause:'<path d="M8 5v14M16 5v14" stroke-width="3.2"/>',
  chat:'<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/>',
  user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><circle cx="17" cy="9" r="2.8"/><path d="M16 14.2A5.5 5.5 0 0 1 21.5 19.5"/>',
  bell:'<path d="M6 9a6 6 0 0 1 12 0c0 6.5 3 8 3 8H3s3-1.5 3-8"/><path d="M10 21a2 2 0 0 0 4 0"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  star:'<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9z"/>',
  check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  live:'<circle cx="12" cy="12" r="2.5" fill="currentColor"/><path d="M7.8 7.8a6 6 0 0 0 0 8.4M16.2 7.8a6 6 0 0 1 0 8.4M4.9 4.9a10 10 0 0 0 0 14.2M19.1 4.9a10 10 0 0 1 0 14.2"/>',
  chart:'<path d="M4 20V11M10 20V5M16 20v-6M2 20h20"/>',
  spark:'<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/>',
  book:'<path d="M4 19.5V5a2 2 0 0 1 2-2h14v16H6.5A2.5 2.5 0 0 0 4 21.5"/><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  lock:'<rect x="4" y="10" width="16" height="11" rx="2.5"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
  globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
  card:'<rect x="2.5" y="5" width="19" height="14" rx="2.5"/><path d="M2.5 10h19M6 15h4"/>',
  send:'<path d="M22 2 11 13M22 2l-7 20-4-9-9-4z"/>',
  file:'<path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>',
  share:'<path d="M12 3v12M7.5 7.5 12 3l4.5 4.5M5 13v6.5A1.5 1.5 0 0 0 6.5 21h11a1.5 1.5 0 0 0 1.5-1.5V13"/>',
  back:'<path d="M15 18l-6-6 6-6"/>',
  close:'<path d="M6 6l12 12M18 6 6 18"/>',
  right:'<path d="M9 6l6 6-6 6"/>',
  heart:'<path d="M12 20.5s-8-4.9-8-10.6A4.4 4.4 0 0 1 12 7a4.4 4.4 0 0 1 8 2.9c0 5.7-8 10.6-8 10.6z"/>',
  dollar:'<path d="M12 2v20M17 6H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>',
  layers:'<path d="M12 2 2 7l10 5 10-5z"/><path d="M2 17l10 5 10-5M2 12l10 5 10-5"/>',
  trophy:'<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3"/>',
  gear:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
  upload:'<path d="M12 16V4M7 9l5-5 5 5M4 20h16"/>',
  eye:'<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
  cam:'<rect x="2" y="6" width="14" height="12" rx="2.5"/><path d="M16 10l6-3v10l-6-3"/>',
  screen:'<rect x="2" y="4" width="20" height="13" rx="2"/><path d="M8 21h8M12 17v4"/>',
  more:'<circle cx="5" cy="12" r="1.4" fill="currentColor"/><circle cx="12" cy="12" r="1.4" fill="currentColor"/><circle cx="19" cy="12" r="1.4" fill="currentColor"/>',
  quote:'<path d="M7 7h4v4c0 3-2 5-4 6M15 7h4v4c0 3-2 5-4 6"/>',
  logout:'<path d="M15 4h4a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1h-4M10 17l5-5-5-5M15 12H4"/>',
  swap:'<path d="M7 4 3 8l4 4M3 8h14M17 20l4-4-4-4M21 16H7"/>',
  shield:'<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/>',
  award:'<circle cx="12" cy="9" r="6"/><path d="M8.5 14 7 22l5-3 5 3-1.5-8"/>',
  calendar:'<rect x="3" y="5" width="18" height="16" rx="2.5"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  edit:'<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M14 6l4 4"/>',
  wallet:'<path d="M3 7a2 2 0 0 1 2-2h13v4"/><rect x="3" y="7" width="18" height="13" rx="2.5"/><path d="M16 13.5h2"/>',
  image:'<rect x="3" y="4" width="18" height="16" rx="2.5"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-9 9"/>',
  filter:'<path d="M4 5h16l-6 8v6l-4-2v-4z"/>',
  apple:'<path d="M16.5 12.6c0-2.4 2-3.5 2-3.6-1.1-1.6-2.8-1.8-3.4-1.8-1.4-.2-2.8.8-3.5.8s-1.8-.8-3-.8c-1.5 0-3 .9-3.8 2.3-1.6 2.8-.4 7 1.2 9.3.8 1.1 1.7 2.4 2.9 2.3 1.2 0 1.6-.7 3-.7s1.8.7 3 .7 2-1.1 2.8-2.2c.9-1.3 1.2-2.5 1.2-2.6 0 0-2.4-.9-2.4-3.7zM14.3 5.6c.6-.8 1.1-1.9 1-3-1 0-2.1.7-2.8 1.5-.6.7-1.1 1.8-1 2.9 1.1.1 2.1-.6 2.8-1.4z" fill="currentColor" stroke="none"/>',
};
const I = (n, s = 22, sw = 2) => `<svg class="i" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">${P[n] || ''}</svg>`;
let _u = 0;
const logo = s => { const u = 'lg' + (++_u); return `<svg width="${s}" height="${s}" viewBox="0 0 64 64" style="flex:none;display:block"><defs><linearGradient id="${u}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6D6BFF"/><stop offset="1" stop-color="#4338CA"/></linearGradient></defs><rect width="64" height="64" rx="16" fill="url(#${u})"/><path d="M14 19c6-2.5 12-2.5 18 1 6-3.5 12-3.5 18-1v26c-6-2.5-12-2.5-18 1-6-3.5-12-3.5-18-1z" fill="none" stroke="#fff" stroke-width="3.4" stroke-linejoin="round"/><path d="M27.5 27v12l10-6z" fill="#3EE0B8"/></svg>`; };

/* ================= DATA (демо) ================= */
const CR = {
  damir: { name: 'Дамир Каримов', short: 'Дамир К.', handle: 'damir.trades', ini: 'ДК', g: 'g3', topic: 'Трейдер, 8 лет опыта', rating: 4.9, subs: '12.4K', reviews: '1 284', bio: 'Торгую криптовалютой и акциями с 2018 года. Учу торговать без лишнего риска. Каждый вечер прямой эфир с реальной торговлей.', price: [49, 129, 199], verified: true },
  anna: { name: 'Анна Ли', short: 'Анна Л.', handle: 'anna.english', ini: 'АЛ', g: 'g2', topic: 'Преподаватель английского', rating: 4.8, subs: '8.9K', reviews: '642', bio: 'CELTA, 10 лет преподавания. Помогаю заговорить на английском за 90 дней без зубрёжки.', price: [29, 79, 119], verified: true },
  max: { name: 'Max Rivera', short: 'Max R.', handle: 'max.designs', ini: 'MR', g: 'g5', topic: 'Продуктовый дизайнер', rating: 4.9, subs: '21K', reviews: '2 105', bio: 'Дизайнер мобильных приложений. Учу Figma, UI/UX и как собрать портфолио, которое нанимают.', price: [39, 99, 149], verified: true },
  sveta: { name: 'Светлана Волкова', short: 'Света В.', handle: 'sveta.fit', ini: 'СВ', g: 'g4', topic: 'Фитнес-тренер', rating: 4.7, subs: '5.2K', reviews: '318', bio: 'Тренировки дома 20 минут в день. Питание без диет.', price: [19, 49, 79], verified: false },
  timur: { name: 'Тимур Азизов', short: 'Тимур А.', handle: 'timur.biz', ini: 'ТА', g: 'g7', topic: 'Предприниматель', rating: 4.8, subs: '15.7K', reviews: '890', bio: 'Основал 3 компании. Учу запускать бизнес с нуля и находить первых клиентов.', price: [59, 159, 239], verified: true },
  lena: { name: 'Елена Ким', short: 'Лена К.', handle: 'lena.codes', ini: 'ЕК', g: 'g8', topic: 'Python-разработчик', rating: 4.9, subs: '9.8K', reviews: '1 012', bio: 'Senior-разработчик. Учу программировать с нуля до первой работы.', price: [35, 89, 135], verified: true },
  // Настоящий создатель: рейтинг, отзывы и подписчиков не выдумываем
  alichon: { name: 'Аличон М.', short: 'Аличон М.', handle: 'alichon.auto', ini: 'АЧ', g: 'g6', topic: 'Автомеханик', rating: 'новый', subs: '0', reviews: '0', bio: 'Ремонт автомобилей простым языком. Учу находить поломку, делать несложный ремонт своими руками и не переплачивать в сервисе.', price: [25, 65, 99], verified: false, fresh: true },
};
const CO = {
  trade: { t: 'Трейдинг с нуля до профи', cr: 'damir', g: 'g6', em: '📈', cat: 'Трейдинг', n: 24, h: 18, r: 4.9, rn: '1 284', p: [19, 49, 75, 149], tag: 'LIVE сегодня', live: true, d: 'Полный курс по трейдингу: от первых шагов до своей торговой системы. Еженедельные эфиры с реальной торговлей.', learn: ['Читать графики и свечные паттерны', 'Находить уровни поддержки и сопротивления', 'Управлять риском и не терять депозит', 'Составить свою торговую систему'] },
  risk: { t: 'Риск-менеджмент', cr: 'damir', g: 'g4', em: '🛡️', cat: 'Трейдинг', n: 12, h: 7, r: 4.8, rn: '402', p: [12, 29, 45, 89], d: 'Как сохранить депозит и торговать спокойно.', learn: ['Размер позиции', 'Стоп-лосс и тейк-профит', 'Психология трейдера'] },
  eng: { t: 'Английский за 90 дней', cr: 'anna', g: 'g2', em: '🇬🇧', cat: 'Языки', n: 48, h: 36, r: 4.8, rn: '642', p: [15, 39, 59, 119], tag: 'Хит', d: 'Разговорный английский с нуля. Каждый день 15 минут, домашки с проверкой и разговорные эфиры.', learn: ['Свободно говорить на бытовые темы', 'Понимать сериалы без субтитров', 'Писать письма и сообщения', 'Не бояться ошибок'] },
  ielts: { t: 'IELTS на 7.0', cr: 'anna', g: 'g5', em: '🎓', cat: 'Языки', n: 30, h: 25, r: 4.9, rn: '211', p: [25, 65, 99, 179], d: 'Подготовка к IELTS со стратегиями для каждой части экзамена.', learn: ['Listening', 'Reading', 'Writing', 'Speaking'] },
  figma: { t: 'Figma и UI-дизайн', cr: 'max', g: 'g7', em: '🎨', cat: 'Дизайн', n: 32, h: 22, r: 4.9, rn: '2 105', p: [19, 49, 75, 139], tag: 'Новый', d: 'Научись делать интерфейсы мобильных приложений в Figma.', learn: ['Работа в Figma', 'Сетки и типографика', 'Дизайн-системы', 'Портфолио'] },
  fit: { t: 'Фитнес дома за 20 минут', cr: 'sveta', g: 'g3', em: '💪', cat: 'Фитнес', n: 30, h: 10, r: 4.7, rn: '318', p: [9, 24, 35, 59], d: 'Тренировки без зала и питание без диет.', learn: ['Тренировки дома', 'Питание', 'Режим'] },
  biz: { t: 'Бизнес с нуля', cr: 'timur', g: 'g1', em: '🚀', cat: 'Бизнес', n: 20, h: 15, r: 4.8, rn: '890', p: [29, 75, 115, 199], d: 'От идеи до первых клиентов и прибыли.', learn: ['Проверка идеи', 'Первые клиенты', 'Финансы', 'Команда'] },
  py: { t: 'Python для начинающих', cr: 'lena', g: 'g8', em: '🐍', cat: 'Программирование', n: 40, h: 30, r: 4.9, rn: '1 012', p: [19, 49, 75, 129], d: 'Программирование с нуля до первого проекта.', learn: ['Основы Python', 'Работа с данными', 'Свой первый бот', 'Подготовка к работе'] },
  auto: { t: 'Ремонт авто своими руками', cr: 'alichon', g: 'g6', em: '🔧', cat: 'Авто', n: 16, h: 4, r: 'новый', rn: '0', p: [12, 29, 45, 89], tag: 'Новый', d: 'Как устроена машина, как понять, что сломалось, и что можно починить самому в гараже. С нуля, без сложных слов.',
    learn: ['Понимать, как работает машина', 'Находить поломку по звуку и ошибкам', 'Менять масло, фильтры, свечи и колодки', 'Говорить с автосервисом на равных'],
    about: 'Разбираем тему по шагам: что понадобится из инструментов, на что смотреть и какие ошибки чаще всего делают новички.',
    files: [['book', 'Учебник «Устройство автомобиля»', 'PDF · 5.1 МБ'], ['file', 'Список инструментов для гаража', 'PDF · 0.4 МБ'], ['file', 'Чек-лист осмотра машины', 'PDF · 0.3 МБ']],
    mods: [
      { t: 'Модуль 1 · Знакомство с машиной', l: [['Как устроен автомобиль', '14:20', 0], ['Инструменты для гаража', '11:30', 0], ['Безопасность при ремонте', '09:45', 0], ['Осмотр машины за 10 минут', '12:10', 0]] },
      { t: 'Модуль 2 · Обслуживание', l: [['Замена масла и фильтра', '18:40', 0], ['Воздушный и салонный фильтры', '10:15', 0], ['Свечи зажигания', '15:30', 0], ['Аккумулятор и зарядка', '13:05', 0]] },
      { t: 'Модуль 3 · Тормоза и ходовая', l: [['Замена тормозных колодок', '21:00', 0], ['Тормозная жидкость', '12:50', 0], ['Амортизаторы и стуки', '16:35', 0], ['Колёса и давление в шинах', '09:20', 0]] },
      { t: 'Модуль 4 · Диагностика', l: [['Ошибки и сканер OBD-II', '17:45', 0], ['Почему машина не заводится', '19:10', 0], ['Перегрев двигателя', '14:00', 0], ['Когда пора в сервис', '11:25', 0]] },
    ] },
};
Object.keys(CO).forEach(k => CO[k].k = k);
const CATS = ['Все', 'Трейдинг', 'Языки', 'Дизайн', 'Бизнес', 'Программирование', 'Фитнес', 'Авто'];
const MODULES = [
  { t: 'Модуль 1 · Основы', l: [['Что такое рынок', '12:40', 1], ['Как устроена биржа', '15:10', 1], ['Виды ордеров', '09:55', 1], ['Первый график', '18:05', 1]] },
  { t: 'Модуль 2 · Анализ', l: [['Свечные паттерны', '16:20', 1], ['Уровни поддержки и сопротивления', '16:30', 0], ['Тренды', '14:00', 0], ['Объёмы', '11:45', 0]] },
  { t: 'Модуль 3 · Риск', l: [['Размер позиции', '13:10', 0], ['Стоп-лосс', '10:30', 0], ['Психология', '17:00', 0]] },
  { t: 'Модуль 4 · Своя система', l: [['Торговый план', '20:00', 0], ['Журнал сделок', '12:00', 0], ['Итоговый эфир', '45:00', 0]] },
];
const NEXT = { trade: 'урок 6 · 10 мин', eng: 'урок 33 · 15 мин', figma: 'урок 4 · 12 мин' };
const MY = [['trade', 42], ['eng', 68], ['figma', 12]];
const DONE = [['eng0', 'Английский: основы', 'anna', 'g2', '🇬🇧'], ['risk', 'Риск-менеджмент', 'damir', 'g4', '🛡️'], ['ux', 'Основы дизайна', 'max', 'g5', '🎨'], ['fit', 'Фитнес дома за 20 минут', 'sveta', 'g3', '💪']];
const HW = {
  h1: { t: 'Найди 3 уровня на графике', c: 'trade', due: 'до пятницы', st: 'active', d: 'Отметь уровни поддержки на графике BTC за последнюю неделю и пришли скриншот. Подпиши каждый уровень.' },
  h2: { t: 'Напиши 10 предложений в Past Simple', c: 'eng', due: 'до завтра', st: 'active', d: 'Расскажи, как прошли твои выходные. Минимум 10 предложений в Past Simple.' },
  h3: { t: 'Свечные паттерны', c: 'trade', st: 'done', grade: '5 / 5', fb: 'Отлично, всё верно! Особенно хорошо нашла «молот».' },
  h4: { t: 'Сделай экран входа в Figma', c: 'figma', st: 'review', due: 'на проверке' },
};
const BADGES = [
  ['🎯', 'Первый урок', '#EEEEFF', 0, 'Посмотреть первый урок'], ['🔥', '7 дней подряд', '#FFF3E0', 0, 'Учиться 7 дней подряд'], ['🎓', 'Первый курс', '#E3F8F2', 0, 'Пройти первый курс до конца'], ['🏆', '5 курсов', '#FFF7D6', 0, 'Пройти 5 курсов'],
  ['⭐', 'Отличник', '#FFF7D6', 0, 'Получить 5/5 за 10 домашек'], ['📡', '10 эфиров', '#FFE8EC', 0, 'Посетить 10 прямых эфиров'], ['🦉', 'Ночная сова', '#EEF0F4', 0, 'Учиться после полуночи'], ['💬', 'Активный ученик', '#EEEEFF', 0, 'Задать 20 вопросов учителям'],
  ['⏱️', '100 часов', '#EEF0F4', 1, 'Учиться 100 часов (сейчас 126 ч — почти!)'], ['🌍', 'Полиглот', '#E3F8F2', 1, 'Пройти курсы по 2 языкам'], ['👑', 'Мастер', '#FFF7D6', 1, 'Достичь 10 уровня'], ['🚀', '30 дней подряд', '#FFE8EC', 1, 'Учиться 30 дней подряд'],
];
const CHATS = [
  { id: 'damir', who: 'damir', last: 'Да, ретест + объём, стоп под уровнем', time: '14:32', un: 2 },
  { id: 'grp', group: true, title: 'Трейдинг с нуля · чат курса', ini: '📈', g: 'g6', last: 'Тимур: кто идёт на эфир сегодня?', time: '13:05', un: 5 },
  { id: 'anna', who: 'anna', last: 'Great job! Проверила домашку 👏', time: 'вчера', un: 0 },
  { id: 'max', who: 'max', last: 'Посмотри урок 3, там про сетки', time: 'пн', un: 0 },
];
const MSG = {
  damir: [['in', 'Привет! Как успехи с курсом?', '14:10'], ['out', 'Здравствуйте! Не поняла, как отличить ложный пробой уровня?', '14:20'], ['in', 'Смотри на закрытие свечи и объём. Если цена вернулась за уровень — пробой ложный.', '14:28'], ['in', 'Да, ретест + объём, стоп под уровнем', '14:32']],
  grp: [['in', '<b>Дамир К.</b><br>Всем привет! Эфир сегодня в 19:00 🔴', '12:00'], ['out', 'Ура, буду!', '12:10'], ['in', '<b>Тимур</b><br>кто идёт на эфир сегодня?', '13:05']],
  anna: [['out', 'Отправила домашку по Past Simple', 'вчера'], ['in', 'Great job! Проверила домашку 👏', 'вчера']],
  max: [['out', 'Как правильно делать сетку для мобилки?', 'пн'], ['in', 'Посмотри урок 3, там про сетки', 'пн']],
};
const NOTIFS = [
  ['live', 'r', 'Дамир К. в эфире через 15 минут', '«Торгую вживую: сессия Нью-Йорка»', 'сейчас', 'live'],
  ['file', 'o', 'Домашка: осталось 2 дня', '«Найди 3 уровня на графике»', '9:00', 'hw/h1'],
  ['quote', 'm', 'Цитата дня от Анны Л.', '«Каждый день по 15 минут — и через 90 дней ты заговоришь» 💪', '8:30', 'story/1'],
  ['award', '', 'Новый значок: 🔥 7 дней подряд', 'Так держать! Следующий — 30 дней.', 'вчера', 'achievements'],
  ['check', 'm', 'Анна Л. проверила домашку', 'Оценка 5/5 · «Great job!»', 'вчера', 'hw/h3'],
  ['image', '', 'Max R. добавил историю', 'Новая история для учеников', 'пн', 'story/2'],
];
const STORIES = [
  { cr: 'damir', g: 'linear-gradient(160deg,#0F1222,#1E3A5F)', em: '📈', t: 'Сегодня в 19:00 торгую вживую', s: 'Разберём сессию Нью-Йорка. Приходите с вопросами!' },
  { cr: 'anna', g: 'linear-gradient(160deg,#14B892,#0E7C6B)', em: '💬', t: 'Слово дня: «procrastinate»', s: 'Откладывать на потом. Don’t procrastinate — сделай урок сегодня 😉' },
  { cr: 'max', g: 'linear-gradient(160deg,#0EA5E9,#2563EB)', em: '🎨', t: 'Лайфхак в Figma', s: 'Shift + A — быстро создать Auto Layout. Попробуй в домашке!' },
  { cr: 'sveta', g: 'linear-gradient(160deg,#F5A524,#EA580C)', em: '💪', t: 'Челлендж недели', s: '20 приседаний каждое утро. Кто со мной?' },
  { cr: 'timur', g: 'linear-gradient(160deg,#EC4899,#A855F7)', em: '🚀', t: 'Как я нашёл первых клиентов', s: 'Расскажу на эфире в субботу. Не пропустите!' },
];
const STUDENTS = [['Алия М.', 'g1', 'АМ', 42, 'Урок 6'], ['Тимур Б.', 'g7', 'ТБ', 88, 'Урок 21'], ['Ольга С.', 'g2', 'ОС', 15, 'Урок 4'], ['Rustam K.', 'g5', 'RK', 63, 'Урок 15'], ['Madina A.', 'g4', 'MA', 100, 'Курс пройден 🎓'], ['Игорь П.', 'g6', 'ИП', 7, 'Урок 2'], ['Sara L.', 'g3', 'SL', 51, 'Урок 12']];

/* ================= STATE ================= */
const S = {
  mode: localStorage.getItem('cm_mode') || 'student',
  ob: localStorage.getItem('cm_ob') === '1',
  owned: new Set(['trade', 'eng', 'figma']),
  plan: null, ck: null, speed: 0, theme: localStorage.getItem('cm_theme') || 'auto', cat: 'Все', crTab: 'courses', playing: false, attached: false, grade: 0, story: 0,
};
const save = () => { localStorage.setItem('cm_mode', S.mode); localStorage.setItem('cm_ob', S.ob ? '1' : '0'); };
let timers = [];
const later = (fn, ms) => timers.push(setTimeout(fn, ms));
const every = (fn, ms) => timers.push(setInterval(fn, ms));
const clearTimers = () => { timers.forEach(t => { clearTimeout(t); clearInterval(t); }); timers = []; };

/* ================= THEME ================= */
const mqDark = matchMedia('(prefers-color-scheme: dark)');
const isDark = () => S.theme === 'dark' || (S.theme === 'auto' && mqDark.matches);
const themeIcon = () => I(isDark() ? 'sun' : 'moon', 20);
function applyTheme(anim) {
  const root = document.documentElement;
  if (anim) { root.classList.add('theme-anim'); setTimeout(() => root.classList.remove('theme-anim'), 450); }
  root.dataset.theme = isDark() ? 'dark' : 'light';
  document.querySelector('meta[name=theme-color]').content = isDark() ? '#0B0D13' : '#ffffff';
}
function setTheme(t) { S.theme = t; try { localStorage.setItem('cm_theme', t); } catch (e) {} applyTheme(true); }
mqDark.addEventListener && mqDark.addEventListener('change', () => applyTheme(true));
applyTheme();

/* ================= HELPERS ================= */
const app = document.getElementById('app');
// Profile photos: free portraits from Unsplash (unsplash.com/license), see img/CREDITS.md
const PH = { 'ДК': 'damir', 'MR': 'max', 'ТА': 'timur', 'ТБ': 'timurb', 'RK': 'rustam', 'ИП': 'igor', 'АЛ': 'anna', 'СВ': 'sveta', 'ЕК': 'lena', 'АМ': 'aliya', 'ОС': 'olga', 'MA': 'madina', 'SL': 'sara', 'АЧ': 'alichon' };
const face = ini => PH[ini] ? `<img src="img/people/${PH[ini]}.jpg" alt="">` : ini;
const av = (c, s = 44, fs) => `<div class="av ${c.g}" style="width:${s}px;height:${s}px;font-size:${fs || Math.round(s / 3)}px">${face(c.ini)}</div>`;
const money = n => '$' + n;
const today = () => { const t = new Date().toLocaleDateString('ru-RU', { weekday: 'long', day: 'numeric', month: 'long' }); return t[0].toUpperCase() + t.slice(1); };
function toast(m) { const t = document.getElementById('toast'); t.textContent = m; t.classList.add('show'); clearTimeout(toast._t); toast._t = setTimeout(() => t.classList.remove('show'), 2200); }
function sheet(html) { closeSheet(); const bg = document.createElement('div'); bg.className = 'sheet-bg'; bg.onclick = closeSheet; const sh = document.createElement('div'); sh.className = 'sheet'; sh.innerHTML = '<div class="grab"></div>' + html; document.body.append(bg, sh); }
function closeSheet() { document.querySelectorAll('.sheet,.sheet-bg').forEach(e => e.remove()); }

const hdrBig = (title, right = '') => `<div class="hdr"><div class="big">${title}</div>${right}</div>`;
const hdrBack = (title = '', right = '', cls = '') => `<div class="hdr ${cls}"><button class="hbtn ${cls.includes('over') ? '' : ''}" data-back>${I('back', 24, 2.4)}</button><div class="t">${title}</div>${right || '<div style="width:36px"></div>'}</div>`;

const courseCard = (id, full) => { const c = CO[id], cr = CR[c.cr]; return `<div class="ccard press ${full ? 'full' : ''}" data-go="course/${id}"><div class="cover ${c.g} ph ph-${c.k}">${c.tag ? `<span class="tg ${c.live ? 'live' : ''}">${c.live ? '● ' : ''}${c.tag}</span>` : ''}<span class="em">${c.em}</span>${c.t}</div><div class="cinfo"><div class="f1"><div style="font-weight:700;font-size:14px" class="ell">${cr.short}</div><div class="stars">★ ${c.r} <span class="xs" style="font-weight:500">(${c.rn})</span></div></div><div class="price">от ${money(c.p[0])}</div></div></div>`; };
const courseRow = id => { const c = CO[id], cr = CR[c.cr]; return `<div class="lrow" data-go="course/${id}"><div class="thumb ${c.g} ph ph-${c.k}">${c.em}</div><div class="f1"><div style="font-weight:700" class="ell">${c.t}</div><div class="sm">${cr.short} · ★ ${c.r} · ${c.n} уроков</div></div><div class="price">от ${money(c.p[0])}</div></div>`; };

/* ================= TAB BARS ================= */
const TABS = {
  student: [['home', 'home', 'Главная'], ['search', 'search', 'Поиск'], ['learn', 'book', 'Учёба'], ['chats', 'chat', 'Чаты', 7], ['profile', 'user', 'Профиль']],
  creator: [['dash', 'chart', 'Кабинет'], ['ccourses', 'layers', 'Курсы'], ['students', 'users', 'Ученики', 18], ['chats', 'chat', 'Чаты', 7], ['cprofile', 'user', 'Профиль']],
};
const tabbar = on => `<nav class="tabbar ${S.mode}">${TABS[S.mode].map(([r, i, l, b]) => `<div class="tab ${r === on ? 'on' : ''}" data-tab="${r}">${I(i, 25, r === on ? 2.3 : 1.8)}${b ? `<span class="badge">${b}</span>` : ''}${l}</div>`).join('')}</nav>`;
const rootTab = () => S.mode === 'creator' ? 'dash' : 'home';

/* ================= SCREENS ================= */
const R = {};

/* ---------- Welcome & login ---------- */
R.welcome = () => ({ raw: `<div class="scr fade"><div class="welcome">
  <div class="row" style="gap:10px">${logo(40)}<b style="font-size:17px">Course Marketplace</b></div>
  <div>
    <div style="font-size:12.5px;font-weight:700;letter-spacing:1.6px;text-transform:uppercase;color:#A5A6FF;margin-bottom:14px">Новое приложение для учёбы</div>
    <div style="font-size:42px;font-weight:800;line-height:1.04;letter-spacing:-1px">Учись у лучших.<br>Всё в одном месте.</div>
    <div style="font-size:17px;color:#C9CBE0;margin-top:16px;line-height:1.45">Курсы, прямые эфиры, домашние задания, чат с учителем и твои достижения.</div>
  </div>
  <div class="col" style="gap:10px">
    <div class="btn mint" data-act="role" data-role="student">📚 Я хочу учиться</div>
    <div class="btn" data-act="role" data-role="creator">🎤 Я преподаю</div>
    <div class="row" style="justify-content:center;gap:22px;margin-top:8px;font-size:14.5px;color:#A3A8C0"><span data-act="guest" style="padding:8px 0;white-space:nowrap">Смотреть без входа</span><span style="opacity:.4">|</span><span data-act="role" data-role="student" style="padding:8px 0;white-space:nowrap"><b style="color:#fff">Войти</b></span></div>
  </div>
</div></div>` });

R.login = role => ({
  hdr: hdrBack('', '', 'line'),
  body: `<div style="padding-top:18px">${logo(56)}</div>
  <div style="font-size:28px;font-weight:800;letter-spacing:-.6px;margin-top:18px">${role === 'creator' ? 'Создай свою школу' : 'Добро пожаловать!'}</div>
  <div class="mute" style="margin:6px 0 22px">${role === 'creator' ? 'Создай аккаунт создателя и запусти первый курс.' : 'Войди, чтобы продолжить учёбу.'}</div>
  <div class="field"><label>Имя пользователя</label><input placeholder="@username" value="${role === 'creator' ? 'damir.trades' : 'aliya_m'}"></div>
  <div class="field"><label>Пароль</label><input type="password" value="prototype"></div>
  <div class="btn" style="margin-top:8px" data-act="login" data-role="${role}">${role === 'creator' ? 'Создать аккаунт' : 'Войти'}</div>
  <div class="row" style="margin:18px 0"><div class="f1" style="height:1px;background:var(--line)"></div><span class="xs">или</span><div class="f1" style="height:1px;background:var(--line)"></div></div>
  <div class="btn dark" data-act="login" data-role="${role}">${I('apple', 20)} Войти через Apple</div>
  <div class="btn light" style="margin-top:10px" data-act="login" data-role="${role}"><b style="color:#4285F4">G</b> Войти через Google</div>
  <div class="proto-note">Прототип: любые данные подходят, ничего не отправляется</div>`,
});

const INTS = [['📈', 'Трейдинг'], ['🇬🇧', 'Языки'], ['🎨', 'Дизайн'], ['💼', 'Бизнес'], ['💻', 'Программирование'], ['💪', 'Фитнес'], ['📸', 'Блогинг'], ['🧠', 'Психология'], ['🎵', 'Музыка'], ['🍳', 'Кулинария']];
R.interests = () => ({
  hdr: `<div class="hdr"><div class="f1"></div><button class="hbtn" style="width:auto;padding:0 8px;color:var(--mute);font-weight:600;font-size:15px" data-act="ifinish" data-skip>Пропустить</button></div>`,
  body: `<div style="font-size:28px;font-weight:800;letter-spacing:-.6px;margin-top:4px">Что тебе интересно?</div>
  <div class="mute" style="margin:6px 0 20px;font-size:15.5px">Выбери темы, и мы подберём курсы и создателей. Поменять можно в любой момент.</div>
  <div class="ints">${INTS.map(([e, t]) => `<div class="int press" data-act="int"><span class="em">${e}</span><span class="f1">${t}</span><span class="ck">${I('check', 14, 3)}</span></div>`).join('')}</div>`,
  footer: `<div class="foot"><div class="btn" id="intbtn" data-act="ifinish">Пропустить и начать</div></div>`,
});

/* ---------- Student: Home ---------- */
R.home = () => ({
  tab: 'home',
  hdr: `<div class="hdr"><div class="row f1" style="gap:9px">${logo(30)}<div><div class="xs">${today()}</div><div style="font-size:19px;font-weight:800;letter-spacing:-.3px">Привет, Алия 👋</div></div></div><div class="pill o press" data-go="achievements" style="font-size:13px">🔥 12</div><button class="hbtn bg" data-go="notifs">${I('bell')}<span class="dot"></span></button></div>`,
  body: `
  <div class="hs" style="margin-top:6px">${STORIES.map((s, k) => { const c = CR[s.cr]; return `<div class="story" data-go="story/${k}"><div class="ring ${k > 2 ? 'seen' : ''}">${av(c, 59, 18).replace('class="av', 'class="av')}</div>${c.short.split(' ')[0]}</div>`; }).join('')}</div>
  <div class="card press ph ph-trade" data-go="lesson/5" style="margin-top:16px;background:linear-gradient(135deg,#0F1222,#1E3A5F);color:#fff;padding:16px">
    <div style="font-size:11.5px;color:#9FF3DA;font-weight:800;letter-spacing:.6px">ПРОДОЛЖИТЬ</div>
    <div style="font-weight:800;font-size:18px;margin-top:3px">Трейдинг с нуля · Урок 6</div>
    <div style="font-size:13.5px;opacity:.75">Уровни поддержки · осталось 10 мин</div>
    <div class="row" style="margin-top:12px"><div class="prog f1" style="background:rgba(255,255,255,.2)"><i style="width:42%;background:#3EE0B8"></i></div><div style="width:40px;height:40px;border-radius:50%;background:#fff;color:#0F1222;display:flex;align-items:center;justify-content:center">${I('play', 18)}</div></div>
  </div>
  <div class="sect"><h3>Сегодня</h3><a data-go="learn">3 дела</a></div>
  <div class="card w" style="padding:4px 14px">
    <div class="lrow" data-go="live"><div class="ico r">${I('live', 20)}</div><div class="f1"><b>Эфир: торгую вживую</b><div class="sm">Дамир К. · 19:00</div></div><span class="pill r">через 2 ч</span></div>
    <div class="lrow" data-go="hw/h1"><div class="ico o">${I('file', 20)}</div><div class="f1"><b>Домашка: 3 уровня на графике</b><div class="sm">Трейдинг · до пятницы</div></div><span class="chev">${I('right', 18)}</span></div>
    <div class="lrow" data-go="mycourse/eng"><div class="ico m">${I('play', 16)}</div><div class="f1"><b>Английский · Урок 33</b><div class="sm">15 минут</div></div><span class="chev">${I('right', 18)}</span></div>
  </div>
  ${S.askedNotif ? '' : `<div class="card row" id="nprompt" style="margin-top:12px;background:var(--pl);gap:12px"><div class="ico" style="background:var(--card)">${I('bell', 20)}</div><div class="f1"><b style="color:var(--pl-ink)">Эфир в 19:00</b><div class="sm">Напомнить за 15 мин?</div></div><div class="btn sm" style="width:auto;padding:0 14px" data-act="notifon">Включить</div><button class="hbtn" style="width:28px;color:var(--mute)" data-act="notifoff">${I('close', 18)}</button></div>`}
  <div class="card" style="margin-top:12px">
    <div class="row" style="justify-content:space-between"><b>Цель недели</b><span class="sm">4 из 5 дней</span></div>
    <div class="row" style="gap:6px;margin-top:10px">${['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'].map((d, k) => `<div class="f1" style="text-align:center"><div style="height:32px;border-radius:10px;background:${k < 4 ? 'var(--mint)' : k === 4 ? 'var(--mintl)' : 'var(--track)'};color:#fff;display:flex;align-items:center;justify-content:center">${k < 4 ? I('check', 16, 3) : ''}</div><div class="xs" style="margin-top:4px">${d}</div></div>`).join('')}</div>
  </div>
  <div class="sect"><h3>Для тебя</h3><a data-tab="search">Все</a></div>
  <div class="hs">${['ielts', 'trade', 'biz', 'py', 'figma'].map(id => courseCard(id)).join('')}</div>
  <div class="sect"><h3>Лучшие создатели</h3><a data-tab="search">Все</a></div>
  <div class="hs">${Object.entries(CR).map(([id, c]) => `<div class="card press" data-go="creator/${id}" style="width:150px;flex:none;text-align:center;padding:16px 10px">${av(c, 58, 18).replace('class="av', 'class="av mx')}<div style="font-weight:700;margin-top:8px" class="ell">${c.short}</div><div class="xs ell">${c.topic}</div><div class="stars" style="margin-top:4px">★ ${c.rating} · <span class="xs">${c.subs}</span></div></div>`).join('')}</div>
  <div class="proto-note">Прототип Course Marketplace · данные для примера</div>`,
});

/* ---------- Student: Search ---------- */
R.search = () => {
  const list = Object.keys(CO).filter(id => S.cat === 'Все' || CO[id].cat === S.cat);
  const crs = Object.keys(CR).filter(id => S.cat === 'Все' || Object.values(CO).some(c => c.cr === id && c.cat === S.cat));
  return {
    tab: 'search', hdr: hdrBig('Поиск'),
    body: `<div class="search">${I('search', 18)}<input id="q" placeholder="Курсы, создатели, темы…" autocomplete="off"></div>
    <div class="chips" style="margin-top:12px">${CATS.map(c => `<div class="chip ${c === S.cat ? 'on' : ''}" data-act="cat" data-cat="${c}">${c}</div>`).join('')}</div>
    <div id="res">
    <div class="sect"><h3>Создатели</h3></div>
    <div class="hs">${crs.map(id => { const c = CR[id]; return `<div class="col press" data-go="creator/${id}" data-q="${c.name} ${c.topic}" style="align-items:center;width:76px;flex:none;gap:5px">${av(c, 62, 19)}<div class="xs ell" style="width:76px;text-align:center;color:var(--ink);font-weight:600">${c.short}</div></div>`; }).join('')}</div>
    <div class="sect"><h3>Курсы</h3><span class="sm" id="ccount">${list.length}</span></div>
    ${list.map(id => courseRow(id).replace('class="lrow"', `class="lrow" data-q="${CO[id].t} ${CR[CO[id].cr].name} ${CO[id].cat}"`)).join('')}
    </div>
    <div class="empty" id="nores" style="display:none"><div class="big-emoji">🔍</div><b style="display:block;margin-top:10px;color:var(--ink)">Ничего не нашлось</b><div class="sm" style="margin-top:4px">Попробуй другое слово или выбери раздел выше</div></div>`,
    after: () => { const q = document.getElementById('q'); q.oninput = () => { const v = q.value.trim().toLowerCase(); let n = 0, m = 0; document.querySelectorAll('[data-q]').forEach(e => { const ok = e.dataset.q.toLowerCase().includes(v); e.style.display = ok ? '' : 'none'; if (ok) e.classList.contains('lrow') ? n++ : m++; }); document.getElementById('ccount').textContent = n; document.getElementById('res').style.display = n + m ? '' : 'none'; document.getElementById('nores').style.display = n + m ? 'none' : ''; }; },
  };
};

/* ---------- Student: Learn ---------- */
R.learn = () => ({
  tab: 'learn', hdr: hdrBig('Учёба', `<button class="hbtn bg" data-go="achievements">${I('trophy')}</button>`),
  body: `
  <div class="grid3" style="margin-top:4px">
    <div class="stat" style="text-align:center"><b>3</b><span class="xs">курса идут</span></div>
    <div class="stat" style="text-align:center"><b>126 ч</b><span class="xs">учёбы</span></div>
    <div class="stat" style="text-align:center"><b>🔥 12</b><span class="xs">дней подряд</span></div>
  </div>
  <div class="sect"><h3>Мои курсы</h3></div>
  ${MY.map(([id, pr]) => { const c = CO[id]; return `<div class="card w press" data-go="mycourse/${id}" style="margin-bottom:10px;display:flex;gap:12px;align-items:center"><div class="thumb ${c.g} ph ph-${c.k}" style="width:62px;height:62px;border-radius:14px;font-size:26px">${c.em}</div><div class="f1"><b class="ell" style="display:block">${c.t}</b><div class="sm ell">Далее: ${NEXT[id]}</div><div class="row" style="gap:8px;margin-top:7px"><div class="prog f1"><i style="width:${pr}%"></i></div><b style="font-size:13px;color:var(--mint)">${pr}%</b></div></div></div>`; }).join('')}
  <div class="sect"><h3>Домашние задания</h3><a data-go="homework">Все</a></div>
  <div class="card w" style="padding:4px 14px">
    ${['h1', 'h2', 'h4'].map(id => { const h = HW[id]; return `<div class="lrow" data-go="hw/${id}"><div class="ico ${h.st === 'review' ? '' : 'o'}">${I(h.st === 'review' ? 'clock' : 'file', 20)}</div><div class="f1"><b class="ell" style="display:block">${h.t}</b><div class="sm">${CO[h.c].t}</div></div><span class="pill ${h.st === 'review' ? '' : 'o'}">${h.due}</span></div>`; }).join('')}
  </div>
  <div class="sect"><h3>Ближайшие эфиры</h3></div>
  <div class="card w" style="padding:4px 14px">
    <div class="lrow" data-go="live"><div class="ico r">${I('live', 20)}</div><div class="f1"><b>Торгую вживую</b><div class="sm">Дамир К. · сегодня 19:00</div></div><span class="pill r">Сегодня</span></div>
    <div class="lrow" data-act="remind"><div class="ico m">${I('mic', 20)}</div><div class="f1"><b>Speaking club</b><div class="sm">Анна Л. · суббота 12:00</div></div><span class="pill g">${I('bell', 13)} Напомнить</span></div>
  </div>
  <div class="sect"><h3>Сертификаты</h3><a data-go="profile">Все</a></div>
  <div class="hs">${DONE.map(([id, t, cr, g, em]) => `<div class="card press" data-go="cert/${id}" style="width:190px;flex:none"><div class="thumb ${g} ph ph-${id}" style="width:44px;height:44px;border-radius:50%;font-size:20px">${em}</div><b style="display:block;margin-top:10px;font-size:14px" class="ell">${t}</b><div class="xs">${CR[cr].short} · 🎓 сертификат</div></div>`).join('')}</div>`,
});

/* ---------- Chats ---------- */
R.chats = () => ({
  tab: 'chats', hdr: hdrBig('Чаты', `<button class="hbtn bg" data-toast="Новый чат — в следующей версии">${I('edit')}</button>`),
  body: `<div class="search" style="margin-bottom:6px">${I('search', 18)}<input placeholder="Поиск по чатам"></div>
  ${CHATS.map(c => { const who = c.group ? { g: c.g, ini: c.ini } : CR[c.who]; return `<div class="lrow" data-go="chat/${c.id}"><div class="av ${who.g}" style="width:54px;height:54px;font-size:${c.group ? 24 : 17}px">${face(who.ini)}</div><div class="f1"><div class="row" style="justify-content:space-between"><b class="ell">${c.group ? c.title : CR[c.who].name}</b><span class="xs">${c.time}</span></div><div class="row" style="justify-content:space-between;margin-top:2px"><span class="sm ell">${c.last}</span>${c.un ? `<span class="pill" style="background:var(--p);color:#fff;padding:2px 8px;font-size:11.5px">${c.un}</span>` : ''}</div></div></div>`; }).join('')}`,
});

R.chat = id => {
  const c = CHATS.find(x => x.id === id) || (CR[id]?.fresh ? { id, who: id } : CHATS[0]);
  const who = c.group ? { name: c.title, g: c.g, ini: c.ini } : CR[c.who];
  return {
    hdr: `<div class="hdr line"><button class="hbtn" data-back>${I('back', 24, 2.4)}</button><div class="row f1" style="gap:10px" ${c.group ? '' : `data-go="creator/${c.who}"`}>${`<div class="av ${who.g}" style="width:38px;height:38px;font-size:${c.group ? 18 : 13}px">${face(who.ini)}</div>`}<div class="f1"><b class="ell" style="display:block">${who.name}</b><div class="xs" style="color:var(--mint);font-weight:600">${c.group ? '248 участников' : 'в сети'}</div></div></div><button class="hbtn" data-toast="Звонки — в следующей версии">${I('more')}</button></div>`,
    body: `<div style="text-align:center;margin:10px 0 14px" class="xs">Сегодня</div><div id="msgs">${(MSG[id] || []).map(([d, t, tm]) => `<div class="bubble ${d}">${t}<span class="tm">${tm}</span></div>`).join('')}</div>`,
    footer: `<div class="composer"><button class="hbtn" data-toast="Прикрепить фото или файл">${I('plus', 24)}</button><input id="msg" placeholder="Сообщение…" autocomplete="off"><div class="send" data-act="send">${I('send', 18)}</div></div>`,
    after: () => { const s = document.querySelector('.scr'); s.scrollTop = 1e5; document.getElementById('msg').onkeydown = e => { if (e.key === 'Enter') act.send(); }; },
  };
};

/* ---------- Profile ---------- */
R.profile = () => ({
  tab: 'profile', pad: false,
  hdr: `<div class="hdr over"><div class="f1"></div><button class="hbtn" data-act="theme">${themeIcon()}</button><button class="hbtn" data-act="shareprofile">${I('share', 20)}</button><button class="hbtn" data-go="settings">${I('gear', 20)}</button></div>`,
  body: `<div style="height:calc(var(--sat) + 120px);background:linear-gradient(135deg,#5B5BF6,#14B892)"></div>
  <div style="padding:0 16px 24px">
    <div class="row" style="justify-content:space-between;align-items:flex-end;margin-top:-44px"><div style="border:4px solid var(--page);border-radius:50%">${av({ g: 'g1', ini: 'АМ' }, 88, 28)}</div><span class="pill o press" data-go="achievements">⭐ Уровень 7 · Знаток</span></div>
    <div style="font-size:23px;font-weight:800;margin-top:8px;letter-spacing:-.4px">Алия Мирзаева</div>
    <div class="sm">@aliya_m · Учусь трейдингу и английскому 📚</div>
    <div class="row" style="gap:16px;margin-top:10px;font-size:14px"><span><b>214</b> <span class="mute">подписчиков</span></span><span><b>96</b> <span class="mute">подписок</span></span></div>
    <div class="grid3" style="margin-top:14px">
      <div class="stat" style="text-align:center"><b>7</b><span class="xs">курсов пройдено</span></div>
      <div class="stat" style="text-align:center"><b>126 ч</b><span class="xs">учёбы</span></div>
      <div class="stat" style="text-align:center"><b>🔥 34</b><span class="xs">дня подряд</span></div>
    </div>
    <div class="sect"><h3>Значки</h3><a data-go="achievements">8 из 30</a></div>
    <div class="hs">${BADGES.filter(b => !b[3]).map(b => `<div class="bdg" style="width:70px;flex:none" data-act="badge" data-b="${BADGES.indexOf(b)}"><div class="b" style="background:${b[2]}">${b[0]}</div>${b[1]}</div>`).join('')}</div>
    <div class="sect"><h3>Пройденные курсы</h3><span class="xs" style="display:flex;gap:4px;align-items:center">${I('eye', 14)} видно всем</span></div>
    ${DONE.map(([id, t, cr, g, em]) => `<div class="lrow" data-go="cert/${id}"><div class="thumb ${g} ph ph-${id}">${em}</div><div class="f1"><b class="ell" style="display:block">${t}</b><div class="sm">${CR[cr].short} · сертификат</div></div><div style="width:28px;height:28px;border-radius:50%;background:var(--mint);color:#fff;display:flex;align-items:center;justify-content:center">${I('check', 15, 3)}</div></div>`).join('')}
    <div class="sect"><h3>Учусь сейчас</h3></div>
    ${MY.map(([id, pr]) => `<div class="row press" data-go="mycourse/${id}" style="padding:8px 0"><span class="f1 ell" style="font-weight:600">${CO[id].t}</span><div class="prog" style="width:90px"><i style="width:${pr}%"></i></div><b style="font-size:13px;width:36px;text-align:right">${pr}%</b></div>`).join('')}
    <div style="height:18px"></div>
    <div class="menu">
      <div class="mi" data-go="achievements"><div class="ico o">${I('trophy', 18)}</div><span class="f1">Достижения</span><span class="chev">${I('right', 18)}</span></div>
      <div class="mi" data-go="subs"><div class="ico">${I('star', 18)}</div><span class="f1">Мои подписки</span><span class="chev">${I('right', 18)}</span></div>
      <div class="mi" data-go="notifs"><div class="ico r">${I('bell', 18)}</div><span class="f1">Уведомления</span><span class="pill r" style="padding:2px 8px">3</span></div>
      <div class="mi" data-go="settings"><div class="ico g">${I('gear', 18)}</div><span class="f1">Настройки</span><span class="chev">${I('right', 18)}</span></div>
    </div>
    <div class="menu" style="margin-top:12px">
      <div class="mi" data-act="mode" data-m="creator"><div class="ico m">${I('swap', 18)}</div><span class="f1"><b>Режим создателя</b><div class="xs">Учи и зарабатывай</div></span><span class="chev">${I('right', 18)}</span></div>
    </div>
  </div>`,
});

R.achievements = () => ({
  hdr: hdrBack('Достижения'),
  body: `<div class="card" style="background:linear-gradient(135deg,#F5A524,#EA580C);color:#fff;padding:18px">
    <div class="row" style="justify-content:space-between"><div><div style="font-size:12px;font-weight:800;opacity:.9;letter-spacing:.5px">ТВОЙ УРОВЕНЬ</div><div style="font-size:26px;font-weight:800">7 · Знаток</div></div><div style="font-size:46px">🏅</div></div>
    <div class="prog" style="background:rgba(255,255,255,.3);margin-top:10px;height:8px"><i style="width:68%;background:#fff"></i></div>
    <div style="font-size:13px;margin-top:6px;opacity:.95">680 / 1000 очков до уровня «Мастер»</div>
  </div>
  <div class="grid3" style="margin-top:12px">
    <div class="stat" style="text-align:center"><b>🔥 34</b><span class="xs">дня подряд</span></div>
    <div class="stat" style="text-align:center"><b>8</b><span class="xs">значков</span></div>
    <div class="stat" style="text-align:center"><b>4</b><span class="xs">сертификата</span></div>
  </div>
  <div class="sect"><h3>Значки</h3><span class="sm">8 из 30</span></div>
  <div class="grid4">${BADGES.map((b, k) => `<div class="bdg ${b[3] ? 'lock' : ''}" data-act="badge" data-b="${k}"><div class="b" style="background:${b[2]}">${b[0]}</div>${b[1]}</div>`).join('')}</div>
  <div class="card w" style="margin-top:20px;display:flex;gap:12px;align-items:center"><span style="font-size:28px">🚀</span><div class="f1"><b>Следующий: 30 дней подряд</b><div class="prog" style="margin-top:8px"><i style="width:40%;background:var(--warn)"></i></div></div><span class="sm">12/30</span></div>
  <div class="sect"><h3>Как получать очки</h3></div>
  <div class="card w" style="padding:4px 14px">
    ${[['play', 'Урок пройден', '+10'], ['file', 'Домашка сдана', '+20'], ['live', 'Эфир посещён', '+15'], ['award', 'Курс завершён', '+200']].map(([i, t, p]) => `<div class="lrow" style="cursor:default"><div class="ico m">${I(i, 18)}</div><span class="f1">${t}</span><b style="color:var(--mint)">${p}</b></div>`).join('')}
  </div>`,
});

R.cert = id => {
  const d = DONE.find(x => x[0] === id) || DONE[0];
  return {
    hdr: hdrBack('Сертификат'),
    body: `<div style="text-align:center;margin:6px 0 14px"><div style="font-size:40px">🎉</div><div style="font-size:22px;font-weight:800;margin-top:6px">Курс пройден!</div></div>
    <div style="border-radius:22px;background:#fff;border:1px solid var(--line);padding:26px 20px;text-align:center;box-shadow:0 16px 36px -18px rgba(67,56,202,.45);position:relative">
      <div style="position:absolute;inset:7px;border:2px solid #E8E8FF;border-radius:17px;pointer-events:none"></div>
      <div style="display:flex;justify-content:center">${logo(46)}</div>
      <div style="font-size:12px;font-weight:800;letter-spacing:2px;color:var(--p);margin-top:12px">СЕРТИФИКАТ</div>
      <div class="sm" style="margin-top:12px">подтверждает, что</div>
      <div style="font-size:25px;font-weight:800;letter-spacing:-.4px;margin-top:2px">Алия Мирзаева</div>
      <div class="sm" style="margin-top:6px">успешно прошла курс</div>
      <div style="font-size:18px;font-weight:800;margin-top:2px">«${d[1]}»</div>
      <div class="row" style="justify-content:center;gap:28px;margin-top:16px"><div><b style="font-size:18px;display:block">48</b><span class="xs">уроков</span></div><div><b style="font-size:18px;display:block">36 ч</b><span class="xs">учёбы</span></div><div><b style="font-size:18px;display:block">5.0</b><span class="xs">за ДЗ</span></div></div>
      <div class="xs" style="margin-top:16px;border-top:1px solid var(--line);padding-top:12px">Преподаватель: <b style="color:var(--ink)">${CR[d[2]].name}</b> · декабрь 2026</div>
    </div>
    <div class="btn" style="margin-top:18px;background:linear-gradient(135deg,#F43F5E,#F59E0B)" data-toast="Открыли Instagram Stories (прототип)">${I('share', 20)} Поделиться в Instagram</div>
    <div class="btn ghost" style="margin-top:10px" data-toast="Отправлено в Telegram (прототип)">${I('send', 18)} Отправить в Telegram</div>
    <div class="btn light" style="margin-top:10px" data-toast="Сертификат сохранён">Сохранить PDF</div>`,
  };
};

R.notifs = () => ({
  hdr: hdrBack('Уведомления', `<button class="hbtn" data-toast="Все прочитаны">${I('check', 22)}</button>`, 'line'),
  body: NOTIFS.map(([i, c, t, s, tm, go], k) => `<div class="lrow" data-go="${go}" style="align-items:flex-start;${k < 3 ? '' : 'opacity:.75'}"><div class="ico ${c}">${I(i, 19)}</div><div class="f1"><div class="row" style="justify-content:space-between;align-items:flex-start"><b style="font-size:14.5px">${t}</b><span class="xs" style="white-space:nowrap;margin-left:8px">${tm}</span></div><div class="sm" style="margin-top:2px">${s}</div></div></div>`).join(''),
});

R.subs = () => ({
  hdr: hdrBack('Мои подписки'),
  body: `<div class="sect" style="margin-top:6px"><h3>На создателей</h3></div>
  <div class="card w press" data-go="creator/damir" style="display:flex;gap:12px;align-items:center">${av(CR.damir, 50)}<div class="f1"><b>Дамир Каримов</b><div class="sm">Всё включено · 3 месяца</div><div class="xs" style="margin-top:3px">Продлится 11 марта · $129</div></div><span class="pill m">Активна</span></div>
  <div class="sect"><h3>На курсы</h3></div>
  <div class="card w press" data-go="mycourse/eng" style="display:flex;gap:12px;align-items:center;margin-bottom:10px"><div class="thumb g2">🇬🇧</div><div class="f1"><b>Английский за 90 дней</b><div class="sm">1 месяц · $15</div><div class="xs" style="margin-top:3px">Продлится 3 января</div></div><span class="pill m">Активна</span></div>
  <div class="sect"><h3>Куплено навсегда</h3></div>
  <div class="card w press" data-go="mycourse/figma" style="display:flex;gap:12px;align-items:center"><div class="thumb g7">🎨</div><div class="f1"><b>Figma и UI-дизайн</b><div class="sm">Куплен 2 декабря · $139</div></div><span class="pill">♾️ Навсегда</span></div>
  <div class="btn light" style="margin-top:20px" data-toast="Управление оплатой — в настоящей версии">${I('card', 20)} Способы оплаты</div>`,
});

R.settings = () => ({
  hdr: hdrBack('Настройки'),
  body: `<div class="sect" style="margin-top:6px"><h3 style="font-size:15px;color:var(--mute);font-weight:700">ОФОРМЛЕНИЕ</h3></div>
  <div class="seg">${[['auto', 'Авто'], ['light', 'Светлая'], ['dark', 'Тёмная']].map(([t, l]) => `<div class="${S.theme === t ? 'on' : ''}" data-act="settheme" data-t="${t}">${l}</div>`).join('')}</div>
  <div class="xs" style="margin-top:6px">«Авто» меняет тему вместе с iPhone</div>
  <div class="sect"><h3 style="font-size:15px;color:var(--mute);font-weight:700">ЯЗЫК</h3></div>
  <div class="seg" data-act="seg"><div class="on">Русский</div><div data-toast="English version — coming soon">English</div></div>
  <div class="sect"><h3 style="font-size:15px;color:var(--mute);font-weight:700">УВЕДОМЛЕНИЯ</h3></div>
  <div class="menu">${[['Напоминания об уроках', 1], ['Прямые эфиры', 1], ['Домашние задания', 1], ['Мотивационные цитаты', 1], ['Новые истории', 0]].map(([t, on]) => `<div class="mi" data-act="tgl"><span class="f1">${t}</span><div class="tgl ${on ? 'on' : ''}"></div></div>`).join('')}</div>
  <div class="sect"><h3 style="font-size:15px;color:var(--mute);font-weight:700">ПРИВАТНОСТЬ</h3></div>
  <div class="menu">${[['Показывать пройденные курсы', 1], ['Показывать значки и уровень', 1], ['Открытый профиль', 1]].map(([t, on]) => `<div class="mi" data-act="tgl"><span class="f1">${t}</span><div class="tgl ${on ? 'on' : ''}"></div></div>`).join('')}</div>
  <div class="menu" style="margin-top:16px">
    <div class="mi" data-toast="Редактирование профиля — в настоящей версии"><div class="ico">${I('edit', 18)}</div><span class="f1">Редактировать профиль</span><span class="chev">${I('right', 18)}</span></div>
    <div class="mi" data-go="subs"><div class="ico">${I('card', 18)}</div><span class="f1">Подписки и оплата</span><span class="chev">${I('right', 18)}</span></div>
    <div class="mi" data-toast="Поддержка: support@coursemarketplace.app"><div class="ico m">${I('shield', 18)}</div><span class="f1">Помощь и поддержка</span><span class="chev">${I('right', 18)}</span></div>
    <div class="mi" data-act="logout"><div class="ico r">${I('logout', 18)}</div><span class="f1" style="color:var(--red)">Выйти</span></div>
  </div>
  <div class="proto-note">Course Marketplace · прототип v0.1</div>`,
});

/* ---------- Creator page ---------- */
R.creator = id => {
  const c = CR[id] || CR.damir; const cs = Object.keys(CO).filter(k => CO[k].cr === (CR[id] ? id : 'damir'));
  return {
    pad: false,
    hdr: `<div class="hdr over"><button class="hbtn" data-back>${I('back', 24, 2.4)}</button><div class="f1"></div><button class="hbtn" data-act="shareprofile">${I('share', 20)}</button></div>`,
    body: `<div class="${CO[cs[0]].g} ph ph-${cs[0]}" style="height:calc(var(--sat) + 140px);position:relative"></div>
    <div style="padding:0 16px 24px;position:relative;z-index:1">
      <div class="row" style="justify-content:space-between;align-items:flex-end;margin-top:-44px"><div style="border:4px solid var(--page);border-radius:50%">${av(c, 88, 28)}</div>${c.verified ? `<span class="pill">${I('check', 14, 3)} Проверен</span>` : ''}</div>
      <div style="font-size:23px;font-weight:800;margin-top:8px;letter-spacing:-.4px">${c.name}</div>
      <div class="sm">@${c.handle} · ${c.topic}</div>
      <div style="margin-top:10px;font-size:15px;line-height:1.45;color:var(--ink2)">${c.bio}</div>
      <div class="grid3" style="margin-top:14px">
        <div class="stat" style="text-align:center"><b>${c.fresh ? 'Новый' : c.rating + '★'}</b><span class="xs">рейтинг</span></div>
        <div class="stat" style="text-align:center"><b>${c.subs}</b><span class="xs">подписчиков</span></div>
        <div class="stat" style="text-align:center"><b>${c.reviews}</b><span class="xs">отзывов</span></div>
      </div>
      <div class="btn" style="margin-top:14px" data-go="checkout/cr-${id}">Подписка на создателя · ${money(c.price[0])}/мес</div>
      <div class="row" style="gap:10px;margin-top:10px"><div class="btn ghost sm f1" data-go="chat/${c.fresh || CHATS.some(x => x.id === id) ? id : 'damir'}">${I('chat', 18)} Написать</div><div class="btn light sm f1" ${c.fresh ? 'data-toast="Историй пока нет"' : `data-go="story/${Math.max(0, STORIES.findIndex(s => s.cr === id))}"`}>${I('image', 18)} Истории</div></div>
      <div class="seg" style="margin-top:18px" data-act="crtab"><div class="${S.crTab === 'courses' ? 'on' : ''}" data-v="courses">Курсы</div><div class="${S.crTab === 'reviews' ? 'on' : ''}" data-v="reviews">Отзывы</div><div class="${S.crTab === 'lives' ? 'on' : ''}" data-v="lives">Эфиры</div></div>
      <div id="crbody" style="margin-top:8px">${crTabBody(id, cs)}</div>
    </div>`,
  };
};
function crTabBody(id, cs) {
  if (CR[id]?.fresh && S.crTab !== 'courses') return `<div class="empty"><div class="big-emoji">${S.crTab === 'reviews' ? '💬' : '📡'}</div><b style="display:block;margin-top:10px;color:var(--ink)">${S.crTab === 'reviews' ? 'Отзывов пока нет' : 'Эфиров пока нет'}</b><div class="sm" style="margin-top:4px">${S.crTab === 'reviews' ? 'Пройди курс и оставь первый отзыв' : 'Здесь появятся эфиры создателя'}</div></div>`;
  if (S.crTab === 'reviews') return [['Тимур Б.', 'g7', 'ТБ', 'Эфиры — лучшее! Всё объясняет вживую, на реальных сделках.'], ['Ольга С.', 'g2', 'ОС', 'Наконец-то понятный курс. Домашки проверяют быстро.'], ['Rustam K.', 'g5', 'RK', 'За 2 месяца перестал терять депозит. Спасибо!']].map(([n, g, i, t]) => `<div class="card" style="margin-top:10px"><div class="row" style="gap:10px">${av({ g, ini: i }, 36, 12)}<div class="f1"><b>${n}</b><div class="stars">★★★★★</div></div><span class="xs">неделю назад</span></div><div style="margin-top:8px;font-size:14.5px;line-height:1.45">${t}</div></div>`).join('');
  if (S.crTab === 'lives') return `<div class="lrow" data-go="live"><div class="ico r">${I('live', 20)}</div><div class="f1"><b>Торгую вживую</b><div class="sm">Сегодня · 19:00</div></div><span class="pill r">LIVE скоро</span></div><div class="lrow" data-act="remind"><div class="ico">${I('calendar', 20)}</div><div class="f1"><b>Разбор недели</b><div class="sm">Воскресенье · 18:00</div></div><span class="pill g">Напомнить</span></div><div class="lrow" data-toast="Запись эфира (прототип)"><div class="ico g">${I('play', 16)}</div><div class="f1"><b>Запись: как я торгую новости</b><div class="sm">1 ч 12 мин · 3 дня назад</div></div></div>`;
  return cs.map(k => courseRow(k)).join('');
}

/* ---------- Course page ---------- */
R.course = id => {
  const c = CO[id] || CO.trade, cr = CR[c.cr], owned = S.owned.has(id);
  return {
    pad: false,
    hdr: `<div class="hdr over"><button class="hbtn" data-back>${I('back', 24, 2.4)}</button><div class="f1"></div><button class="hbtn" data-act="fav">${I('heart', 20)}</button><button class="hbtn" data-toast="Ссылка на курс скопирована">${I('share', 20)}</button></div>`,
    body: `<div class="cover ${c.g} ph ph-${c.k}" style="height:calc(var(--sat) + 230px);font-size:27px;padding:20px 18px;align-items:flex-end"><span class="em" style="font-size:64px;top:auto;bottom:70px;right:20px">${c.em}</span>${c.t}</div>
    <div style="padding:16px 16px 24px">
      <div class="row press" data-go="creator/${c.cr}">${av(cr, 44)}<div class="f1"><b>${cr.name}</b><div class="sm">${cr.topic}</div></div><span class="chev">${I('right', 18)}</span></div>
      <div class="row" style="gap:8px;margin-top:14px;flex-wrap:wrap"><span class="pill o">★ ${c.r} · ${c.rn} отзывов</span><span class="pill g">${I('play', 12)} ${c.n} уроков</span><span class="pill g">${I('clock', 13)} ${c.h} ч</span><span class="pill g">🇷🇺 RU</span>${c.live ? '<span class="pill r">● Эфиры</span>' : ''}</div>
      ${owned ? '' : `<div class="btn ghost sm" style="margin-top:14px" data-go="lesson/${c.mods ? id + '-' : ''}0">${I('play', 15)} Смотреть бесплатный урок</div>`}
      <div style="margin-top:14px;font-size:15.5px;line-height:1.5;color:var(--ink2)">${c.d}</div>
      <div class="sect"><h3>Чему ты научишься</h3></div>
      ${c.learn.map(l => `<div class="row" style="padding:6px 0;align-items:flex-start"><div style="width:24px;height:24px;border-radius:50%;background:var(--mintl);color:var(--mint);display:flex;align-items:center;justify-content:center;flex:none">${I('check', 14, 3)}</div><span style="font-size:15px">${l}</span></div>`).join('')}
      <div class="sect"><h3>Что внутри</h3></div>
      <div class="grid2">${[['play', 'Видеоуроки', `${c.n} уроков`], ['file', 'Домашки', 'с проверкой'], ['chat', 'Чат с учителем', 'личный и общий'], ['award', 'Сертификат', 'после курса']].map(([i, t, s]) => `<div class="card" style="padding:12px"><div class="ico" style="width:34px;height:34px;border-radius:10px">${I(i, 17)}</div><b style="display:block;margin-top:8px;font-size:14.5px">${t}</b><span class="xs">${s}</span></div>`).join('')}</div>
      <div class="sect"><h3>Программа</h3><span class="sm">${c.n} уроков</span></div>
      ${(c.mods || MODULES.slice(0, 3)).map((m, mi) => `<div class="card w" style="margin-bottom:10px;padding:6px 14px"><div style="font-weight:800;padding:8px 0 4px">${m.t}</div>${m.l.map(([t, d], li) => `<div class="lrow" ${owned || (mi === 0 && li === 0) ? `data-go="lesson/${c.mods ? id + '-' : ''}${mi * 4 + li}"` : 'data-act="locked"'}><div class="ico ${mi === 0 && li === 0 ? 'm' : 'g'}" style="width:30px;height:30px;border-radius:9px">${I(owned || (mi === 0 && li === 0) ? 'play' : 'lock', 13)}</div><span class="f1" style="font-size:14.5px">${t}</span><span class="xs">${mi === 0 && li === 0 && !owned ? 'Бесплатно' : d}</span></div>`).join('')}</div>`).join('')}
      ${cr.fresh ? `<div class="sect"><h3>Отзывы</h3></div><div class="card sm">Отзывов пока нет. Курс только появился.</div>` : `<div class="sect"><h3>Отзывы</h3><a data-act="crtabgo" data-id="${c.cr}">Все</a></div>
      <div class="card"><div class="row" style="gap:10px">${av({ g: 'g7', ini: 'ТБ' }, 36, 12)}<div class="f1"><b>Тимур Б.</b><div class="stars">★★★★★</div></div></div><div style="margin-top:8px;font-size:14.5px">Лучший курс, что я проходил. Домашки и эфиры — огонь 🔥</div></div>`}
      <div style="height:80px"></div>
    </div>`,
    footer: `<div class="foot" style="display:flex;gap:12px;align-items:center">${owned ? `<div class="btn mint" data-go="mycourse/${id}">${I('play', 18)} Продолжить обучение</div>` : `<div><div class="xs">от</div><div style="font-size:21px;font-weight:800">${money(c.p[0])}<span class="sm">/мес</span></div></div><div class="btn f1" data-go="checkout/${id}">Выбрать доступ</div>`}</div>`,
  };
};

/* ---------- Checkout ---------- */
R.checkout = arg => {
  const isCr = arg.startsWith('cr-'); const crId = isCr ? arg.slice(3) : CO[arg]?.cr || 'damir'; const cr = CR[crId] || CR.damir;
  const cId = isCr ? Object.keys(CO).find(k => CO[k].cr === crId) : arg; const c = CO[cId] || CO.trade;
  if (!S.ck || S.ck.arg !== arg) S.ck = { arg, kind: isCr ? 'creator' : 'course', per: isCr ? 1 : 0 };
  Object.assign(S.ck, { cr, c });
  return {
    hdr: hdrBack('Оформление доступа', '', 'line'),
    body: `<div class="card ${c.g} ph ph-${c.k}" style="color:#fff;margin-top:8px;display:flex;gap:12px;align-items:center">${av(cr, 46)}<div class="f1"><b>${cr.name}</b><div style="font-size:13px;opacity:.85">${c.t}</div></div></div>
    <div class="step"><span>1</span>Что открыть</div>
    <div class="opt" data-act="ckkind" data-k="course"><span class="radio"></span><div class="f1"><b>Только этот курс</b><div class="sm">Уроки, домашки и чат курса</div></div><div class="price">от ${money(c.p[0])}</div></div>
    <div class="opt" data-act="ckkind" data-k="creator"><span class="radio"></span><div class="f1"><b>Всё от ${cr.short}</b> <span class="pill m" style="padding:2px 8px;font-size:11px">выгоднее</span><div class="sm">Все курсы, эфиры, истории и личный чат</div></div><div class="price">от ${money(cr.price[0])}</div></div>
    <div class="step"><span>2</span>На сколько</div>
    <div class="seg" id="ckper">${['1 мес', '3 мес', '5 мес', 'Навсегда'].map((t, k) => `<div data-act="ckper" data-i="${k}">${t}</div>`).join('')}</div>
    <div class="card" style="margin-top:14px"><div class="row" style="justify-content:space-between"><span class="mute">Итого</span><b id="cktotal" style="font-size:24px;letter-spacing:-.5px"></b></div><div class="sm" id="cknote" style="margin-top:2px"></div></div>
    <div class="row" style="gap:10px;margin-top:14px"><span style="font-size:20px">🛡️</span><div class="sm">Отменить подписку можно в любой момент в профиле.</div></div>
    <div class="row" style="justify-content:center;gap:10px;margin-top:18px;font-size:11px;font-weight:800;color:var(--mute2);letter-spacing:.4px"><span>VISA</span>·<span>MASTERCARD</span>·<span>DISCOVER</span></div>`,
    footer: `<div class="foot"><div class="btn" data-act="pay" data-c="${cId}">${I('lock', 18)} <span id="paytxt"></span></div></div>`,
    after: ckUpdate,
  };
};
function ckUpdate() {
  const k = S.ck; if (k.kind === 'creator' && k.per === 3) k.per = 2;
  const pr = k.kind === 'creator' ? k.cr.price : k.c.p, m = [1, 3, 5][k.per], price = pr[k.per]; k.price = price;
  document.querySelectorAll('.opt').forEach(o => o.classList.toggle('on', o.dataset.k === k.kind));
  document.querySelectorAll('#ckper > div').forEach((d, i) => { d.classList.toggle('on', i === k.per); d.style.display = i === 3 && k.kind === 'creator' ? 'none' : ''; });
  document.getElementById('cktotal').textContent = money(price);
  document.getElementById('cknote').textContent = k.per === 3 ? 'Один платёж, и курс твой навсегда' : k.per === 0 ? 'Каждый месяц, отмена в любой момент' : `≈ ${money(Math.round(price / m))} в месяц · экономия ${Math.round((1 - price / (pr[0] * m)) * 100)}%`;
  document.getElementById('paytxt').textContent = 'Оплатить ' + money(price);
}
R.success = id => ({
  raw: `<div class="scr fade" style="display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;padding:24px;background:linear-gradient(180deg,var(--page),var(--mintl))">
    <div style="width:110px;height:110px;border-radius:50%;background:var(--mint);color:#fff;display:flex;align-items:center;justify-content:center;box-shadow:0 18px 40px -12px rgba(20,184,146,.6)">${I('check', 56, 3)}</div>
    <div style="font-size:28px;font-weight:800;margin-top:26px;letter-spacing:-.5px">Доступ открыт! 🎉</div>
    <div class="mute" style="margin-top:8px;font-size:16px;line-height:1.45">«${(CO[id] || CO.trade).t}» теперь в разделе «Учёба». Удачи в обучении!</div>
    <div class="pill o" style="margin-top:16px">+50 очков за старт</div>
    <div style="width:100%;margin-top:30px" class="col"><div class="btn" data-go="mycourse/${id}">Начать обучение</div><div class="btn light" style="margin-top:10px" data-tab="home">На главную</div></div>
    <div class="proto-note">Прототип: настоящей оплаты не было</div>
  </div>`,
});

/* ---------- My course & lesson ---------- */
R.mycourse = id => {
  const c = CO[id] || CO.trade; let n = 0;
  return {
    hdr: hdrBack(c.t),
    body: `<div class="card ${c.g}" style="color:#fff;padding:16px">
      <div class="row"><div class="f1"><div style="font-size:12px;opacity:.8;font-weight:700">ПРОГРЕСС КУРСА</div><div style="font-size:26px;font-weight:800">${id === 'eng' ? 68 : id === 'figma' ? 12 : c.mods ? 0 : 42}%</div></div><div style="font-size:44px">${c.em}</div></div>
      <div class="prog" style="background:rgba(255,255,255,.25);margin-top:6px"><i style="width:${id === 'eng' ? 68 : id === 'figma' ? 12 : c.mods ? 0 : 42}%;background:#3EE0B8"></i></div>
      <div class="row" style="gap:16px;margin-top:10px;font-size:13px;opacity:.9"><span>${I('play', 12)} ${c.mods ? 0 : 5} из ${c.n}</span><span>${I('clock', 13)} ${c.mods ? c.h + ' ч видео' : '6 ч учёбы'}</span></div>
    </div>
    <div class="grid3" style="margin-top:12px">
      <div class="card press" ${c.mods ? 'data-toast="Домашки откроются после первого урока"' : 'data-go="hw/h1"'} style="text-align:center;padding:12px 6px"><div style="font-size:24px">📝</div><div class="xs" style="color:var(--ink);font-weight:600;margin-top:4px">Домашки</div></div>
      <div class="card press" data-go="chat/${c.mods ? c.cr : 'grp'}" style="text-align:center;padding:12px 6px"><div style="font-size:24px">💬</div><div class="xs" style="color:var(--ink);font-weight:600;margin-top:4px">${c.mods ? 'Чат с учителем' : 'Чат курса'}</div></div>
      <div class="card press" ${c.mods ? 'data-toast="Эфиров пока нет"' : 'data-go="live"'} style="text-align:center;padding:12px 6px"><div style="font-size:24px">🔴</div><div class="xs" style="color:var(--ink);font-weight:600;margin-top:4px">${c.mods ? 'Эфиры' : 'Эфир 19:00'}</div></div>
    </div>
    <div class="sect"><h3>Уроки</h3></div>
    ${(c.mods || MODULES).map(m => `<div class="card w" style="margin-bottom:10px;padding:6px 14px"><div style="font-weight:800;padding:8px 0 4px">${m.t}</div>${m.l.map(([t, d, done]) => { const k = n++; const next = k === (c.mods ? 0 : 5); return `<div class="lrow" data-go="lesson/${c.mods ? id + '-' : ''}${k}" style="${next ? 'background:var(--pl);margin:0 -14px;padding:12px 14px;border-radius:0' : ''}"><div style="width:30px;height:30px;border-radius:50%;flex:none;display:flex;align-items:center;justify-content:center;${done ? 'background:var(--mint);color:#fff' : next ? 'background:var(--p);color:#fff' : 'background:var(--bg);color:var(--mute)'}">${done ? I('check', 15, 3) : I('play', 12)}</div><div class="f1"><div style="font-size:14.5px;font-weight:${next ? 700 : 500}">${t}</div>${next ? '<div class="xs" style="color:var(--p);font-weight:600">Следующий урок</div>' : ''}</div><span class="xs">${d}</span></div>`; }).join('')}</div>`).join('')}
    <div class="sect"><h3>Материалы</h3></div>
    <div class="card w" style="padding:4px 14px">${(c.files || [['book', 'Учебник «Основы трейдинга»', 'PDF · 4.2 МБ'], ['file', 'Шпаргалка по паттернам', 'PDF · 1.1 МБ'], ['file', 'Чек-лист сделки', 'PDF · 0.3 МБ']]).map(([i, t, s]) => `<div class="lrow" data-toast="Открываем «${t}» (прототип)"><div class="ico">${I(i, 19)}</div><div class="f1"><b style="font-size:14.5px">${t}</b><div class="xs">${s}</div></div><span class="chev">${I('right', 18)}</span></div>`).join('')}</div>`,
  };
};

R.lesson = k => {
  const own = CO[String(k).split('-')[0]]?.mods ? CO[String(k).split('-')[0]] : null, pre = own ? own.k + '-' : '', lc = own || CO.trade, lcr = CR[lc.cr];
  k = +String(k).split('-').pop() || 0; const all = (own ? own.mods : MODULES).flatMap((m, mi) => m.l.map(l => [mi, ...l])); const L = all[k] || all[0];
  S.playing = false;
  return {
    pad: false,
    hdr: hdrBack(`Урок ${k + 1}`, `<button class="hbtn" data-toast="Урок сохранён офлайн">${I('upload', 20)}</button>`),
    body: `<div class="g6 ph vid ph-${lc.k}" style="aspect-ratio:16/9;position:relative;display:flex;align-items:center;justify-content:center" data-act="play">
      
      <div class="spd" data-act="speed">${['1x', '1.25x', '1.5x', '2x'][S.speed]}</div>
      <div id="pbtn" style="width:64px;height:64px;border-radius:50%;background:rgba(255,255,255,.2);backdrop-filter:blur(8px);color:#fff;display:flex;align-items:center;justify-content:center">${I('play', 28)}</div>
      <div style="position:absolute;bottom:10px;left:14px;right:14px"><div class="prog" style="background:rgba(255,255,255,.25);height:4px"><i id="vbar" style="width:38%;background:#fff;transition:width .5s linear"></i></div><div class="row" style="justify-content:space-between;color:#fff;font-size:12px;margin-top:5px"><span id="vtime">06:12</span><span>${L[2]}</span></div></div>
    </div>
    <div style="padding:16px">
      <div class="sm">Модуль ${L[0] + 1} · Урок ${k + 1}</div>
      <div style="font-size:22px;font-weight:800;margin-top:2px;letter-spacing:-.3px">${L[1]}</div>
      <div class="row press" data-go="creator/${lc.cr}" style="margin-top:12px">${av(lcr, 36, 12)}<div class="f1"><b style="font-size:14.5px">${lcr.name}</b><div class="xs">${lc.t}</div></div></div>
      <div class="row" style="gap:8px;margin-top:14px"><div class="btn ghost sm f1" data-go="chat/${lc.cr}">${I('chat', 17)} Вопрос учителю</div><div class="btn light sm f1" data-act="markdone">${I('check', 17, 2.6)} Пройдено</div></div>
      <div class="sect"><h3>О чём урок</h3></div>
      <div style="font-size:15px;line-height:1.5;color:var(--ink2)">${lc.about || 'Разбираем, как находить сильные уровни на графике, почему цена от них отскакивает и как отличить настоящий пробой от ложного.'}</div>
      <div class="sect"><h3>Материалы</h3></div>
      <div class="card w" style="padding:4px 14px">
        <div class="lrow" data-toast="Открываем конспект (прототип)"><div class="ico">${I('file', 19)}</div><span class="f1">Конспект урока.pdf</span><span class="chev">${I('right', 18)}</span></div>
        <div class="lrow" data-toast="Открываем учебник (прототип)"><div class="ico">${I('book', 19)}</div><span class="f1">Учебник, глава 3</span><span class="chev">${I('right', 18)}</span></div>
        <div class="lrow" ${own ? 'data-toast="Домашки откроются после первого урока"' : 'data-go="hw/h1"'}><div class="ico o">${I('clock', 19)}</div><span class="f1">Домашнее задание${own ? '' : ' · до пятницы'}</span><span class="chev">${I('right', 18)}</span></div>
      </div>
      <div class="row" style="gap:10px;margin-top:20px">${k > 0 ? `<div class="btn light f1" data-go="lesson/${pre}${k - 1}" data-replace>${I('back', 18)} Назад</div>` : ''}<div class="btn f1" data-go="lesson/${pre}${Math.min(k + 1, all.length - 1)}" data-replace>Следующий ${I('right', 18)}</div></div>
    </div>`,
  };
};

/* ---------- Homework ---------- */
R.homework = () => ({
  hdr: hdrBack('Домашние задания'),
  body: `<div class="seg" style="margin:6px 0 14px"><div class="on" data-act="hwtab" data-v="0">Активные · 3</div><div data-act="hwtab" data-v="1">Проверенные · 1</div></div>
  ${[0, 1].map(v => `<div class="hwlist" ${v ? 'style="display:none"' : ''}>${Object.entries(HW).filter(([, h]) => (h.st === 'done') === !!v).map(([id, h]) => `<div class="card ${h.st === 'done' ? '' : 'w'} press" data-go="hw/${id}" style="margin-bottom:10px;${h.st === 'done' ? 'background:var(--mintl)' : ''}"><div class="row" style="justify-content:space-between;align-items:flex-start"><b style="font-size:15.5px">${h.t}</b>${h.st === 'done' ? `<span class="pill m">${h.grade}</span>` : `<span class="pill ${h.st === 'review' ? '' : 'o'}">${h.due}</span>`}</div><div class="sm" style="margin-top:4px">${CO[h.c].t}</div></div>`).join('')}</div>`).join('')}`,
});
R.hw = id => {
  const h = HW[id] || HW.h1; S.attached = false;
  if (h.st === 'done') return {
    hdr: hdrBack('Домашнее задание'),
    body: `<div class="sm" style="margin-top:6px">${CO[h.c].t}</div><div style="font-size:22px;font-weight:800;margin-top:2px">${h.t}</div>
    <div class="card" style="margin-top:16px;background:var(--mintl)"><div class="row"><div style="font-size:34px">⭐</div><div class="f1"><div class="xs" style="color:var(--mint-ink);font-weight:700">ОЦЕНКА</div><div style="font-size:24px;font-weight:800;color:var(--mint-ink)">${h.grade}</div></div><span class="pill o">+20 очков</span></div></div>
    <div class="sect"><h3>Комментарий учителя</h3></div>
    <div class="row" style="align-items:flex-start">${av(CR.damir, 38, 13)}<div class="bubble in" style="max-width:none;flex:1">${h.fb}</div></div>
    <div class="sect"><h3>Твоя работа</h3></div>
    <div class="g6" style="border-radius:16px;height:180px;display:flex;align-items:center;justify-content:center;color:#9AE6D0;font-size:15px">📈 скриншот графика</div>`,
  };
  return {
    hdr: hdrBack('Домашнее задание'),
    body: `<div class="row" style="gap:8px;margin-top:6px"><span class="pill o">${I('clock', 13)} ${h.due}</span><span class="pill g">+20 очков</span></div>
    <div style="font-size:22px;font-weight:800;margin-top:12px;letter-spacing:-.3px">${h.t}</div>
    <div class="sm" style="margin-top:2px">${CO[h.c].t} · ${CR[CO[h.c].cr].short}</div>
    <div class="card" style="margin-top:14px;font-size:15px;line-height:1.5">${h.d || 'Работа отправлена учителю. Обычно проверка занимает до 24 часов.'}</div>
    ${h.st === 'review' ? `<div class="card w" style="margin-top:14px;display:flex;gap:12px;align-items:center"><div class="ico">${I('clock', 20)}</div><div class="f1"><b>На проверке</b><div class="sm">Max R. проверит до завтра</div></div></div>` : `
    <div class="sect"><h3>Твой ответ</h3></div>
    <div class="field"><textarea rows="3" placeholder="Напиши комментарий к работе…"></textarea></div>
    <div class="upload" id="upl" data-act="attach">${I('upload', 26)}<span>Прикрепить фото или файл</span></div>
    <div class="btn" style="margin-top:16px" data-act="submithw">Сдать задание</div>`}`,
  };
};

/* ---------- Live ---------- */
function candles(w, h, n, seed) {
  let x = seed; const rnd = () => { x = (x * 9301 + 49297) % 233280; return x / 233280; }; let p = 100; const d = [];
  for (let k = 0; k < n; k++) { const o = p, c = o + (rnd() - .44) * 7; d.push([o, c, Math.max(o, c) + rnd() * 2.5, Math.min(o, c) - rnd() * 2.5]); p = c; }
  const mx = Math.max(...d.map(v => v[2])), mn = Math.min(...d.map(v => v[3])), Y = v => 8 + (mx - v) / (mx - mn) * (h - 16), cw = w / n;
  return `<svg width="100%" height="100%" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none"><g stroke="#1F2533">${[1, 2, 3, 4].map(i => `<line x1="0" x2="${w}" y1="${h * i / 5}" y2="${h * i / 5}"/>`).join('')}</g><line x1="0" x2="${w}" y1="${Y(d[Math.floor(n * .55)][1])}" y2="${Y(d[Math.floor(n * .55)][1])}" stroke="#E8B04B" stroke-dasharray="4 3"/>${d.map(([o, c, hi, lo], k) => { const col = c >= o ? '#10B981' : '#EF4444', cx = k * cw + cw / 2; return `<line x1="${cx}" y1="${Y(hi)}" x2="${cx}" y2="${Y(lo)}" stroke="${col}"/><rect x="${cx - cw * .32}" y="${Math.min(Y(o), Y(c))}" width="${cw * .64}" height="${Math.max(1.5, Math.abs(Y(c) - Y(o)))}" fill="${col}"/>`; }).join('')}</svg>`;
}
const LIVECHAT = [['тимур', '#A5A6FF', 'почему вход именно тут?'], ['aliya_m', '#3FE0B8', 'вижу ретест уровня 🔥'], ['Дамир К.', '#E8B04B', 'да, ретест + объём, стоп под уровнем'], ['max_r', '#FF7A8A', 'спасибо, очень понятно'], ['olga.s', '#A5A6FF', 'а какой тейк ставите?'], ['Дамир К.', '#E8B04B', 'тейк на следующем уровне, риск 1 к 3'], ['rustam', '#3FE0B8', 'первый раз на эфире, круто!'], ['sara.l', '#FF7A8A', '🔥🔥🔥']];
R.live = host => ({
  raw: `<div class="darkscr fade" style="flex:1;display:flex;flex-direction:column;overflow:hidden">
    <div style="position:relative;height:calc(var(--sat) + 320px);flex:none;background:#0B0E15">
      <div class="hdr dark" style="position:absolute;top:0;left:0;right:0;z-index:3"><button class="hbtn" data-back>${I('close', 22, 2.4)}</button><div class="row f1" style="gap:6px"><span class="pill" style="background:var(--red);color:#fff">● LIVE</span><span class="pill" style="background:rgba(255,255,255,.14);color:#fff">${I('eye', 13)} <span id="viewers">1 247</span></span></div><span class="xs" style="color:#9AA0B2">BTC/USDT · 15m</span></div>
      <div style="position:absolute;left:8px;right:8px;top:calc(var(--sat) + 64px);bottom:52px">${candles(360, 220, 36, 11)}</div>
      <div class="row" style="position:absolute;left:14px;right:14px;bottom:12px">${av(CR.damir, 34, 12)}<div class="f1"><b style="font-size:14px">${host ? 'Вы в эфире' : 'Дамир К.'}</b><div class="xs" style="color:#9AA0B2">${I('mic', 11)} ${host ? 'демонстрация экрана' : 'комментирует сделку'}</div></div><span class="pill" style="background:#10B981;color:#fff">LONG +2.4%</span></div>
    </div>
    <div style="padding:12px 16px 0;flex:none"><b style="font-size:17px">Торгую вживую: сессия Нью-Йорка</b></div>
    <div id="lchat" style="flex:1;overflow-y:auto;padding:8px 16px;font-size:14.5px;line-height:1.55"></div>
    <div id="hearts" style="position:absolute;right:20px;bottom:90px;width:40px;height:300px;pointer-events:none"></div>
    <div class="composer" style="background:#0B0E15;border-color:#1F2230">${host ? `<div class="btn red sm f1" data-back>Завершить эфир</div>` : `<input id="lmsg" placeholder="Написать в чат…" style="background:#1A1E29;color:#fff" autocomplete="off"><div class="send" style="background:#1A1E29" data-act="lsend">${I('send', 18)}</div><div class="send" style="background:var(--red)" data-act="heart">${I('heart', 18)}</div>`}</div>
  </div>`,
  after: () => {
    let i = 0; const box = document.getElementById('lchat');
    const add = (n, col, t) => { const d = document.createElement('div'); d.className = 'fade'; d.innerHTML = `<b style="color:${col}">${n}:</b> <span style="color:${n.includes('Дамир') ? '#fff' : '#C3C7D4'}">${t}</span>`; box.append(d); box.scrollTop = 1e5; };
    for (; i < 3; i++) add(...LIVECHAT[i]);
    every(() => { add(...LIVECHAT[i % LIVECHAT.length]); i++; const v = document.getElementById('viewers'); if (v) v.textContent = (1247 + i * 3).toLocaleString('ru'); }, 2200);
    every(() => act.heart(true), 1600);
    const inp = document.getElementById('lmsg'); if (inp) inp.onkeydown = e => { if (e.key === 'Enter') act.lsend(); };
    live._add = add;
  },
});
const live = {};

/* ---------- Story ---------- */
R.story = k => {
  k = +k || 0; const s = STORIES[k] || STORIES[0]; const c = CR[s.cr];
  return {
    raw: `<div class="fade" style="flex:1;position:relative;background:linear-gradient(180deg,rgba(0,0,0,.5),rgba(0,0,0,.1) 28%,rgba(0,0,0,.25) 55%,rgba(0,0,0,.8)),url(img/stories/${k}.jpg) center/cover,${s.g};color:#fff;text-shadow:0 1px 12px rgba(0,0,0,.4);display:flex;flex-direction:column;padding:calc(var(--sat) + 10px) 14px calc(var(--sab) + 18px)">
      <div class="row" style="gap:4px">${STORIES.map((_, j) => `<div class="f1" style="height:3px;border-radius:3px;background:rgba(255,255,255,.35);overflow:hidden"><i id="sb${j}" style="display:block;height:100%;background:#fff;width:${j < k ? 100 : 0}%"></i></div>`).join('')}</div>
      <div class="row" style="margin-top:12px">${av(c, 38, 13)}<div class="f1"><b style="font-size:14.5px">${c.name}</b><div style="font-size:12px;opacity:.75">для учеников · 2 ч</div></div><button class="hbtn" style="color:#fff" data-back>${I('close', 24, 2.4)}</button></div>
      <div style="flex:1;display:flex;flex-direction:column;justify-content:flex-end;text-align:center;padding:0 10px 26px">
        <div style="font-size:30px;font-weight:800;margin-top:20px;line-height:1.15;letter-spacing:-.5px">${s.t}</div>
        <div style="font-size:17px;margin-top:14px;opacity:.9;line-height:1.45">${s.s}</div>
      </div>
      <div class="row" style="gap:10px"><div style="flex:1;height:46px;border-radius:23px;border:1.5px solid rgba(255,255,255,.6);display:flex;align-items:center;padding:0 16px;font-size:15px;opacity:.85" data-go="chat/${CHATS.some(x => x.id === s.cr) ? s.cr : 'damir'}">Ответить ${c.short}…</div><button class="hbtn" style="color:#fff;width:46px;height:46px" data-act="like">${I('heart', 26)}</button></div>
      <div data-act="snext" data-d="-1" style="position:absolute;left:0;top:90px;bottom:90px;width:35%"></div>
      <div data-act="snext" data-d="1" style="position:absolute;right:0;top:90px;bottom:90px;width:65%"></div>
    </div>`,
    after: () => { S.story = k; const bar = document.getElementById('sb' + k); requestAnimationFrame(() => { bar.style.transition = 'width 5s linear'; bar.style.width = '100%'; }); later(() => act.snext(null, 1), 5000); },
  };
};

/* ================= CREATOR MODE ================= */
R.dash = () => ({
  tab: 'dash',
  hdr: `<div class="hdr"><div class="row f1" style="gap:10px">${av(CR.damir, 40, 14)}<div><div class="xs">Кабинет создателя</div><div style="font-size:19px;font-weight:800">Дамир Каримов</div></div></div><button class="hbtn bg" data-toast="2 новых уведомления">${I('bell')}<span class="dot"></span></button></div>`,
  body: `<div class="card" style="background:linear-gradient(160deg,#5B5BF6,#4338CA);color:#fff;padding:18px;margin-top:4px">
    <div class="row" style="justify-content:space-between"><span style="font-size:13px;opacity:.85">Доход за декабрь</span><span class="pill" style="background:rgba(255,255,255,.18);color:#fff" data-toast="Выплата $8 420 придёт 15 декабря">Вывести</span></div>
    <div style="font-size:36px;font-weight:800;letter-spacing:-1px">$8 420</div><div style="font-size:13px;color:#9FF3DA">▲ 18% к ноябрю</div>
    <div class="row" style="align-items:flex-end;gap:7px;height:70px;margin-top:12px">${[38, 52, 47, 64, 58, 76, 88].map((b, k) => `<div class="f1" style="height:${b * .78}px;border-radius:6px;background:${k === 6 ? '#3EE0B8' : 'rgba(255,255,255,.35)'}"></div>`).join('')}</div>
    <div class="row" style="justify-content:space-between;font-size:11px;opacity:.7;margin-top:5px">${['Июн', 'Июл', 'Авг', 'Сен', 'Окт', 'Ноя', 'Дек'].map(m => `<span class="f1" style="text-align:center">${m}</span>`).join('')}</div>
  </div>
  <div class="grid2" style="margin-top:10px">
    <div class="stat press" data-tab="students"><b>312</b><span class="xs">учеников · +24</span></div>
    <div class="stat"><b>4.9★</b><span class="xs">рейтинг</span></div>
    <div class="stat"><b>47 мин</b><span class="xs">в день на уроках</span></div>
    <div class="stat press" data-go="review"><b style="color:var(--warn)">18</b><span class="xs">ДЗ на проверку</span></div>
  </div>
  <div class="sect"><h3>Быстрые действия</h3></div>
  <div class="grid2">${[['plus', 'Новый курс', 'editor', ''], ['live', 'Начать эфир', 'golive', 'r'], ['spark', 'ИИ-помощник', 'ai', 'o'], ['quote', 'Цитата дня', 'quote', 'm']].map(([i, t, go, c]) => `<div class="card press" data-go="${go}" style="display:flex;gap:10px;align-items:center;padding:14px"><div class="ico ${c}">${I(i, 20)}</div><b style="font-size:14.5px">${t}</b></div>`).join('')}</div>
  <div class="sect"><h3>Проверить домашки</h3><a data-tab="students">Все 18</a></div>
  <div class="card w" style="padding:4px 14px">${STUDENTS.slice(0, 3).map(([n, g, i]) => `<div class="lrow" data-go="review">${av({ g, ini: i }, 40, 13)}<div class="f1"><b>${n}</b><div class="sm">Найди 3 уровня на графике</div></div><span class="pill o">Проверить</span></div>`).join('')}</div>
  <div class="sect"><h3>Где ученики останавливаются</h3></div>
  <div class="card w">${[['Урок 3 · Виды ордеров', 92], ['Урок 7 · Тренды', 71], ['Урок 12 · Психология', 44]].map(([n, v]) => `<div style="margin:6px 0 12px"><div class="row" style="justify-content:space-between;font-size:14px"><span>${n}</span><b>${v}%</b></div><div class="prog" style="margin-top:6px"><i style="width:${v}%;background:${v < 50 ? 'var(--warn)' : 'var(--mint)'}"></i></div></div>`).join('')}<div class="xs">💡 Урок 12 досматривают только 44%. Попробуй разделить его на два коротких.</div></div>
  <div class="proto-note">Прототип: цифры для примера</div>`,
});

R.ccourses = () => ({
  tab: 'ccourses', hdr: hdrBig('Мои курсы', `<button class="hbtn bg" data-go="editor">${I('plus')}</button>`),
  body: `${['trade', 'risk'].map((id, k) => { const c = CO[id]; return `<div class="card w press" data-go="course/${id}" style="margin-bottom:12px;padding:0;overflow:hidden"><div class="cover ${c.g} ph ph-${c.k}" style="height:96px"><span class="tg" style="background:#10B981">● Опубликован</span><span class="em">${c.em}</span>${c.t}</div><div class="grid3" style="padding:12px"><div><b>${k ? 86 : 226}</b><div class="xs">учеников</div></div><div><b>${k ? '$1 240' : '$7 180'}</b><div class="xs">в декабре</div></div><div><b>★ ${c.r}</b><div class="xs">${c.rn} отз.</div></div></div></div>`; }).join('')}
  <div class="card w" style="margin-bottom:12px;border-style:dashed;display:flex;gap:12px;align-items:center" data-go="editor"><div class="thumb" style="background:var(--bg)">📝</div><div class="f1"><b>Психология трейдинга</b><div class="sm">Черновик · 4 урока</div></div><span class="pill g">Черновик</span></div>
  <div class="btn" data-go="editor">${I('plus', 20)} Создать курс</div>
  <div class="sect"><h3>Подписка на вас</h3></div>
  <div class="card"><div class="row" style="justify-content:space-between"><b>Всё включено</b><span class="pill m">148 подписчиков</span></div><div class="row" style="gap:8px;margin-top:10px">${CR.damir.price.map((p, i) => `<div class="stat f1" style="text-align:center;background:var(--card)"><span class="xs">${[1, 3, 5][i]} мес</span><b style="font-size:16px">$${p}</b></div>`).join('')}</div><div class="btn light sm" style="margin-top:10px" data-toast="Редактор цен (прототип)">Изменить цены</div></div>`,
});

R.students = () => ({
  tab: 'students', hdr: hdrBig('Ученики'),
  body: `<div class="search">${I('search', 18)}<input id="q" placeholder="Поиск учеников"></div>
  <div class="chips" style="margin-top:12px">${['Все · 312', 'На проверку · 18', 'Отстают · 27', 'Закончили · 41'].map((c, k) => `<div class="chip ${k ? '' : 'on'}" data-act="chipon">${c}</div>`).join('')}</div>
  <div class="sect"><h3>Ждут проверки</h3></div>
  <div class="card w" style="padding:4px 14px">${STUDENTS.slice(0, 2).map(([n, g, i]) => `<div class="lrow" data-go="review">${av({ g, ini: i }, 40, 13)}<div class="f1"><b>${n}</b><div class="sm">Найди 3 уровня на графике · 2 ч назад</div></div><span class="pill o">Проверить</span></div>`).join('')}</div>
  <div class="sect"><h3>Все ученики</h3></div>
  ${STUDENTS.map(([n, g, i, pr, at]) => `<div class="lrow" data-q="${n}" data-go="chat/damir">${av({ g, ini: i }, 46, 15)}<div class="f1"><b>${n}</b><div class="sm">${at}</div><div class="prog" style="margin-top:6px"><i style="width:${pr}%;background:${pr < 20 ? 'var(--warn)' : 'var(--mint)'}"></i></div></div><b style="font-size:13px;width:40px;text-align:right">${pr}%</b></div>`).join('')}`,
  after: () => { const q = document.getElementById('q'); q.oninput = () => { const v = q.value.toLowerCase(); document.querySelectorAll('[data-q]').forEach(e => e.style.display = e.dataset.q.toLowerCase().includes(v) ? '' : 'none'); }; },
});

R.cprofile = () => ({
  tab: 'cprofile', hdr: hdrBig('Профиль', `<button class="hbtn bg" data-act="theme">${themeIcon()}</button>`),
  body: `<div class="card press" data-go="creator/damir" style="display:flex;gap:14px;align-items:center">${av(CR.damir, 62, 20)}<div class="f1"><b style="font-size:18px">Дамир Каримов</b><div class="sm">@damir.trades</div><div class="xs" style="color:var(--p);font-weight:600;margin-top:3px">Посмотреть мою страницу →</div></div></div>
  <div class="card" style="margin-top:12px;background:var(--pl);display:flex;gap:12px;align-items:center"><div class="f1"><b style="color:var(--p2)">Ваша ссылка для Instagram</b><div class="sm" style="color:var(--pl-ink)">coursemarketplace.app/damir</div></div><div class="btn sm" style="width:auto;padding:0 14px" data-toast="Ссылка скопирована ✓">Копировать</div></div>
  <div class="menu" style="margin-top:16px">
    <div class="mi" data-toast="Выплаты: следующая 15 декабря · $8 420"><div class="ico m">${I('wallet', 18)}</div><span class="f1">Выплаты</span><span class="sm">$8 420</span></div>
    <div class="mi" data-tab="ccourses"><div class="ico">${I('dollar', 18)}</div><span class="f1">Цены и подписки</span><span class="chev">${I('right', 18)}</span></div>
    <div class="mi" data-tab="dash"><div class="ico o">${I('chart', 18)}</div><span class="f1">Статистика</span><span class="chev">${I('right', 18)}</span></div>
    <div class="mi" data-go="ai"><div class="ico o">${I('spark', 18)}</div><span class="f1">ИИ-помощник</span><span class="chev">${I('right', 18)}</span></div>
    <div class="mi" data-go="quote"><div class="ico m">${I('quote', 18)}</div><span class="f1">Отправить цитату ученикам</span><span class="chev">${I('right', 18)}</span></div>
    <div class="mi" data-toast="Новая история (прототип)"><div class="ico r">${I('image', 18)}</div><span class="f1">Добавить историю</span><span class="chev">${I('right', 18)}</span></div>
    <div class="mi" data-go="settings"><div class="ico g">${I('gear', 18)}</div><span class="f1">Настройки</span><span class="chev">${I('right', 18)}</span></div>
  </div>
  <div class="menu" style="margin-top:12px"><div class="mi" data-act="mode" data-m="student"><div class="ico">${I('swap', 18)}</div><span class="f1"><b>Режим ученика</b><div class="xs">Учись у других создателей</div></span><span class="chev">${I('right', 18)}</span></div></div>`,
});

R.editor = () => ({
  hdr: hdrBack('Новый курс', `<button class="hbtn" style="width:auto;color:var(--p);font-weight:700" data-act="publish">Готово</button>`, 'line'),
  body: `<div class="upload" style="margin-top:10px;height:140px" data-act="cover"><span style="font-size:30px">🖼️</span><span>Добавить обложку</span></div>
  <div style="height:12px"></div>
  <div class="field"><label>Название курса</label><input value="Психология трейдинга"></div>
  <div class="field"><label>Описание</label><textarea rows="3">Как перестать бояться убытков и торговать по плану.</textarea></div>
  <div class="field"><label>Раздел</label><input value="Трейдинг"></div>
  <div class="sect"><h3>Уроки</h3><a data-act="addlesson">+ Добавить</a></div>
  <div id="lessons" class="card w" style="padding:4px 14px">${[['play', 'Почему мы теряем деньги', '12:40'], ['play', 'Страх и жадность', '15:10'], ['file', 'Домашнее задание 1', ''], ['play', 'Торговый дневник', '09:55']].map(([i, t, d], k) => `<div class="lrow" style="cursor:default"><div class="ico ${i === 'file' ? 'o' : ''}" style="width:32px;height:32px;border-radius:9px">${I(i, 14)}</div><span class="f1" style="font-size:14.5px">${k + 1}. ${t}</span><span class="xs">${d}</span></div>`).join('')}</div>
  <div class="row" style="gap:8px;margin-top:10px"><div class="btn light sm f1" data-act="addlesson">${I('upload', 17)} Видео</div><div class="btn light sm f1" data-toast="Добавлен файл (прототип)">${I('file', 17)} Файл</div><div class="btn light sm f1" data-toast="Добавлено ДЗ (прототип)">${I('edit', 17)} ДЗ</div></div>
  <div class="sect"><h3>Цены</h3></div>
  <div class="grid2">${[['1 месяц', 15], ['3 месяца', 39], ['5 месяцев', 59], ['Навсегда', 99]].map(([l, v]) => `<div class="field" style="margin:0"><label>${l}</label><input value="$${v}" inputmode="numeric"></div>`).join('')}</div>
  <div class="menu" style="margin-top:12px"><div class="mi" data-act="tgl"><span class="f1">Входит в подписку на меня</span><div class="tgl on"></div></div><div class="mi" data-act="tgl"><span class="f1">Первый урок бесплатно</span><div class="tgl on"></div></div><div class="mi" data-act="tgl"><span class="f1">Сертификат после курса</span><div class="tgl on"></div></div></div>
  <div class="card" style="margin-top:12px;display:flex;gap:10px;align-items:center;background:var(--warnl)" data-go="ai"><span style="font-size:22px">✨</span><div class="f1 sm" style="color:var(--warn-ink)"><b style="color:var(--warn-ink)">ИИ напишет описание и сделает лендинг</b><br>Нажми, чтобы попробовать</div></div>
  <div class="btn" style="margin-top:18px" data-act="publish">Опубликовать курс</div>`,
});

R.golive = () => ({
  hdr: hdrBack('Новый эфир', '', 'line'),
  body: `<div class="g6" style="margin-top:10px;border-radius:18px;aspect-ratio:4/3;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#9AA0B2;gap:8px" id="prev"><div style="font-size:44px">🖥️</div><span>Предпросмотр экрана</span></div>
  <div class="seg" style="margin-top:12px" data-act="seg"><div data-act="src" data-v="cam">${''}Камера</div><div class="on" data-act="src" data-v="scr">Экран</div><div data-act="src" data-v="both">Экран + камера</div></div>
  <div style="height:12px"></div>
  <div class="field"><label>Название эфира</label><input value="Торгую вживую: сессия Нью-Йорка"></div>
  <div class="menu">
    <div class="mi" data-act="tgl"><span class="f1">Только для подписчиков</span><div class="tgl on"></div></div>
    <div class="mi" data-act="tgl"><span class="f1">Сохранить запись как урок</span><div class="tgl on"></div></div>
    <div class="mi" data-act="tgl"><span class="f1">Уведомить учеников (312)</span><div class="tgl on"></div></div>
    <div class="mi" data-act="tgl"><span class="f1">Чат эфира</span><div class="tgl on"></div></div>
  </div>
  <div class="btn red" style="margin-top:18px" data-go="live/host">${I('live', 20)} Начать эфир</div>
  <div class="btn light" style="margin-top:10px" data-toast="Эфир запланирован на 19:00 ✓">${I('calendar', 18)} Запланировать</div>`,
});

R.ai = () => ({
  hdr: `<div class="hdr line"><button class="hbtn" data-back>${I('back', 24, 2.4)}</button><div class="row f1" style="gap:6px;justify-content:center"><span style="color:var(--p)">${I('spark', 22)}</span><b style="font-size:17px">ИИ-помощник</b></div><div style="width:36px"></div></div>`,
  body: `<div class="chips" style="margin:6px -16px 14px">${['🌐 Лендинг курса', '✍️ Описание', '🖼️ Обложка', '📊 Таблица', '💬 Пост для Instagram'].map(c => `<div class="chip" data-act="aichip">${c}</div>`).join('')}</div>
  <div id="msgs"><div class="bubble in">Привет! Я помогу с курсом: сделаю лендинг, напишу описание, придумаю обложку или пост. Что сделать? ✨</div></div>`,
  footer: `<div class="composer"><input id="msg" placeholder="Опишите, что сделать…" autocomplete="off"><div class="send" data-act="aisend">${I('send', 18)}</div></div>`,
  after: () => { document.getElementById('msg').onkeydown = e => { if (e.key === 'Enter') act.aisend(); }; },
});

R.quote = () => ({
  hdr: hdrBack('Цитата дня', '', 'line'),
  body: `<div class="card" style="margin-top:10px;background:linear-gradient(160deg,#14B892,#0E7C6B);color:#fff;padding:22px;text-align:center"><div style="font-size:34px">💪</div><div id="qprev" style="font-size:19px;font-weight:700;line-height:1.4;margin-top:10px">«Дисциплина важнее мотивации. Один урок в день — и через месяц ты другой трейдер»</div><div style="font-size:13px;opacity:.8;margin-top:10px">— Дамир К.</div></div>
  <div class="field" style="margin-top:14px"><label>Текст цитаты</label><textarea id="qtxt" rows="3">Дисциплина важнее мотивации. Один урок в день — и через месяц ты другой трейдер</textarea></div>
  <div class="sect" style="margin-top:8px"><h3 style="font-size:16px">Кому отправить</h3></div>
  <div class="chips">${['Всем ученикам · 312', 'Трейдинг с нуля', 'Риск-менеджмент', 'Отстающим · 27'].map((c, k) => `<div class="chip ${k ? '' : 'on'}" data-act="chipon">${c}</div>`).join('')}</div>
  <div class="sect" style="margin-top:16px"><h3 style="font-size:16px">Когда</h3></div>
  <div class="seg" data-act="seg"><div class="on">Сейчас</div><div>Утром в 8:30</div><div>Каждый день</div></div>
  <div class="btn mint" style="margin-top:20px" data-act="sendquote">${I('send', 18)} Отправить уведомление</div>`,
  after: () => { const t = document.getElementById('qtxt'); t.oninput = () => document.getElementById('qprev').textContent = '«' + t.value + '»'; },
});

R.review = () => ({
  hdr: hdrBack('Проверка домашки', '', 'line'),
  body: `<div class="row" style="margin-top:10px">${av({ g: 'g1', ini: 'АМ' }, 46, 15)}<div class="f1"><b>Алия М.</b><div class="sm">Трейдинг с нуля · сдано 2 ч назад</div></div><button class="hbtn bg" data-go="chat/damir">${I('chat', 20)}</button></div>
  <div class="card" style="margin-top:14px"><b>Найди 3 уровня на графике</b><div class="sm" style="margin-top:4px">Отметь уровни поддержки на графике BTC за неделю и пришли скриншот.</div></div>
  <div class="sect"><h3>Работа ученика</h3></div>
  <div style="border-radius:16px;overflow:hidden;height:200px;background:#0B0E15;position:relative">${candles(360, 200, 30, 5)}<div style="position:absolute;left:0;right:0;top:46%;border-top:2px solid #3EE0B8"></div><div style="position:absolute;left:0;right:0;top:70%;border-top:2px solid #3EE0B8"></div><div style="position:absolute;left:0;right:0;top:25%;border-top:2px solid #3EE0B8"></div></div>
  <div class="bubble in" style="margin-top:10px;max-width:none">Нашла 3 уровня: 64 200, 62 800 и 61 500. Второй самый сильный — 3 отскока.</div>
  <div class="sect"><h3>Оценка</h3></div>
  <div class="row" style="gap:8px" id="grades">${[1, 2, 3, 4, 5].map(n => `<div class="f1 press" data-act="grade" data-g="${n}" style="height:52px;border-radius:14px;background:var(--bg);display:flex;align-items:center;justify-content:center;font-size:19px;font-weight:800">${n}</div>`).join('')}</div>
  <div class="field" style="margin-top:12px"><label>Комментарий</label><textarea rows="3" placeholder="Что получилось, что улучшить…"></textarea></div>
  <div class="btn mint" style="margin-top:6px" data-act="sendgrade">Отправить оценку</div>`,
});

/* ================= ACTIONS ================= */
const act = {
  role(el) { go('login/' + el.dataset.role); },
  guest() { S.ob = true; S.mode = 'student'; save(); navStack = []; go('home', true); toast('Гостевой режим: смотри всё без регистрации'); },
  int(el) { el.classList.toggle('on'); const n = document.querySelectorAll('.int.on').length; document.getElementById('intbtn').textContent = n ? `Продолжить · ${n}` : 'Пропустить и начать'; },
  ifinish(el) { const n = document.querySelectorAll('.int.on').length; navStack = []; go('home', true); toast(n && !el.hasAttribute('data-skip') ? 'Подобрали курсы под твои интересы ✨' : 'С возвращением, Алия! 👋'); },
  notifon() { S.askedNotif = true; document.getElementById('nprompt').remove(); toast('Напоминания включены 🔔'); },
  notifoff() { S.askedNotif = true; document.getElementById('nprompt').remove(); },
  hwtab(el) { el.parentElement.querySelectorAll(':scope > div').forEach(x => x.classList.toggle('on', x === el)); document.querySelectorAll('.hwlist').forEach((l, i) => l.style.display = i === +el.dataset.v ? '' : 'none'); },
  ckkind(el) { S.ck.kind = el.dataset.k; ckUpdate(); },
  ckper(el) { S.ck.per = +el.dataset.i; ckUpdate(); },
  speed(el) { S.speed = (S.speed + 1) % 4; el.textContent = ['1x', '1.25x', '1.5x', '2x'][S.speed]; },
  theme(el) { setTheme(isDark() ? 'light' : 'dark'); el.innerHTML = themeIcon(); toast(isDark() ? 'Тёмная тема 🌙' : 'Светлая тема ☀️'); },
  settheme(el) { setTheme(el.dataset.t); el.parentElement.querySelectorAll(':scope > div').forEach(x => x.classList.toggle('on', x === el)); },
  login(el) { S.ob = true; S.mode = el.dataset.role === 'creator' ? 'creator' : 'student'; save(); navStack = []; if (S.mode === 'student') { go('interests', true); return; } go(rootTab(), true); toast(S.mode === 'creator' ? 'Добро пожаловать в кабинет создателя!' : 'С возвращением, Алия! 👋'); },
  logout() { S.ob = false; save(); navStack = []; go('welcome', true); },
  mode(el) { S.mode = el.dataset.m; save(); navStack = []; go(rootTab(), true); toast(S.mode === 'creator' ? 'Режим создателя' : 'Режим ученика'); },
  cat(el) { S.cat = el.dataset.cat; if (parse().name === 'search') render(); else tabGo('search'); },
  plan(el) { S.plan = el.dataset.p; document.querySelectorAll('.plan').forEach(p => p.classList.toggle('on', p === el)); document.getElementById('paytxt').textContent = 'Оплатить $' + el.dataset.price; },
  pay(el) {
    const price = S.ck?.price;
    sheet(`<div style="text-align:center"><div class="row" style="justify-content:center;gap:8px">${logo(28)}<b style="font-size:20px">Оплата</b></div><div class="sm" style="margin-top:4px">Course Marketplace · тестовый режим</div><div style="font-size:34px;font-weight:800;margin:14px 0 4px">$${price}</div><div class="card" style="text-align:left;display:flex;gap:12px;align-items:center;margin:14px 0"><div class="ico">${I('card', 20)}</div><div class="f1"><b>Visa •••• 4242</b><div class="xs">Тестовая карта</div></div></div><div class="btn dark" id="payok">Подтвердить оплату</div><div class="proto-note">Прототип: деньги не списываются</div></div>`);
    document.getElementById('payok').onclick = () => { const b = document.getElementById('payok'); b.innerHTML = 'Обработка…'; setTimeout(() => { closeSheet(); S.owned.add(el.dataset.c); go('success/' + el.dataset.c, true); }, 900); };
  },
  send() { const i = document.getElementById('msg'); const v = i.value.trim(); if (!v) return; const m = document.getElementById('msgs'); m.insertAdjacentHTML('beforeend', `<div class="bubble out fade">${esc(v)}<span class="tm">сейчас</span></div>`); i.value = ''; scrollEnd(); later(() => { m.insertAdjacentHTML('beforeend', `<div class="bubble in fade">Спасибо за вопрос! ${CR[parse().arg]?.fresh ? 'Скоро отвечу подробнее 🙌' : 'Отвечу подробнее на эфире сегодня 🙌'}<span class="tm">сейчас</span></div>`); scrollEnd(); }, 1400); },
  lsend() { const i = document.getElementById('lmsg'); const v = i.value.trim(); if (!v) return; live._add('aliya_m (вы)', '#3FE0B8', esc(v)); i.value = ''; },
  heart(auto) { const h = document.getElementById('hearts'); if (!h) return; const d = document.createElement('div'); d.textContent = ['❤️', '🔥', '👏', '💜'][Math.floor(Math.random() * 4)]; d.style.cssText = `position:absolute;bottom:0;left:${Math.random() * 20}px;font-size:${auto === true ? 20 : 28}px;transition:transform 2.2s ease-out,opacity 2.2s;`; h.append(d); requestAnimationFrame(() => { d.style.transform = `translate(${(Math.random() - .5) * 40}px,-280px)`; d.style.opacity = 0; }); setTimeout(() => d.remove(), 2300); },
  play() { S.playing = !S.playing; document.getElementById('pbtn').innerHTML = I(S.playing ? 'pause' : 'play', 28); clearTimers(); if (S.playing) { let w = 38, s = 372; every(() => { w = Math.min(100, w + .6); s++; const b = document.getElementById('vbar'); if (!b) return; b.style.width = w + '%'; document.getElementById('vtime').textContent = String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0'); }, 500); } },
  markdone(el) { el.classList.add('mint'); el.classList.remove('light'); el.style.color = '#fff'; el.innerHTML = I('check', 17, 2.6) + ' Готово! +10 очков'; toast('Урок пройден! +10 очков ⭐'); },
  attach() { S.attached = true; document.getElementById('upl').outerHTML = `<div class="card w fade" style="display:flex;gap:12px;align-items:center"><div class="g6" style="width:56px;height:56px;border-radius:12px;display:flex;align-items:center;justify-content:center;font-size:22px">📈</div><div class="f1"><b>screenshot_btc.jpg</b><div class="xs">1.8 МБ · прикреплено</div></div><span style="color:var(--mint)">${I('check', 22, 2.6)}</span></div>`; },
  submithw() { if (!S.attached) { toast('Сначала прикрепи фото или файл'); return; } toast('Задание отправлено учителю! +20 очков'); later(back, 900); },
  locked() { toast('🔒 Урок откроется после покупки'); },
  remind(el) { toast('Напомним за 15 минут до начала 🔔'); },
  badge(el) { const b = BADGES[+el.dataset.b]; sheet(`<div style="text-align:center;padding:6px 0 4px"><div style="width:96px;height:96px;border-radius:50%;background:${b[2]};margin:0 auto;display:flex;align-items:center;justify-content:center;font-size:48px;${b[3] ? 'filter:grayscale(1);opacity:.5' : ''}">${b[0]}</div><div style="font-size:22px;font-weight:800;margin-top:14px">${b[1]}</div><div class="mute" style="margin-top:6px">${b[4]}</div><div class="pill ${b[3] ? 'g' : 'm'}" style="margin-top:14px">${b[3] ? '🔒 Ещё не получен' : '✓ Получен'}</div><div class="btn ${b[3] ? 'light' : ''}" style="margin-top:20px" onclick="closeSheet()">${b[3] ? 'Понятно' : 'Отлично!'}</div></div>`); },
  shareprofile() { sheet(`<b style="font-size:18px">Поделиться</b><div class="row" style="justify-content:space-around;margin:18px 0 10px">${[['📸', 'Instagram'], ['✈️', 'Telegram'], ['💬', 'WhatsApp'], ['🔗', 'Ссылка']].map(([e, t]) => `<div class="col press" style="align-items:center;gap:6px" onclick="closeSheet();toast('${t}: готово (прототип)')"><div style="width:58px;height:58px;border-radius:18px;background:var(--bg);display:flex;align-items:center;justify-content:center;font-size:26px">${e}</div><span class="xs" style="color:var(--ink)">${t}</span></div>`).join('')}</div>`); },
  tgl(el) { el.querySelector('.tgl').classList.toggle('on'); },
  seg(el, ev) { const d = ev.target.closest('.seg > div'); if (!d) return; el.querySelectorAll(':scope > div').forEach(x => x.classList.toggle('on', x === d)); },
  crtab(el, ev) { const d = ev.target.closest('[data-v]'); if (!d) return; S.crTab = d.dataset.v; el.querySelectorAll('[data-v]').forEach(x => x.classList.toggle('on', x === d)); const id = parse().arg || 'damir'; document.getElementById('crbody').innerHTML = crTabBody(id, Object.keys(CO).filter(k => CO[k].cr === id)); },
  crtabgo(el) { S.crTab = 'reviews'; go('creator/' + el.dataset.id); },
  chipon(el) { el.parentElement.querySelectorAll('.chip').forEach(c => c.classList.toggle('on', c === el)); },
  fav(el) { el.style.color = el.style.color ? '' : '#F43F5E'; toast(el.style.color ? 'Добавлено в избранное ❤️' : 'Убрано из избранного'); },
  like(el) { el.style.color = '#F43F5E'; toast('❤️'); },
  snext(el, d) { d = d ?? +el.dataset.d; const n = S.story + d; clearTimers(); if (n < 0) return; if (n >= STORIES.length) { back(); return; } go('story/' + n, true); },
  publish() { toast('Курс опубликован! 🎉 Ссылка скопирована'); later(back, 900); },
  addlesson() { const l = document.getElementById('lessons'); const n = l.children.length + 1; l.insertAdjacentHTML('beforeend', `<div class="lrow fade" style="cursor:default"><div class="ico m" style="width:32px;height:32px;border-radius:9px">${I('upload', 14)}</div><span class="f1" style="font-size:14.5px">${n}. Новый урок</span><span class="xs">загрузка…</span></div>`); toast('Видео загружается (прототип)'); },
  cover(el) { el.outerHTML = `<div class="g6 fade" style="margin-top:10px;height:140px;border-radius:16px;display:flex;align-items:flex-end;padding:14px;color:#fff;font-weight:800;font-size:20px;position:relative">Психология трейдинга<span style="position:absolute;right:16px;top:12px;font-size:40px">🧠</span></div>`; },
  src(el) { el.parentElement.querySelectorAll(':scope > div').forEach(x => x.classList.toggle('on', x === el)); const v = el.dataset.v; document.getElementById('prev').innerHTML = v === 'cam' ? '<div style="font-size:44px">🤳</div><span>Камера</span>' : v === 'scr' ? '<div style="font-size:44px">🖥️</div><span>Предпросмотр экрана</span>' : '<div style="font-size:44px">🖥️🤳</div><span>Экран + камера в углу</span>'; },
  aichip(el) { document.getElementById('msg').value = el.textContent.replace(/^\S+\s/, 'Сделай: '); act.aisend(); },
  aisend() {
    const i = document.getElementById('msg'); const v = i.value.trim() || 'Сделай лендинг для моего курса'; const m = document.getElementById('msgs');
    m.insertAdjacentHTML('beforeend', `<div class="bubble out fade">${esc(v)}</div><div class="bubble in fade" id="typing">печатает…</div>`); i.value = ''; scrollEnd();
    later(() => { document.getElementById('typing')?.remove(); m.insertAdjacentHTML('beforeend', `<div class="bubble in fade" style="max-width:92%;padding:8px">Готово! Вот черновик ✨<div style="border-radius:14px;overflow:hidden;border:1px solid var(--line);margin-top:8px;background:#fff;color:var(--ink)"><div class="g6" style="padding:16px;color:#fff"><div style="font-size:10px;color:#3EE0B8;font-weight:800;letter-spacing:.6px">КУРС ДАМИРА КАРИМОВА</div><div style="font-weight:800;font-size:18px;line-height:1.15;margin-top:4px">Трейдинг с нуля до профи за 60 дней</div><div style="background:#3EE0B8;color:#0F1222;display:inline-block;font-size:12px;font-weight:800;padding:6px 12px;border-radius:8px;margin-top:10px">Начать от $19</div></div><div style="padding:10px;display:flex;gap:6px">${['24 урока', 'Эфиры', 'Чат'].map(t => `<span style="flex:1;background:var(--bg);border-radius:8px;font-size:11.5px;text-align:center;padding:6px 0;font-weight:700">${t}</span>`).join('')}</div><div style="padding:0 10px 10px;font-size:11.5px;color:var(--mute)">★★★★★ «Лучший курс, что я проходил» — Тимур</div></div><div class="row" style="gap:6px;margin-top:8px"><div class="btn ghost sm f1" onclick="toast('Открыт редактор (прототип)')">Изменить</div><div class="btn sm f1" onclick="toast('Лендинг опубликован! 🎉')">Опубликовать</div></div></div>`); scrollEnd(); }, 1500);
  },
  sendquote() { toast('Цитата отправлена 312 ученикам 💪'); later(back, 900); },
  grade(el) { S.grade = +el.dataset.g; document.querySelectorAll('#grades > div').forEach(d => { const on = +d.dataset.g <= S.grade; d.style.background = on ? 'var(--mint)' : 'var(--bg)'; d.style.color = on ? '#fff' : ''; }); },
  sendgrade() { if (!S.grade) { toast('Поставь оценку от 1 до 5'); return; } toast(`Оценка ${S.grade}/5 отправлена Алие ✓`); S.grade = 0; later(back, 900); },
};
const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const scrollEnd = () => { const s = document.querySelector('.scr'); if (s) s.scrollTo({ top: 1e5, behavior: 'smooth' }); };

/* ================= ROUTER ================= */
let navStack = [], goingBack = false;
const parse = () => { const h = location.hash.replace(/^#\/?/, ''); const [name, ...rest] = h.split('/'); return { name: name || '', arg: decodeURIComponent(rest.join('/')) }; };
function go(path, replace) { if (replace) { location.replace('#/' + path); if (navStack.length) navStack[navStack.length - 1] = '#/' + path; } else location.hash = '#/' + path; }
function tabGo(t) { navStack = []; go(t, true); }
function back() { if (navStack.length > 1) { goingBack = true; history.back(); } else { navStack = []; go(rootTab(), true); } }

function render() {
  clearTimers(); closeSheet();
  let { name, arg } = parse();
  if (!S.ob && name !== 'welcome' && name !== 'login') { go('welcome', true); return; }
  if (!R[name]) { go(S.ob ? rootTab() : 'welcome', true); return; }
  const v = R[name](arg);
  const anim = goingBack ? 'enter-back' : (v.tab ? 'fade' : 'enter');
  app.innerHTML = v.raw ? v.raw : `${v.hdr || ''}<div class="scr ${v.pad === false ? '' : 'pad'} ${anim}">${v.body}</div>${v.footer || ''}${v.tab ? tabbar(v.tab) : ''}`;
  const scr = app.querySelector('.scr'); if (scr) scr.scrollTop = 0;
  if (v.tab || name === 'welcome' || name === 'interests') stagger();
  goingBack = false;
  v.after && v.after();
}
window.addEventListener('hashchange', () => {
  const h = location.hash;
  if (navStack.length > 1 && navStack[navStack.length - 2] === h) { navStack.pop(); goingBack = true; }
  else if (navStack[navStack.length - 1] !== h) navStack.push(h);
  render();
});

document.addEventListener('click', e => {
  const t = e.target;
  const b = t.closest('[data-back]'); if (b) { back(); return; }
  const tab = t.closest('[data-tab]'); if (tab) { if (tab.classList.contains('on')) { app.querySelector('.scr')?.scrollTo({ top: 0, behavior: 'smooth' }); return; } tabGo(tab.dataset.tab); return; }
  const a = t.closest('[data-act]'); if (a && act[a.dataset.act]) { act[a.dataset.act](a, e); const ts = t.closest('[data-toast]'); if (ts && a.contains(ts) && ts !== a) toast(ts.dataset.toast); return; }
  const ts = t.closest('[data-toast]'); if (ts) { toast(ts.dataset.toast); return; }
  const g = t.closest('[data-go]'); if (g) { go(g.dataset.go, g.hasAttribute('data-replace')); }
});

/* entry animation: items rise one after another */
let introDelay = 0;
function stagger() {
  const box = app.querySelector('.welcome') || app.querySelector('.scr.pad') || app.querySelector('.scr > div:last-child') || app.querySelector('.scr');
  if (!box) return;
  [...box.children].slice(0, 10).forEach((c, i) => { c.classList.add('rise'); c.style.animationDelay = (introDelay + i * 45) + 'ms'; });
  const items = [...box.children].slice(0, 10); setTimeout(() => items.forEach(c => { c.classList.remove('rise'); c.style.animationDelay = ''; }), introDelay + 1100);
}

/* swipe from the left edge = back (installed app only: Safari has its own) */
(() => {
  if (!(navigator.standalone || matchMedia('(display-mode: standalone)').matches)) return;
  let sx = 0, sy = 0, dx = 0, on = false, lock = false;
  app.addEventListener('touchstart', e => { const t = e.touches[0]; if (t.clientX - app.getBoundingClientRect().left > 24 || !app.querySelector('[data-back]') || document.querySelector('.sheet')) return; on = true; lock = false; sx = t.clientX; sy = t.clientY; dx = 0; }, { passive: true });
  app.addEventListener('touchmove', e => { if (!on) return; const t = e.touches[0]; dx = Math.max(0, t.clientX - sx); if (!lock && Math.abs(t.clientY - sy) > dx) { on = false; return; } lock = true; app.style.transition = 'none'; app.style.transform = `translateX(${dx}px)`; }, { passive: true });
  app.addEventListener('touchend', () => { if (!on) return; on = false; app.style.transition = 'transform .2s ease-out'; if (dx > 90) { app.style.transform = 'translateX(100%)'; setTimeout(() => { app.style.transition = 'none'; app.style.transform = ''; back(); }, 190); } else app.style.transform = ''; });
})();

/* start */
if (!location.hash) location.replace('#/' + (S.ob ? rootTab() : 'welcome'));
navStack = [location.hash];
const splash = document.getElementById('splash');
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
if (splash) introDelay = calm ? 0 : 950;
render();
introDelay = 0;
if (splash) setTimeout(() => { splash.classList.add('out'); setTimeout(() => splash.remove(), 450); }, calm ? 150 : 1000);
window.toast = toast; window.closeSheet = closeSheet;

import {
  Chart as ChartJS,
  CategoryScale, LinearScale, BarElement,
  Title, Tooltip, Legend,
} from 'chart.js'
import { Bar } from 'react-chartjs-2'
import RatingBar from '../components/RatingBar'

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend)

// ──────────── DATA ────────────
const framework = [
  {
    num: '1',
    title: 'Что это даёт продукту',
    en: 'Value',
    items: [
      'Retention: борьба с летним оттоком — цель удержать до 40% базы',
      'LTV: короткие дорогие продукты (10–15к) повышают средний чек',
      'Списание обязательств: 10 уроков = 1 интенсив — снижение финансовых рисков',
      'Маркетинговый магнит: ИИ и тренды → привлечение новых сегментов аудитории',
    ],
  },
  {
    num: '2',
    title: 'Где уже работает',
    en: 'Status',
    items: [
      'Тестировщик Поток 1: 160 продаж, 3.53М руб., LSAT 4.86',
      'Монтажёр Поток 3: 105 участников, 1.60М обязательств, LSAT 4.75',
      'Ключ к технологиям: 3 потока, 840 участников, 11.9М руб., LSAT ~4.67',
      'Инфраструктура: вебинары на Lab, сбор обратной связи настроен',
    ],
  },
  {
    num: '3',
    title: 'Где слабо',
    en: 'Gap Analysis',
    items: [
      'Ручной труд: выдача сертификатов требует ручного контроля',
      'Прогрев: короткий цикл продаж, начинать надо за 3–4 недели',
      'Нет внешнего маркетинга и рекламы для действующих учеников',
      'Узкое горлышко продаж: только через переписку/звонок, нет автоматизации',
    ],
  },
  {
    num: '4',
    title: 'Что надо менять',
    en: 'Strategy',
    items: [
      'Запуск Летнего Буткемпа (3 трека + ИИ-модуль) — один продукт, разные интересы',
      'Фиксация единой цены: каждый доп. продукт = 10 000 ₽ или списание 10 уроков с баланса',
    ],
  },
  {
    num: '5',
    title: 'Что стандартизировать',
    en: 'Standardization',
    items: [
      'Методпакет: ТЗ для препода, презентация, квизы, практическое задание',
      'Чек-лист запуска: 4 недели (Методология → Маркетинг → Продажи → Старт)',
    ],
  },
  {
    num: '6',
    title: 'Что автоматизировать',
    en: 'Automation',
    items: [
      'Сертификаты: генерация и выдача через ЛК Lab',
      'Чаты: перенос из МАКС/ТГ на сайт Lab',
      'Напоминания об уроках через бота сервиса',
    ],
  },
  {
    num: '7',
    title: 'Что можно масштабировать',
    en: 'Scalability',
    items: [
      'Автоматическая оплата через онлайн-кассу для выхода на внешний рынок',
      'Продажа асинхронных курсов и форматов буткемпа без участия менеджера',
    ],
  },
]

const formats = [
  {
    name: 'Профессия Тестировщик (QA)',
    task: 'Входная профессия IT, высокий спрос',
    status: 'Активный · Поток 1',
    price: '10 000 ₽ / 10 уроков',
    lsat: 4.86,
    participants: 160,
    revenue: '3 533 537 ₽',
    tags: ['🎓 Профессия', '10 уроков', 'Синхронный'],
  },
  {
    name: 'Профессия Видеомонтажёр',
    task: 'Трендовая профессия, низкий порог входа',
    status: 'Активный · 3 потока',
    price: '10 000 ₽ / 10 уроков',
    lsat: 4.75,
    participants: 509,
    revenue: '7 832 097 ₽',
    tags: ['🎥 Монтаж', '10 уроков', 'Синхронный'],
  },
  {
    name: 'Ключ к технологиям',
    task: 'Вводный курс-погружение в IT для детей от 10 лет. 3 потока завершено.',
    status: '✅ Архив · 3 потока',
    price: '10 000 ₽ / 10 уроков',
    lsat: 4.67,
    participants: 840,
    revenue: '11 901 685 ₽',
    tags: ['🔑 Введение', '10 уроков', 'Синхронный'],
  },
  {
    name: 'Летний Буткемп 2026',
    task: 'Retention летом + привлечение, охват 3 треков',
    status: '🟡 На согласовании',
    price: '10 000 ₽',
    lsat: null,
    participants: null,
    revenue: null,
    tags: ['☀️ Буткемп', '10 ур × 3 трека', 'Гибридный'],
  },
]


const cases = [
  { type: 'strong', label: '✅ Сильный', title: 'Тестировщик Поток 1', desc: 'LSAT 4.86, 160 продаж, 3.5М выручки. Преподаватель Дин — «шикарные уроки». Кандидат на повтор.' },
  { type: 'strong', label: '✅ Сильный', title: 'Монтажёр — атмосфера', desc: 'Ученики бегут практиковаться («побежала эдиты делать»). Высокая практическая ценность.' },
  { type: 'problem', label: '⚠️ Проблемный', title: '5 мая — оценки «1»', desc: 'Резкий провал LSAT до 3.8. Жалобы на сложность. Нет автоматической реакции на негатив.' },
  { type: 'problem', label: '⚠️ Проблемный', title: 'Оффтоп в чате (Тестировщик)', desc: 'Преподаватель отвлекается на флуд. Нет модератора, нет правил чата интенсива.' },
  { type: 'manual', label: '🔧 Ручной', title: 'Выдача сертификатов', desc: 'Полностью ручной процесс. Требует контроля и времени. Кандидат на автоматизацию №1.' },
  { type: 'manual', label: '🔧 Ручной', title: 'Продажи через переписку', desc: 'Каждая продажа = звонок или переписка менеджера. Узкое горлышко при масштабировании.' },
  { type: 'scale', label: '🚀 Масштаб', title: 'Летний Буткемп', desc: '3 трека + ИИ-модуль. Один продукт для разных интересов. Потенциал 500+ участников.' },
  { type: 'scale', label: '🚀 Масштаб', title: 'Асинхронные форматы', desc: 'Ключ к технологиям → потенциально продаётся без живого преподавателя через онлайн-кассу.' },
]

const proposals = [
  { emoji: '🚀', title: 'Запустить Летний Буткемп', text: 'Утвердить бюджет 135к, запустить методпакет по 3 трекам (Гейм-мейкер, Web, Desktop). Цель — 100+ участников.' },
  { emoji: '📋', title: 'Стандартизировать «коробку» интенсива', text: 'Единый стандарт: ТЗ для препода → презентация → набор квизов → практическое задание → сертификат. Один раз сделать, тиражировать.' },
  { emoji: '🤖', title: 'Автосертификаты через Lab', text: 'После завершения интенсива → авто-генерация PDF сертификата в ЛК. Убрать ручной контроль полностью.' },
  { emoji: '📣', title: 'Прогрев за 3–4 недели', text: 'Зафиксировать как стандарт: за 4 недели до старта — маркетинговая подготовка, анонсы, ранняя запись.' },
  { emoji: '🛒', title: 'Автоматические продажи', text: 'Онлайн-касса для внешнего рынка. Лендинг с кнопкой оплаты, без участия менеджера. Выход за пределы текущей базы.' },
]

const bootcampTracks = [
  { track: '🎮 Гейм-мейкер', desc: 'Создание игр с нуля', ai: 'ИИ-генерация игровых механик и ассетов' },
  { track: '🌐 Разработка сайтов', desc: 'Веб-разработка (HTML/CSS/JS)', ai: 'ИИ-помощник в написании кода' },
  { track: '🖥 Приложения на ПК', desc: 'Desktop-разработка', ai: 'ИИ-автодополнение и рефакторинг' },
]

export default function Content() {
  return (
    <main>
      {/* HERO */}
      <section className="hero">
        <div className="container">
          <span className="hero-tag">Управленческий пакет · Допконтент</span>
          <h1>Допконтент &amp; Интенсивы</h1>
          <p>Карта форматов, метрики по запускам, проблемные зоны, банк кейсов и предложения по развитию слоя дополнительного образования.</p>
        </div>
      </section>

      {/* FORMAT MAP */}
      <section className="section" style={{ background: '#fff' }}>
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Карта форматов</span>
            <h2>Что реально есть и какую задачу решает</h2>
          </div>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Формат</th>
                  <th>Задача</th>
                  <th>Статус</th>
                  <th>Цена</th>
                  <th>Участники</th>
                  <th>Выручка / Обязательства</th>
                  <th>LSAT</th>
                </tr>
              </thead>
              <tbody>
                {formats.map(f => (
                  <tr key={f.name}>
                    <td>
                      <strong style={{ display: 'block', marginBottom: 6 }}>{f.name}</strong>
                      <div className="pill-row" style={{ marginTop: 0 }}>
                        {f.tags.map(t => <span key={t} className="badge badge-light">{t}</span>)}
                      </div>
                    </td>
                    <td style={{ fontSize: '0.85rem' }}>{f.task}</td>
                    <td><span className="badge badge-outline" style={{ whiteSpace: 'nowrap' }}>{f.status}</span></td>
                    <td className="td-num">{f.price}</td>
                    <td className="td-num">{f.participants ?? '—'}</td>
                    <td className="td-num">{f.revenue ?? '—'}</td>
                    <td>
                      {f.lsat
                        ? <RatingBar value={f.lsat} max={5} />
                        : <span style={{ color: 'var(--black-40)', fontSize: '0.82rem' }}>нет данных</span>
                      }
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 7-BLOCK FRAMEWORK */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Управленческий фрейм</span>
            <h2>7-блочный анализ</h2>
          </div>
          <div className="framework-grid">
            {framework.map(f => (
              <div key={f.num} className="framework-block">
                <div className="framework-block-header">
                  <div className="framework-num">{f.num}</div>
                  <div>
                    <h3>{f.title}</h3>
                    <span className="framework-block-sub">{f.en}</span>
                  </div>
                </div>
                <ul className="framework-list">
                  {f.items.map((item, i) => <li key={i}>{item}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>



      {/* SUMMER BOOTCAMP */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Флагманский проект · 2026</span>
            <h2>Летний Буткемп EasyCode</h2>
            <p>1 месяц · 10 уроков · 3 трека + сквозной ИИ-модуль · Цена 10 000 ₽</p>
          </div>

          <div className="two-col" style={{ marginBottom: 32 }}>
            <div className="framework-block">
              <h3 style={{ marginBottom: 16 }}>⚙️ Параметры курса</h3>
              <ul className="framework-list">
                <li>Длительность: 1 месяц</li>
                <li>Объём: 10 уроков</li>
                <li>Формат: вебинары (Пн, Ср, Пт)</li>
                <li>Расписание: 10:00 и 18:00 МСК (повтор)</li>
                <li>Куратор на потоке</li>
                <li>Интерактив: квизы на каждом уроке</li>
              </ul>
            </div>
            <div className="framework-block">
              <h3 style={{ marginBottom: 16 }}>💰 Экономика</h3>
              <ul className="framework-list">
                <li>Стоимость для клиента: <strong>10 000 ₽</strong></li>
                <li>Альтернатива: 10 уроков с баланса</li>
                <li>Метод. пакет × 3 трека: <strong>60 000 ₽</strong></li>
                <li>Проведение × 3 преподавателя: <strong>75 000 ₽</strong></li>
                <li>Итого бюджет на производство: <strong>135 000 ₽</strong></li>
              </ul>
            </div>
          </div>

          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Трек</th>
                  <th>Описание</th>
                  <th>ИИ-компонент (сквозной модуль)</th>
                </tr>
              </thead>
              <tbody>
                {bootcampTracks.map(t => (
                  <tr key={t.track}>
                    <td><strong>{t.track}</strong></td>
                    <td>{t.desc}</td>
                    <td style={{ fontSize: '0.85rem', color: 'var(--black-60)' }}>{t.ai}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* CASE BANK */}
      <section className="section" style={{ background: '#fff' }}>
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Банк кейсов</span>
            <h2>Сильные, проблемные, ручные, кандидаты на масштаб</h2>
          </div>
          <div className="case-grid">
            {cases.map(c => (
              <div key={c.title} className="case-card">
                <div className={`case-card-type ${c.type}`}>{c.label}</div>
                <h4>{c.title}</h4>
                <p>{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROPOSALS */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Предложения</span>
            <h2>Что усиливать, упрощать, масштабировать</h2>
          </div>
          <div className="proposal-list">
            {proposals.map(p => (
              <div key={p.title} className="proposal-item">
                <span className="proposal-icon">{p.emoji}</span>
                <div>
                  <h4>{p.title}</h4>
                  <p>{p.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}

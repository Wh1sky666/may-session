import {
  Chart as ChartJS,
  CategoryScale, LinearScale, BarElement,
  Title, Tooltip, Legend, RadialLinearScale,
  PointElement, LineElement, Filler,
} from 'chart.js'
import { Bar, Radar } from 'react-chartjs-2'
import RatingBar from '../components/RatingBar'

ChartJS.register(
  CategoryScale, LinearScale, BarElement,
  Title, Tooltip, Legend, RadialLinearScale,
  PointElement, LineElement, Filler,
)

// ──────────── DATA ────────────
const framework = [
  {
    num: '1',
    title: 'Что это даёт продукту',
    en: 'Value',
    items: [
      'Engagement: «второй дом» для ученика — остаётся ради общения и ивентов',
      'Вовлечение: вебинары, проекты и общение создают привычку возвращаться',
      'Социальное доказательство: витрина проектов на Lab = маркетинговый актив школы',
      'Контент: регулярные посты в ТГ и МАКС — новости, анонсы, опросы, мемы, образовательные материалы',
    ],
  },
  {
    num: '2',
    title: 'Где уже работает',
    en: 'Status',
    items: [
      'Платформа Lab: полноценная дополнительная платформа для ученика (DAU 55, MAU 339)',
      'Мотивация: не только EasyCoins — добавляем социальное признание и другие мотиваторы',
      'Ивенты: каждый сезон — проектные конкурсы (ИзиДжемы) для увеличения вовлечённости',
      'Minecraft-сервер: регулярные ивенты, стабильный костяк игроков',
    ],
  },
  {
    num: '3',
    title: 'Где слабо',
    en: 'Gap Analysis',
    items: [
      'Сообщество разделено: часть в ТГ, часть в МАКС — нет единой точки входа на EasyCode Lab',
      'Конверсия из чатов → Lab: stickiness 16.2% — 83.8% аудитории не возвращаются ежедневно',
      'Контент-план: работа «неделя в неделю», горизонт планирования отсутствует',
    ],
  },
  {
    num: '4',
    title: 'Что надо менять',
    en: 'Strategy',
    items: [
      'Объединить ТГ и МАКС чаты на платформе EasyCode Lab как единую точку входа',
      'Перевод Lab в «образовательный маркетплейс» — витрина интенсивов прямо в ЛК',
      'Сообщество = точка входа для новых продуктов (связка с ППО)',
    ],
  },
  {
    num: '5',
    title: 'Что стандартизировать',
    en: 'Standardization',
    items: [
      'Регулярные ивенты с предсказуемым расписанием — ученик знает, что и когда',
      'Контент-план на месяц: форматы постов, анонсы ивентов, образовательный контент',
    ],
  },
  {
    num: '6',
    title: 'Что автоматизировать',
    en: 'Automation',
    items: [
      'API-интеграция Lab с основной платформой: геймификация, курсы, данные',
      'Перенос чатов из МАКС/ТГ на платформу Lab — единое пространство',
    ],
  },
  {
    num: '7',
    title: 'Что можно масштабировать',
    en: 'Scalability',
    items: [
      'После объединения на Lab — единая аудитория для анонсов и продаж интенсивов',
      'Тиражирование формата ИзиДжемов на большие аудитории',
    ],
  },
]

const roleMap = [
  { role: 'Где начинается', desc: 'При зачислении на основной курс — триггер подключения к ТГ/МАКС и Lab' },
  { role: 'Как попадает', desc: 'Ссылки в LMS + куратор онбординга + первые EasyCoins за регистрацию' },
  { role: 'Зачем существует', desc: 'Снизить отток, создать среду, увеличить время жизни ученика' },
  { role: 'Что должно давать', desc: 'Ощущение принадлежности, признание, практические возможности' },
]

const gaps = [
  {
    title: '⚡ Главная проблема: сообщество разделено',
    desc: 'Часть аудитории сидит в Telegram, часть в МАКС — нет единой точки входа. Ученик не понимает, куда идти. Цель: перенести всё общение на EasyCode Lab.'
  },
  { title: 'Не встроено в путь клиента', desc: 'Большинство не знает, зачем идти в Lab помимо просмотра уроков' },
  { title: 'Ручная модерация', desc: 'Нет системы — всё держится на конкретных людях и их инициативе' },
  { title: 'Модерация чатов на вебинарах', desc: 'Оффтоп и флуд в чате отвлекают преподавателя, вопросы учеников теряются. Нет выделенного модератора и правил чата' },
  { title: 'Ошибки LiveDigital на вебинарах', desc: 'Технические сбои со стороны платформы LiveDigital при проведении вебинаров влияют на качество опыта учеников' },
]

const cases = [
  { type: 'strong', label: '✅ Сильный', title: 'Minecraft-сервер', desc: 'Самодостаточный развлекательный продукт для учеников. Строятся и укрепляются связи' },
  { type: 'strong', label: '✅ Сильный', title: 'XP и уровни на Lab', desc: 'Создают внутреннюю мотивацию, ученики сами стремятся к росту' },
  { type: 'strong', label: '✅ Сильный', title: 'Проектные конкурсы', desc: 'Поднимают вовлечённость учеников. Сильное ядро сообщества' },
  { type: 'problem', label: '⚠️ Проблемный', title: 'Чат без сценария', desc: 'Нет структуры: один чат = оффтоп, вопросы теряются, активность нерегулярная' },
  { type: 'problem', label: '⚠️ Проблемный', title: 'Конверсия ТГ → Lab', desc: 'Ученики есть в чатах, но Lab воспринимается как «необязательное»' },
  { type: 'manual', label: '🔧 Ручной', title: 'Контент-план', desc: 'Нет горизонта, план составляется еженедельно, зависит от человека' },
  { type: 'scale', label: '🚀 Масштаб', title: 'Витрина проектов', desc: 'Работает как маркетинг. При системном заполнении — сильный актив продаж' },
]

const radarData = {
  labels: ['Вовлечение', 'Конверсия', 'Автоматизация', 'Регулярность', 'Масштабируемость', 'Встроенность'],
  datasets: [
    {
      label: 'Текущий уровень',
      data: [4, 2, 5, 4, 2, 2],
      backgroundColor: 'rgba(10,10,10,0.08)',
      borderColor: '#0A0A0A',
      pointBackgroundColor: '#0A0A0A',
      borderWidth: 2,
    },
    {
      label: 'Целевой уровень',
      data: [5, 5, 5, 5, 5, 5],
      backgroundColor: 'rgba(176,176,176,0.1)',
      borderColor: '#B0B0B0',
      pointBackgroundColor: '#B0B0B0',
      borderWidth: 2,
      borderDash: [4, 4],
    },
  ],
}

const radarOptions = {
  responsive: true,
  plugins: {
    legend: { position: 'bottom', labels: { font: { family: 'Google Sans' }, boxWidth: 14 } },
    tooltip: {
      callbacks: {
        label: ctx => {
          const pct = [0, 20, 40, 60, 80, 100]
          return `${ctx.dataset.label}: ${pct[ctx.raw]}%`
        },
      },
    },
  },
  scales: {
    r: {
      min: 0, max: 5,
      ticks: {
        stepSize: 1,
        font: { family: 'Google Sans', size: 9 },
        callback: v => ['0%', '20%', '40%', '60%', '80%', '100%'][v] ?? v,
        color: '#999',
        backdropColor: 'transparent',
      },
      pointLabels: { font: { family: 'Google Sans', size: 12 } },
      grid: { color: '#E5E5E5' },
    },
  },
}

const metrics = [
  { label: 'DAU (сегодня)', value: '55', sub: 'Активных пользователей' },
  { label: 'WAU (неделя)', value: '166', sub: 'Уникальных за 7 дней' },
  { label: 'MAU (месяц)', value: '339', sub: 'Всего пользователей' },
  { label: 'Stickiness', value: '16.2%', sub: 'DAU / MAU — цель: 25%+' },
  { label: 'Новые за неделю', value: '59', sub: 'Новых регистраций' },
  { label: 'Проекты всего', value: '132', sub: '14 за неделю · 2 на модерации' },
]

const proposals = [
  { emoji: '🔀', title: 'Объединить ТГ и МАКС на EasyCode Lab', text: 'Главная задача: перенести всё общение на платформу Lab. Закрыть или перевести чаты из ТГ и МАКС — единая точка входа для ученика.' },
  { emoji: '🔗', title: 'Встроить Lab в онбординг курса (цель: встроенность 40%)', text: 'Первое задание = зарегистрироваться на Lab. Сделать обязательным этапом, а не опциональным.' },
  { emoji: '📅', title: 'Контент-план на месяц вперёд (цель: регулярность 80%)', text: 'Зафиксировать форматы ивентов и постов. Предсказуемое расписание — ученик знает, что и когда.' },
  { emoji: '🤖', title: 'Автоматизация: API Lab ↔ платформа (цель: 100%)', text: 'Автосинхронизация прогресса, автовыдача EasyCoins за завершение модулей, авто-сертификаты. Полное снятие ручного труда.' },
  { emoji: '🎯', title: 'Вовлечение через ивенты (цель: 80%)', text: 'ИзиДжемы, Minecraft-ивенты, квизы — предсказуемый календарь, каждый ученик знает ближайший ивент.' },
  { emoji: '🏪', title: 'Витрина доп. продуктов в ЛК (10 000 ₽ / 10 уроков)', text: 'Единая цена всех доп. продуктов: 10 000 ₽ или списание 10 уроков с баланса. Витрина интенсивов прямо в личном кабинете Lab — образовательный маркетплейс.' },
]

export default function Community() {
  return (
    <main>
      {/* HERO */}
      <section className="hero">
        <div className="container">
          <span className="hero-tag">Управленческий пакет · Сообщество</span>
          <h1>Сообщество EasyCode</h1>
          <p>Анализ роли сообщества в продукте: где работает, где слабо, что менять и как встроить в путь клиента.</p>
        </div>
      </section>

      {/* ROLE MAP TABLE */}
      <section className="section" style={{ background: '#fff' }}>
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Карта роли</span>
            <h2>Сообщество в пути клиента</h2>
            <p>Где сообщество начинается, как ученик попадает, зачем оно и что должно давать</p>
          </div>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Вопрос</th>
                  <th>Ответ</th>
                </tr>
              </thead>
              <tbody>
                {roleMap.map(r => (
                  <tr key={r.role}>
                    <td><strong>{r.role}</strong></td>
                    <td>{r.desc}</td>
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

      {/* METRICS DASHBOARD */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Аналитика с сайта сообщества</span>
            <h2>Метрики платформы EasyCode Lab</h2>
            <p>Данные активности за текущий период</p>
          </div>
          <div className="kpi-grid">
            {metrics.map(m => (
              <div key={m.label} className="kpi-card">
                <div className="kpi-label">{m.label}</div>
                <div className="kpi-value">{m.value}</div>
                <div className="kpi-sub">{m.sub}</div>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 24, background: '#fff', border: '1.5px solid #E5E5E5', borderRadius: 12, padding: '20px 24px' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 14 }}>
              <span style={{ fontSize: '1.4rem' }}>⚠️</span>
              <div>
                <h4 style={{ marginBottom: 6, fontSize: '1rem' }}>Stickiness 16.2% — ключевая метрика для роста</h4>
                <p style={{ fontSize: '0.88rem' }}>Только каждый 6-й зарегистрированный пользователь возвращается ежедневно. Цель: 25%+. Основная причина — сообщество разделено между ТГ, МАКС и Lab, нет единой точки притяжения.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* RADAR CHART */}
      <section className="section" style={{ background: '#fff' }}>
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Gap-анализ · Визуализация</span>
            <h2>Текущий vs Целевой уровень</h2>
            <p>Оценка по ключевым измерениям сообщества (1–5)</p>
          </div>
          <div className="two-col" style={{ alignItems: 'start' }}>
            <div className="chart-container">
              <Radar data={radarData} options={radarOptions} />
            </div>
            <div>
              <div className="section-header" style={{ marginBottom: 20 }}>
                <h3 style={{ marginBottom: 16 }}>Целевые значения</h3>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 20 }}>
                {[
                  { label: 'Автоматизация', target: '100%', current: '100%', color: '#0A0A0A' },
                  { label: 'Регулярность', target: '100%', current: '80%', color: '#555' },
                  { label: 'Вовлечение', target: '100%', current: '80%', color: '#555' },
                  { label: 'Встроенность', target: '100%', current: '40%', color: '#999' },
                  { label: 'Конверсия', target: '100%', current: '40%', color: '#555' },
                  { label: 'Масштабируемость', target: '100%', current: '40%', color: '#555' },
                ].map(row => (
                  <div key={row.label} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <div style={{ width: 120, fontSize: '0.82rem', fontWeight: 600, color: 'var(--black-60)', flexShrink: 0 }}>{row.label}</div>
                    <div style={{ flex: 1, background: '#F0F0F0', borderRadius: 6, height: 8, position: 'relative' }}>
                      <div style={{ width: row.current, background: '#CCC', borderRadius: 6, height: 8, position: 'absolute' }} />
                      <div style={{ width: row.target, background: row.color, borderRadius: 6, height: 8, opacity: 0.25 }} />
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--black-40)', width: 36, textAlign: 'right', flexShrink: 0 }}>{row.target}</div>
                  </div>
                ))}
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {gaps.map(g => (
                  <div key={g.title} className="framework-block"
                    style={{ padding: '16px 20px', ...(g.title.startsWith('⚡') ? { borderColor: '#0A0A0A', borderWidth: 2 } : {}) }}>
                    <h4 style={{ marginBottom: 4 }}>{g.title}</h4>
                    <p style={{ fontSize: '0.85rem' }}>{g.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CASE BANK */}
      <section className="section">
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
      <section className="section" style={{ background: '#fff' }}>
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Предложения</span>
            <h2>Что усиливать, что менять, как связать с продуктом</h2>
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

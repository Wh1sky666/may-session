import { useState } from 'react'
import {
  Chart as ChartJS, CategoryScale, LinearScale,
  BarElement, Title, Tooltip, Legend, PointElement, LineElement,
} from 'chart.js'
import { Bar, Line } from 'react-chartjs-2'

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, PointElement, LineElement)

// ──── DATA ────
const intensives = [
  {
    id: 'qa',
    label: '🎓 Тестировщик (QA)',
    flows: [
      {
        name: 'Поток 1',
        dates: 'Май 2026',
        teacher: 'Дин',
        participants: 160,
        revenue: 3533537,
        avgCheck: 22084,
        reviews: 85,
        lsatScale: 5,
        lsatOverall: 4.86,
        lsatTopic: 4.85,
        status: 'active',
        days: [
          { date: '7 мая', reviews: 31, lsatW: 4.81, lsatT: 4.87, detail: '25 пятёрок, 6 четвёрок / 29 пятёрок, 2 тройки' },
          { date: '10–11 мая', reviews: 27, lsatW: 5.0, lsatT: 4.93, detail: '27 пятёрок / 26 пятёрок, 1 тройка' },
          { date: '14 мая', reviews: 27, lsatW: 4.78, lsatT: 4.74, detail: '23 пятёрки, 2 четвёрки, 2 тройки / 22 пятёрки, 3 четвёрки, 2 тройки' },
        ],
        distribution: { w: [75, 8, 2, 0, 0], t: [77, 3, 5, 0, 0] },
        strong: ['Харизма препода Дин — «шикарные уроки»', 'Высокая понятность: большинство ответили «Всё ясно и легко 👍»'],
        growth: ['Модерация чата: оффтоп и флуд отвлекают препода', 'Нужен Q&A-блок — часть учеников не всё успевает'],
        quotes: [],
      },
    ],
    summary: { totalParticipants: 160, totalRevenue: 3533537, avgLsat: 4.86 },
  },
  {
    id: 'editor',
    label: '🎬 Видеомонтажёр',
    flows: [
      {
        name: 'Поток 1',
        dates: '17 марта — 18 апреля',
        teacher: 'Всеволод Яхимович',
        participants: 201,
        revenue: 3382478,
        avgCheck: null,
        reviews: null,
        lsatScale: 10,
        lsatOverall: 8.9,
        lsatTopic: null,
        status: 'completed',
        days: [
          { date: '17 марта', lsatW: 8.0 },
          { date: '21 марта', lsatW: 8.6 },
          { date: '24 марта', lsatW: 8.9 },
          { date: '28 марта', lsatW: 9.3 },
          { date: '31 марта', lsatW: 9.6 },
          { date: '4 апреля', lsatW: 8.8 },
          { date: '7 апреля', lsatW: 9.2 },
          { date: '11 апреля', lsatW: 9.4 },
          { date: '14 апреля', lsatW: 9.4 },
          { date: '18 апреля', lsatW: 9.3 },
        ],
        strong: ['Харизматичный преподаватель — дети в восторге от Севы', 'Практика с первого урока', 'Атмосфера: весело и легко'],
        growth: ['Порог входа: новичкам бывает тяжело', 'Тайм-менеджмент: болтовня в первые 10 минут', 'Модерация чата: игнорирование вопросов, потеря файлов'],
        quotes: [],
      },
      {
        name: 'Поток 2',
        dates: '2 апреля — 3 мая',
        teacher: 'Анастасия Гайфуллина',
        participants: 203,
        revenue: 2847792,
        avgCheck: null,
        reviews: 103,
        lsatScale: 10,
        lsatOverall: 9.1,
        lsatFinal: 9.64,
        lsatTopic: null,
        status: 'completed',
        days: [
          { date: '2 апреля', lsatW: 9.1 },
          { date: '5 апреля', lsatW: 9.0 },
          { date: '9 апреля', lsatW: 8.9 },
          { date: '12 апреля', lsatW: 8.8 },
          { date: '16 апреля', lsatW: 9.2 },
          { date: '19 апреля', lsatW: 9.3 },
          { date: '23 апреля', lsatW: 9.3 },
          { date: '26 апреля', lsatW: 9.2 },
          { date: '30 апреля', lsatW: 9.1 },
          { date: '3 мая', lsatW: 8.7 },
        ],
        strong: ['Практическая польза: дети монтируют «эдиты» с утра до вечера', 'Перспектива заработка: мотивация на первые деньги в IT', 'Команда поддержки: быстрая помощь'],
        growth: ['Тайм-менеджмент: опоздания на 10 минут', 'Нехватка интерактива: ученикам мало стримового формата', 'Темп слишком быстрый для детей 9 лет'],
        quotes: [
          'Ребёнок хочет начать зарабатывать в этой сфере — Подлесный Роман',
          'Результаты видны, а это наша главная цель — Дарья Свиколкина',
        ],
      },
      {
        name: 'Поток 3',
        dates: '21 апреля — 23 мая',
        teacher: 'Анастасия Гайфуллина',
        participants: 105,
        revenue: 1601827,
        avgCheck: null,
        reviews: 83,
        lsatScale: 5,
        lsatOverall: 4.75,
        lsatTopic: 4.73,
        status: 'active',
        days: [
          { date: '21 апр', lsatW: 5.0, lsatT: 5.0 },
          { date: '22 апр', lsatW: 1.0, lsatT: 1.0 },
          { date: '25 апр', lsatW: 4.88, lsatT: 4.76 },
          { date: '28 апр', lsatW: 4.93, lsatT: 4.93 },
          { date: '2 мая', lsatW: 5.0, lsatT: 5.0 },
          { date: '5 мая', lsatW: 3.8, lsatT: 3.8 },
          { date: '9 мая', lsatW: 4.75, lsatT: 4.75 },
          { date: '12 мая', lsatW: 4.83, lsatT: 4.83 },
        ],
        distribution: { w: [72, 7, 1, 0, 3], t: [71, 8, 1, 0, 3] },
        strong: ['Ученики бегут практиковаться: «побежала эдиты делать»', 'Детальный разбор понятий, хорошая атмосфера'],
        growth: ['Поддержка на практике: запросы «кое-что осталось неясно»', 'Отработка оценок «1» — мисклик или реальная трудность?'],
        quotes: [],
      },
    ],
    summary: { totalParticipants: 509, totalRevenue: 7832097, avgLsat: null },
  },
  {
    id: 'key',
    label: '🔑 Ключ к технологиям',
    description: 'Быстрый, практический курс-погружение для детей от 10 лет. 10 уроков: IT-введение → Игры → Дизайн → Сайты → Python → Карьера в IT.',
    flows: [
      {
        name: 'Поток 1',
        dates: '10 февраля — 3 марта',
        teacher: 'Всеволод Яхимович',
        participants: 312,
        revenue: 5123363,
        avgCheck: 16421,
        reviews: null,
        lsatScale: 10,
        lsatOverall: 9.4,
        lsatFinal: 4.88,
        status: 'completed',
        days: [
          { date: '10 фев', lsatW: 9.0 },
          { date: '12 фев', lsatW: 9.4 },
          { date: '14 фев', lsatW: 9.5 },
          { date: '17 фев', lsatW: 10.0 },
          { date: '19 фев', lsatW: 9.3 },
          { date: '21 фев', lsatW: 10.0 },
          { date: '24 фев', lsatW: 9.1 },
          { date: '26 фев', lsatW: 8.7 },
          { date: '28 фев', lsatW: 8.5 },
          { date: '3 мар', lsatW: 9.9 },
        ],
        strong: [
          'Харизматичный преподаватель Всеволод — дети называют его «Император Всеволод Всемогущевич»',
          'Очевидная практическая польза: убирают фон, создают сайты, монтируют видео и делают презентации',
          'Живая и доступная подача — информация «на примерах», адаптирована для детского понимания',
        ],
        growth: [
          'Баланс сложности: продвинутые ученики считают материал слишком поверхностным, мало тем по ИИ',
          'Обратная связь в чате: вопросы теряются при большом числе участников, ДЗ не проверяются',
        ],
        quotes: [
          'Хотели оценить на 10 баллов, но дальше 5 звезд не пускает',
          'Ребёнок сделал презентацию для поздравления девочек с 8 марта — учительница обалдела',
        ],
      },
      {
        name: 'Поток 2.1',
        dates: '3 марта — 24 марта',
        teacher: 'Гамид Гасанов',
        participants: 291,
        revenue: 3481262,
        avgCheck: 11963,
        reviews: 113,
        lsatScale: 10,
        lsatOverall: 9.3,
        lsatFinal: 4.65,
        status: 'completed',
        days: [
          { date: '3 мар', lsatW: 8.5 },
          { date: '5 мар', lsatW: 9.8 },
          { date: '7 мар', lsatW: 9.9 },
          { date: '10 мар', lsatW: 9.3 },
          { date: '12 мар', lsatW: 8.2 },
          { date: '14 мар', lsatW: 10.0 },
          { date: '17 мар', lsatW: 9.1 },
          { date: '19 мар', lsatW: 8.9 },
          { date: '21 мар', lsatW: 9.9 },
          { date: '24 мар', lsatW: 10.0 },
        ],
        strong: [
          'Культовые преподаватели: Гамид — «князь Гамид Майнкрафтович, один из легендарных преподавателей»',
          'Максимально доступная подача: ~85% учеников выбирают маркер «Всё понятно и легко 👍»',
          'Вовлекающая и лёгкая атмосфера — эмоциональные отзывы «круто», «класс и круто»',
        ],
        growth: [
          'Качество модерации: жалоба с оценкой «1» — «модераторы обзываются»',
          'Поддержка отстающих: отдельные жалобы на сложность и «не всё смог сделать»',
          'Организация: технические проблемы с Telegram, смена преподавателей в ходе курса',
        ],
        quotes: [],
      },
      {
        name: 'Поток 2.2',
        dates: '3 марта — 24 марта',
        teacher: 'Сергей Акчурин',
        participants: 237,
        revenue: 3297060,
        avgCheck: 13911,
        reviews: 127,
        lsatScale: 10,
        lsatOverall: 9.6,
        lsatFinal: 4.69,
        status: 'completed',
        days: [
          { date: '3 мар', lsatW: 9.5 },
          { date: '4 мар', lsatW: 10.0 },
          { date: '5 мар', lsatW: 9.8 },
          { date: '7 мар', lsatW: 9.7 },
          { date: '10 мар', lsatW: 10.0 },
          { date: '12 мар', lsatW: 9.5 },
          { date: '14 мар', lsatW: 9.8 },
          { date: '17 мар', lsatW: 9.7 },
          { date: '19 мар', lsatW: 10.0 },
          { date: '21 мар', lsatW: 9.0 },
          { date: '24 мар', lsatW: 9.2 },
        ],
        strong: [
          'Максимально понятная и лёгкая подача: материал изложен доступным языком для аудитории любого возраста',
          'Высокий интерес и вовлечённость: дети посещают занятия с удовольствием, смотрят с большим интересом',
          'Практическая польза: наибольший восторг — монтаж видео, браузер, «горячие клавиши»',
        ],
        growth: [
          'Материал слишком поверхностный для части аудитории — «70% информации уже знали»',
          'Формат массовых вебинаров мешает детальному обсуждению и практике, нужны малые группы',
          'Технические проблемы с Telegram — дети пропускают занятия; запросы на дублирование на Яндекс.Диск',
        ],
        quotes: [],
      },
    ],
    summary: { totalParticipants: 840, totalRevenue: 11901685, avgLsat: 4.67 },
  },
]

const fmtRub = n => n ? n.toLocaleString('ru-RU') + ' ₽' : '—'
const statusLabel = s => s === 'active' ? '🟢 Активный' : '✅ Завершён'
const statusColor = s => s === 'active' ? '#1a7a1a' : '#404040'

function FlowCard({ flow, lsatScale }) {
  const isScale5 = lsatScale === 5

  const lineData = flow.days.length ? {
    labels: flow.days.map(d => d.date),
    datasets: [
      {
        label: 'Вебинар',
        data: flow.days.map(d => d.lsatW),
        borderColor: '#0A0A0A',
        backgroundColor: 'rgba(10,10,10,0.07)',
        tension: 0.3,
        fill: true,
        pointRadius: 5,
        pointBackgroundColor: '#0A0A0A',
      },
      ...(flow.days.some(d => d.lsatT != null) ? [{
        label: 'Тема',
        data: flow.days.map(d => d.lsatT ?? null),
        borderColor: '#B0B0B0',
        backgroundColor: 'transparent',
        tension: 0.3,
        borderDash: [4, 4],
        pointRadius: 4,
        pointBackgroundColor: '#B0B0B0',
      }] : []),
    ],
  } : null

  const lineOptions = {
    responsive: true,
    plugins: {
      legend: { position: 'bottom', labels: { font: { family: 'Google Sans' }, boxWidth: 12 } },
      tooltip: { callbacks: { label: ctx => `${ctx.dataset.label}: ${ctx.raw} / ${lsatScale}` } },
    },
    scales: {
      y: {
        min: isScale5 ? 0 : 7,
        max: lsatScale,
        ticks: { font: { family: 'Google Sans' } },
        grid: { color: '#F0F0F0' },
      },
      x: { ticks: { font: { family: 'Google Sans', size: 11 } }, grid: { display: false } },
    },
  }

  const distData = flow.distribution ? {
    labels: ['5★', '4★', '3★', '2★', '1★'],
    datasets: [
      { label: 'Вебинар', data: flow.distribution.w, backgroundColor: '#0A0A0A' },
      { label: 'Тема', data: flow.distribution.t, backgroundColor: '#B0B0B0' },
    ],
  } : null

  const distOptions = {
    responsive: true,
    plugins: {
      legend: { position: 'bottom', labels: { font: { family: 'Google Sans' }, boxWidth: 12 } },
    },
    scales: {
      y: { ticks: { font: { family: 'Google Sans' } }, grid: { color: '#F0F0F0' } },
      x: { ticks: { font: { family: 'Google Sans' } }, grid: { display: false } },
    },
  }

  return (
    <div style={{ background: '#fff', border: '1px solid var(--black-10)', borderRadius: 16, padding: 28, boxShadow: 'var(--shadow-sm)' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12, marginBottom: 20 }}>
        <div>
          <h3 style={{ fontSize: '1.2rem', marginBottom: 4 }}>{flow.name}</h3>
          <div style={{ fontSize: '0.83rem', color: 'var(--black-40)' }}>{flow.dates} · {flow.teacher}</div>
        </div>
        <span style={{ fontSize: '0.75rem', fontWeight: 700, color: statusColor(flow.status), background: '#f5f5f5', padding: '4px 12px', borderRadius: 100, border: '1px solid var(--black-10)' }}>
          {statusLabel(flow.status)}
        </span>
      </div>

      {/* KPIs */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: 12, marginBottom: 20 }}>
        {[
          { label: 'Участников', value: flow.participants?.toLocaleString('ru-RU') ?? '—' },
          { label: 'Выручка / Обяз.', value: fmtRub(flow.revenue) },
          { label: 'Средний чек', value: flow.avgCheck ? fmtRub(flow.avgCheck) : '—' },
          { label: 'Отзывов', value: flow.reviews ?? '—' },
          { label: `LSAT (/${lsatScale ?? '?'})`, value: flow.lsatOverall ?? '—' },
          ...(flow.lsatFinal ? [{ label: 'Итоговый LSAT', value: `${flow.lsatFinal}/${lsatScale}` }] : []),
        ].map(k => (
          <div key={k.label} style={{ background: 'var(--black-05)', borderRadius: 10, padding: '12px 14px' }}>
            <div style={{ fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--black-40)', marginBottom: 6 }}>{k.label}</div>
            <div style={{ fontSize: '1.3rem', fontWeight: 700, color: 'var(--black)' }}>{k.value}</div>
          </div>
        ))}
      </div>

      {/* Charts */}
      {lineData && (
        <div style={{ display: 'grid', gridTemplateColumns: distData ? '1fr 1fr' : '1fr', gap: 16, marginBottom: 20 }}>
          <div className="chart-container" style={{ padding: 16 }}>
            <div className="chart-title">LSAT по урокам</div>
            <Line data={lineData} options={lineOptions} />
          </div>
          {distData && (
            <div className="chart-container" style={{ padding: 16 }}>
              <div className="chart-title">Распределение оценок</div>
              <Bar data={distData} options={distOptions} />
            </div>
          )}
        </div>
      )}

      {/* Detailed day table */}
      {flow.days.length > 0 && (
        <div style={{ marginBottom: 20 }}>
          <div style={{ fontWeight: 700, fontSize: '0.88rem', marginBottom: 10 }}>LSAT по дням</div>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Дата</th>
                  <th>Вебинар</th>
                  {flow.days.some(d => d.lsatT != null) && <th>Тема</th>}
                  {flow.days.some(d => d.reviews != null) && <th>Отзывов</th>}
                  {flow.days.some(d => d.detail) && <th>Детали</th>}
                </tr>
              </thead>
              <tbody>
                {flow.days.map((d, i) => {
                  const isLow = d.lsatW < (lsatScale === 5 ? 4 : 8)
                  return (
                    <tr key={i} style={isLow ? { background: '#FFF5F5' } : {}}>
                      <td><strong>{d.date}</strong></td>
                      <td style={{ fontWeight: 700, color: isLow ? '#b01010' : 'var(--black)' }}>{d.lsatW}</td>
                      {flow.days.some(d2 => d2.lsatT != null) && (
                        <td style={{ fontWeight: 700 }}>{d.lsatT ?? '—'}</td>
                      )}
                      {flow.days.some(d2 => d2.reviews != null) && <td>{d.reviews ?? '—'}</td>}
                      {flow.days.some(d2 => d2.detail) && <td style={{ fontSize: '0.8rem', color: 'var(--black-60)' }}>{d.detail ?? ''}</td>}
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Strong / Growth */}
      {(flow.strong.length > 0 || flow.growth.length > 0) && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: flow.quotes.length ? 12 : 0 }}>
          {flow.strong.length > 0 && (
            <div>
              <div style={{ fontWeight: 700, fontSize: '0.8rem', color: '#1a7a1a', marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.06em' }}>✅ Сильные стороны</div>
              <ul className="framework-list">
                {flow.strong.map((s, i) => <li key={i}>{s}</li>)}
              </ul>
            </div>
          )}
          {flow.growth.length > 0 && (
            <div>
              <div style={{ fontWeight: 700, fontSize: '0.8rem', color: '#8a4000', marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.06em' }}>🔧 Точки роста</div>
              <ul className="framework-list">
                {flow.growth.map((g, i) => <li key={i}>{g}</li>)}
              </ul>
            </div>
          )}
        </div>
      )}

      {/* Quotes */}
      {flow.quotes.length > 0 && (
        <div style={{ marginTop: 12 }}>
          <div style={{ fontWeight: 700, fontSize: '0.8rem', marginBottom: 8, color: 'var(--black-40)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>💬 Цитаты учеников</div>
          {flow.quotes.map((q, i) => (
            <div key={i} style={{ borderLeft: '3px solid var(--black-10)', paddingLeft: 14, marginBottom: 8, fontSize: '0.85rem', color: 'var(--black-60)', fontStyle: 'italic' }}>
              «{q}»
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default function Flows() {
  const [activeTab, setActiveTab] = useState('qa')
  const intensive = intensives.find(i => i.id === activeTab)

  // Totals across all intensives
  const grandTotal = intensives.reduce((acc, i) => ({
    participants: acc.participants + i.summary.totalParticipants,
    revenue: acc.revenue + i.summary.totalRevenue,
  }), { participants: 0, revenue: 0 })

  return (
    <main>
      <section className="hero">
        <div className="container">
          <span className="hero-tag">Архив данных · Все потоки</span>
          <h1>История потоков</h1>
          <p>Подробные данные по каждому потоку всех интенсивов: LSAT, динамика, сильные стороны и точки роста.</p>
        </div>
      </section>

      {/* Grand totals */}
      <section className="section" style={{ background: '#fff' }}>
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Сводная аналитика</span>
            <h2>Итоги по всем направлениям</h2>
          </div>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Интенсив</th>
                  <th>Потоков</th>
                  <th>Участников</th>
                  <th>Выручка / Обязательства</th>
                  <th>Преподаватели</th>
                </tr>
              </thead>
              <tbody>
                {intensives.map(i => (
                  <tr key={i.id}>
                    <td><strong>{i.label}</strong></td>
                    <td className="td-num">{i.flows.length}</td>
                    <td className="td-num">{i.summary.totalParticipants.toLocaleString('ru-RU')}</td>
                    <td className="td-num">{fmtRub(i.summary.totalRevenue)}</td>
                    <td style={{ fontSize: '0.85rem', color: 'var(--black-60)' }}>
                      {[...new Set(i.flows.map(f => f.teacher))].join(', ')}
                    </td>
                  </tr>
                ))}
                <tr style={{ background: 'var(--black)', color: '#fff' }}>
                  <td><strong style={{ color: '#fff' }}>ИТОГО</strong></td>
                  <td className="td-num" style={{ color: '#fff' }}>{intensives.reduce((a, i) => a + i.flows.length, 0)}</td>
                  <td className="td-num" style={{ color: '#fff' }}>{grandTotal.participants.toLocaleString('ru-RU')}</td>
                  <td className="td-num" style={{ color: '#fff' }}>{fmtRub(grandTotal.revenue)}</td>
                  <td></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Tabs + Flow cards */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Детали по потокам</span>
            <h2>Данные по каждому потоку</h2>
          </div>

          {/* Tab bar */}
          <div style={{ display: 'flex', gap: 8, marginBottom: 32, flexWrap: 'wrap' }}>
            {intensives.map(i => (
              <button
                key={i.id}
                onClick={() => setActiveTab(i.id)}
                className={`nav-link${activeTab === i.id ? ' active' : ''}`}
                style={{ fontSize: '0.9rem' }}
              >
                {i.label}
              </button>
            ))}
          </div>

          {/* Flow cards */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
            {intensive.flows.map((flow, idx) => (
              <FlowCard key={idx} flow={flow} lsatScale={flow.lsatScale} />
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}

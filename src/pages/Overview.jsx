import { useNavigate } from 'react-router-dom'
import {
  Chart as ChartJS,
  CategoryScale, LinearScale, BarElement,
  Title, Tooltip, Legend, ArcElement, PointElement, LineElement,
} from 'chart.js'
import { Bar, Doughnut } from 'react-chartjs-2'

ChartJS.register(
  CategoryScale, LinearScale, BarElement,
  Title, Tooltip, Legend, ArcElement, PointElement, LineElement,
)

const kpis = [
  { label: 'Общая выручка', value: '23.27М ₽', sub: 'Все интенсивы · все потоки', badge: '1 509 участников' },
  { label: 'Тестировщик', value: '3.53М ₽', sub: '160 участников · 1 поток', badge: 'LSAT 4.86' },
  { label: 'Видеомонтажёр', value: '7.83М ₽', sub: '509 участников · 3 потока', badge: 'LSAT 4.75' },
  { label: 'Ключ к технологиям', value: '11.90М ₽', sub: '840 участников · 3 потока', badge: 'LSAT 4.67' },
  { label: 'Цена доп. продукта', value: '10 000 ₽', sub: '10 уроков или списание с баланса', badge: 'Единая' },
  { label: 'Буткемп бюджет', value: '135К ₽', sub: 'Летний лагерь · 3 трека', badge: 'На согласовании' },
]

const theses = [
  { emoji: '🔁', title: 'Retention', text: 'Буткемп как способ удержать до 40% базы летом. Интенсивы заполняют сезонный провал.' },
  { emoji: '📈', title: 'LTV', text: 'Рост среднего чека через «Доп. курсы»: 10 уроков = 10 000 ₽ — единая цена всех доп. продуктов. Ключ к технологиям: 840 уч., 11.9М ₽ за 3 потока.' },
  { emoji: '⚙️', title: 'Автоматизация', text: 'API-интеграция Lab, авто-сертификаты, перенос чатов — снятие ручного труда.' },
]

const lsatBarData = {
  labels: ['Тестировщик', 'Монтажёр', 'Ключ к технологиям'],
  datasets: [
    {
      label: 'Итоговый LSAT (/5)',
      data: [4.86, 4.75, 4.67],
      backgroundColor: '#0A0A0A',
    },
  ],
}

const lsatBarOptions = {
  responsive: true,
  plugins: {
    legend: { position: 'bottom', labels: { font: { family: 'Google Sans' }, boxWidth: 14 } },
    title: { display: false },
    tooltip: { callbacks: { label: ctx => `${ctx.dataset.label}: ${ctx.raw} / 5` } },
  },
  scales: {
    y: { min: 4.4, max: 5, ticks: { font: { family: 'Google Sans' } }, grid: { color: '#F0F0F0' } },
    x: { ticks: { font: { family: 'Google Sans', size: 11 } }, grid: { display: false } },
  },
}

const salesDoughnut = {
  labels: ['Тестировщик (3.53М)', 'Монтажёр (7.83М)', 'Ключ к технологиям (11.90М)'],
  datasets: [{
    data: [3533537, 7832097, 11901685],
    backgroundColor: ['#0A0A0A', '#707070', '#D0D0D0'],
    borderWidth: 0,
  }],
}

const doughnutOptions = {
  responsive: true,
  cutout: '65%',
  plugins: {
    legend: { position: 'bottom', labels: { font: { family: 'Google Sans' }, boxWidth: 14 } },
    tooltip: { callbacks: { label: ctx => `${ctx.label}: ${(ctx.raw / 1000000).toFixed(2)}М ₽` } },
  },
}

const cjmSteps = [
  { title: 'Вход и Онбординг', text: 'Поступление → регистрация на Lab → подключение к сайту сообщества. Первые EasyCoins за регистрацию и активность.' },
  { title: 'Активное обучение и Вовлечение', text: 'Основной курс + ежедневные вебинары, ивенты и конкурсы (Minecraft, квизы, ИзиДжемы), публикация проектов. Рост XP и уровней.' },
  { title: 'Расширение и Upsell', text: 'Витрина доп. курсов на Lab → покупка интенсивов (Буткемп, 10к). Использование накопленных EasyCoins.' },
  { title: 'Признание и Экспертность', text: 'Сертификаты → топ рейтинга Lab → роль ментора/хелпера. Лояльное ядро аудитории = амбассадоры бренда.' },
]

export default function Overview() {
  const navigate = useNavigate()

  return (
    <main>
      {/* HERO */}
      <section className="hero">
        <div className="container">
          <span className="hero-tag">EasyCode · Май 2026</span>
          <h1>Стратегическая сессия</h1>
          <p>Два управленческих пакета: Сообщество и Дополнительный контент. Рабочая фактура для обсуждения на сессии.</p>

          <div className="hero-nav-cards">
            <button className="hero-nav-card" onClick={() => navigate('/community')}>
              <span className="hero-nav-card-icon">🏘️</span>
              <div>
                <h3>Сообщество EasyCode</h3>
                <p>Роль в продукте · метрики · кейсы · предложения</p>
              </div>
            </button>
            <button className="hero-nav-card" onClick={() => navigate('/content')}>
              <span className="hero-nav-card-icon">📚</span>
              <div>
                <h3>Допконтент & Интенсивы</h3>
                <p>Карта форматов · LSAT · банк кейсов · буткемп</p>
              </div>
            </button>
          </div>
        </div>
      </section>

      {/* KEY THESES */}
      <section className="section" style={{ background: '#fff' }}>
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Ключевые тезисы для питча</span>
            <h2>Главные акценты сессии</h2>
          </div>
          <div className="three-col">
            {theses.map(t => (
              <div key={t.title} className="framework-block">
                <div style={{ fontSize: '2rem', marginBottom: 12 }}>{t.emoji}</div>
                <h3 style={{ marginBottom: 8 }}>{t.title}</h3>
                <p style={{ fontSize: '0.88rem' }}>{t.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* KPI DASHBOARD */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Hard Data</span>
            <h2>Ключевые показатели</h2>
            <p>Свежие данные по текущим запускам</p>
          </div>
          <div className="kpi-grid">
            {kpis.map(k => (
              <div key={k.label} className="kpi-card">
                <div className="kpi-label">{k.label}</div>
                <div className="kpi-value">{k.value}</div>
                <div className="kpi-sub">{k.sub}</div>
                <span className="kpi-badge">{k.badge}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CHARTS */}
      <section className="section" style={{ background: '#fff' }}>
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Аналитика</span>
            <h2>Дашборд по интенсивам</h2>
          </div>
          <div className="two-col">
            <div className="chart-container">
              <div className="chart-title">Сравнение LSAT по интенсивам</div>
              <Bar data={lsatBarData} options={lsatBarOptions} />
            </div>
            <div className="chart-container">
              <div className="chart-title">Распределение выручки</div>
              <Doughnut data={salesDoughnut} options={doughnutOptions} />
              <div style={{ textAlign: 'center', marginTop: 16, fontSize: '1.5rem', fontWeight: 700 }}>
                23.27М ₽
              </div>
              <div style={{ textAlign: 'center', fontSize: '0.82rem', color: 'var(--black-40)' }}>суммарно по трём направлениям</div>
            </div>
          </div>
        </div>
      </section>

      {/* CJM */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Путь ученика · CJM</span>
            <h2>Как ученик взаимодействует с экосистемой</h2>
            <p>Сообщество и допконтент работают параллельно основному курсу на каждом этапе</p>
          </div>
          <div className="two-col">
            <div className="timeline">
              {cjmSteps.map((s, i) => (
                <div key={i} className="timeline-item">
                  <div className="timeline-dot" />
                  <div style={{ marginBottom: 4 }}>
                    <span className="badge badge-outline" style={{ marginRight: 8, fontSize: '0.7rem' }}>Этап {i + 1}</span>
                  </div>
                  <h3>{s.title}</h3>
                  <p style={{ fontSize: '0.88rem', marginTop: 6 }}>{s.text}</p>
                </div>
              ))}
            </div>
            <div>
              <div className="framework-block" style={{ marginBottom: 16 }}>
                <h4 style={{ marginBottom: 12 }}>🛠 Инструменты поддержки</h4>
                <ul className="framework-list">
                  <li><strong>EasyCode Lab</strong> — центральный хаб для проектов и достижений</li>
                  <li><strong>EasyCoins</strong> — универсальная валюта всех этапов пути</li>
                  <li><strong>ТГ / МАКС</strong> — оперативный слой коммуникации</li>
                </ul>
              </div>
              <div className="framework-block">
                <h4 style={{ marginBottom: 12 }}>🔗 Платформа EasyCode Lab</h4>
                <ul className="framework-list">
                  <li>Школа: курсы, уроки, квизы</li>
                  <li>Портфолио: витрина проектов</li>
                  <li>Ивент-площадка: Хакатоны и EasyJam</li>
                  <li>Соцсеть: профили, чаты, кланы</li>
                  <li>Игра: XP, уровни, монеты</li>
                </ul>
                <div style={{ marginTop: 14 }}>
                  <a href="https://easycode-lab.ru/" target="_blank" rel="noreferrer"
                    style={{ fontSize: '0.85rem', fontWeight: 600, textDecoration: 'underline', color: 'var(--black)' }}>
                    easycode-lab.ru →
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

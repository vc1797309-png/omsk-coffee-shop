import { useState, type ReactNode } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ErrorBoundary } from '@/components/error-boundary';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import NotFound from '@/pages/not-found';
import {
  ArrowDownRight,
  ArrowRight,
  Coffee,
  MessageCircle,
  Sun,
} from 'lucide-react';
import { Route, Switch, useLocation, Router as WouterRouter } from 'wouter';

const queryClient = new QueryClient();
const conceptMessage = encodeURIComponent(
  'Здравствуйте, Владислав! Увидел концепцию кофейни в вашем портфолио. Хочу обсудить разработку похожего сайта.',
);
const whatsappUrl = `https://wa.me/79955152981?text=${conceptMessage}`;
const heroImageBase = `${import.meta.env.BASE_URL}images/coffee-shop-concept-interior`;
const heroImageSrcSet = [480, 768, 1024]
  .map((width) => `${heroImageBase}-${width}.webp ${width}w`)
  .join(', ');
const heroImageSizes = '(max-width: 800px) calc(100vw - 32px), 50vw';

const coffeeExamples = [
  ['Эспрессо', 'пример позиции'],
  ['Капучино', 'пример позиции'],
  ['Фильтр дня', 'пример позиции'],
  ['Латте с кардамоном', 'пример позиции'],
];
const breakfastExamples = [
  ['Сырники со сметаной', 'пример позиции'],
  ['Тёплый омлет с зеленью', 'пример позиции'],
  ['Тост с яйцом и авокадо', 'пример позиции'],
];

function Home() {
  const [selectedMood, setSelectedMood] = useState('window');
  const moods = [
    { id: 'window', number: '01', title: 'У окна', detail: 'Светлая пауза с книгой и видом на утро.', scene: 'Тихий свет ложится на стол. Можно читать, делать заметки или просто смотреть, как начинается день.' },
    { id: 'table', number: '02', title: 'За столом', detail: 'Неспешный завтрак и несколько минут для себя.', scene: 'Воображаемый стол для завтрака без спешки: тёплая чашка, спокойный ритм и мысли, которым есть место.' },
    { id: 'corner', number: '03', title: 'В своём ритме', detail: 'Книга или ноутбук — как подсказывает настроение.', scene: 'Уголок для чтения, записей или тихой работы. Это сценарий дизайн-концепции, а не описание реальной услуги.' },
  ];
  const activeMood = moods.find((mood) => mood.id === selectedMood) ?? moods[0];
  return (
    <div className="site-shell">
      <div className="container">
        <header className="topbar" data-testid="header-main">
          <a href="#top" className="brand" data-testid="link-brand">
            <span className="brand-mark"><Coffee size={18} strokeWidth={1.8} /></span>
            <span>ТИХОЕ УТРО<small>концепция кофейни</small></span>
          </a>
          <nav className="nav-links" aria-label="Основная навигация" data-testid="nav-main">
            <a href="#menu" data-testid="link-menu">Меню</a>
            <a href="#breakfast" data-testid="link-breakfast">Завтраки</a>
            <a href="#space" data-testid="link-space">Пространство</a>
            <a href="#visit" data-testid="link-visit">О концепции</a>
          </nav>
          <a href={whatsappUrl} className="nav-phone" target="_blank" rel="noreferrer" aria-label="Обсудить концепцию с Владиславом в WhatsApp" data-testid="link-header-whatsapp">Связаться с автором ↗</a>
        </header>
        <nav className="mobile-nav" aria-label="Быстрая навигация" data-testid="nav-mobile">
          <a href="#menu" data-testid="link-mobile-menu">Меню</a>
          <a href="#breakfast" data-testid="link-mobile-breakfast">Завтраки</a>
          <a href="#space" data-testid="link-mobile-space">Пространство</a>
          <a href="#visit" data-testid="link-mobile-concept">О концепции</a>
        </nav>
        <aside className="concept-ribbon" aria-label="Предупреждение о концепции">
          <strong>Дизайн-концепция</strong>
          <span>«Тихое утро» — вымышленный образ кофейни для портфолио Владислава. Это не страница действующего заведения.</span>
        </aside>

        <section className="hero" id="top" data-testid="section-hero">
          <div className="hero-grid">
            <div className="fade-in">
              <div className="eyebrow" data-testid="text-hero-eyebrow"><span className="eyebrow-dot" /> КОНЦЕПТ ГОРОДСКОГО УТРА</div>
              <h1 data-testid="heading-hero">Пауза, которая пахнет кофе.</h1>
              <p className="hero-subtitle" data-testid="text-hero-subtitle">
                Небольшая кофейня в воображении: место для неспешного завтрака, тёплой чашки и своих мыслей до начала дня.
              </p>
              <div className="hero-actions">
                <a href="#menu" className="button button-primary" data-testid="button-view-menu">
                  Посмотреть меню-пример <ArrowRight size={16} />
                </a>
                <a href="#space" className="text-link" data-testid="link-explore-space">
                  Почувствовать атмосферу <ArrowDownRight size={16} />
                </a>
              </div>
            </div>
            <div className="hero-art fade-in delay-1" role="img" aria-label="Сгенерированное изображение интерьера вымышленной кофейни, не фото действующего заведения" data-testid="visual-cafe-interior">
              <div className="hero-index">ЗАМЕТКИ О КОФЕ · 01</div>
              <div className="art-frame">
                <picture className="hero-picture">
                  <source type="image/webp" srcSet={heroImageSrcSet} sizes={heroImageSizes} />
                  <img
                    className="hero-photo"
                    src={`${heroImageBase}.jpg`}
                    alt=""
                    width="1024"
                    height="1024"
                    sizes={heroImageSizes}
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                  />
                </picture>
              </div>
              <div className="art-sticker">МЕДЛЕННОЕ<br />УТРО<br />В ОМСКЕ</div>
              <div className="art-caption">Сгенерированное изображение. Не фото реального кафе.</div>
            </div>
          </div>
          <div className="intro-strip fade-in delay-2">
            <div className="intro-item"><span className="intro-number">01</span><p>Кофе как маленький ритуал, а не пункт в списке дел</p></div>
            <div className="intro-item"><span className="intro-number">02</span><p>Завтраки, ради которых хочется начать день не спеша</p></div>
            <div className="intro-item"><span className="intro-number">03</span><p>Спокойная обстановка для чтения или ноутбука</p></div>
          </div>
        </section>
      </div>

      <main>
      <section className="section menu-section" id="menu" data-testid="section-menu">
        <div className="container">
          <div className="section-heading">
            <div><span className="section-kicker">Небольшое меню · большие паузы</span><h2 data-testid="heading-menu">Что подать к утру</h2></div>
            <p className="heading-aside">Здесь собраны направления и примерные позиции для демонстрации будущего меню. Состав и стоимость условны.</p>
          </div>
          <div className="menu-columns">
            <article className="menu-feature" data-testid="card-menu-coffee">
              <div className="menu-feature-head">
                <Coffee size={23} strokeWidth={1.5} />
                <div><h3 data-testid="heading-menu-coffee">Кофе</h3><p className="menu-demo-label">Возможная основа кофейной карты</p></div>
              </div>
              {coffeeExamples.map(([name, label], index) => (
                <div className="menu-row" key={name} data-testid={`row-menu-coffee-${index + 1}`}><strong>{name}</strong><span>{label}</span></div>
              ))}
            </article>
            <article className="menu-list" data-testid="card-menu-breakfast">
              <h3 data-testid="heading-menu-breakfast">К завтраку</h3>
              {breakfastExamples.map(([name, label], index) => (
                <div className="menu-row" key={name} data-testid={`row-menu-breakfast-${index + 1}`}><strong>{name}</strong><span>{label}</span></div>
              ))}
              <p className="menu-footnote" data-testid="text-menu-demo-note">Примеры блюд придуманы для этой дизайн-концепции. Они не являются предложением реального кафе; актуальные рецепты и цены не заявлены.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="breakfast-section" id="breakfast" data-testid="section-breakfast">
        <div className="breakfast-layout">
          <div className="breakfast-art">
            <img
              className="breakfast-photo"
              src={`${import.meta.env.BASE_URL}images/cafe-breakfast-photo.jpg`}
              alt="Сгенерированный образ завтрака: сырники, сметана и ягоды на деревянном столе"
              width="1024"
              height="1024"
              loading="lazy"
              decoding="async"
            />
            <span className="breakfast-tag">Сгенерированное изображение · пример концепции</span>
          </div>
          <div className="breakfast-copy">
            <span className="section-kicker">Утренний стол</span>
            <h2 data-testid="heading-breakfast">Завтрак без спешки.</h2>
            <p>Сценарий для тех дней, когда хочется не хватать кофе на ходу, а найти минуту для себя. Тёплый тост, что-нибудь сытное, ещё глоток.</p>
            <ul className="breakfast-list">
              <li><span>Кофе и несколько минут тишины</span><span>сценарий</span></li>
              <li><span>Неспешный выбор завтрака</span><span>сценарий</span></li>
              <li><span>Пауза перед началом дня</span><span>сценарий</span></li>
            </ul>
            <span className="demo-note">Все позиции — условные примеры</span>
          </div>
        </div>
      </section>

      <section className="section workspace-section" data-testid="section-workspace">
        <div className="container workspace-layout">
          <div className="workspace-copy">
            <span className="section-kicker">Побыть в своём ритме</span>
            <h2 data-testid="heading-workspace">Можно открыть ноутбук. Можно — книгу.</h2>
            <p>В этой концепции пространство задумано не только для короткой остановки, но и для тихого часа за делом. Без громких обещаний — просто понятная идея о гостеприимном месте.</p>
          </div>
          <div className="workspace-list">
            <article className="workspace-item"><b>01</b><div><h3>Свет и спокойствие</h3><p>Воображаемая посадка у окна для тех, кому важно ненадолго сменить обстановку.</p></div></article>
            <article className="workspace-item"><b>02</b><div><h3>Работа в своём темпе</h3><p>Дружелюбный к ноутбуку сценарий — часть идеи дизайна, а не подтверждённая услуга кафе.</p></div></article>
            <article className="workspace-item"><b>03</b><div><h3>Тихий уголок</h3><p>Визуальный образ места для чтения, записей и небольшой паузы между делами.</p></div></article>
          </div>
        </div>
      </section>

      <section className="section atmosphere-section" id="space" data-testid="section-atmosphere">
        <div className="container">
          <div className="atmosphere-intro">
            <div><span className="section-kicker">Свет, фактура, тишина</span><h2 data-testid="heading-atmosphere">Атмосфера в деталях</h2></div>
            <p>Не репортаж из реального кафе, а настроение, которое задаёт этот макет: мягкий свет, керамика и оттенки обожжённой глины.</p>
          </div>
          <div className="atmosphere-grid" data-testid="gallery-generated-images">
            <div className="atmo-card">
              <img className="atmo-photo" src={`${import.meta.env.BASE_URL}images/cafe-atmosphere-window.jpg`} alt="Сгенерированный интерьерный образ: стол у окна в мягком утреннем свете" width="1024" height="1024" loading="lazy" decoding="async" />
              <span className="atmo-label">У окна · сгенерированный образ</span>
            </div>
            <div className="atmo-card">
              <img className="atmo-photo" src={`${import.meta.env.BASE_URL}images/cafe-atmosphere-greenery.jpg`} alt="Сгенерированный образ зелёного растения на деревянной полке в кофейне" width="1024" height="1024" loading="lazy" decoding="async" />
              <span className="atmo-label">Растения · сгенерированный образ</span>
            </div>
            <div className="atmo-card">
              <img className="atmo-photo" src={`${import.meta.env.BASE_URL}images/cafe-atmosphere-ceramic.jpg`} alt="Сгенерированный натюрморт: чашка кофе ручной работы на деревянном столе" width="1024" height="1024" loading="lazy" decoding="async" />
              <span className="atmo-label">Керамика · сгенерированный образ</span>
            </div>
          </div>
          <p className="generated-images-caption">Сгенерированные изображения показывают визуальное направление концепции, а не реальные фотографии заведения.</p>
          <div className="mood-explorer" aria-labelledby="mood-heading">
            <div className="mood-explorer-heading">
              <span className="section-kicker">Небольшое воображаемое путешествие</span>
              <h3 id="mood-heading">Какое у вас сегодня утро?</h3>
              <p>Выберите настроение — и посмотрите на пространство глазами гостя этой концепции.</p>
            </div>
            <div className="mood-content">
              <div className="mood-options" role="group" aria-label="Выберите сценарий атмосферы">
                {moods.map((mood) => (
                  <button
                    className={`mood-option${selectedMood === mood.id ? ' is-selected' : ''}`}
                    key={mood.id}
                    type="button"
                    aria-pressed={selectedMood === mood.id}
                    onClick={() => setSelectedMood(mood.id)}
                  >
                    <span className="mood-number">{mood.number}</span>
                    <span className="mood-option-copy"><strong>{mood.title}</strong><small>{mood.detail}</small></span>
                    <span className="mood-indicator" aria-hidden="true" />
                  </button>
                ))}
              </div>
              <div className="mood-scene" aria-live="polite" aria-atomic="true">
                <span className="mood-scene-label">СЦЕНАРИЙ · {activeMood.number}</span>
                <p key={activeMood.id}>{activeMood.scene}</p>
                <small>Образ для портфолио. Не сведения о реальном заведении или его услугах.</small>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="visit-section" id="visit" data-testid="section-visit">
        <div className="container visit-layout">
          <div className="visit-copy">
            <span className="section-kicker">Идея проекта</span>
            <h2 data-testid="heading-visit">Кофейня, которую можно представить.</h2>
            <p>«Тихое утро» придумано как пример того, каким может быть сайт локальной кофейни: с ясным меню, выразительной атмосферой и сценарием для завтрака или короткой рабочей паузы.</p>
          </div>
          <aside className="visit-card">
            <strong><Sun size={18} strokeWidth={1.6} /> Важно знать</strong>
            <p>Название, Омск как место действия, меню и все описания здесь — часть портфолио. Реальные адрес, часы работы, цены, средний чек, места, Wi-Fi, розетки и услуги не указаны.</p>
          </aside>
        </div>
      </section>

      <section className="contact-section" id="contacts" data-testid="section-contacts">
        <div className="container contact-layout">
          <div>
            <span className="section-kicker">Связь по проекту</span>
            <h2 data-testid="heading-contacts">Обсудим сайт для вашего места?</h2>
            <p className="contact-prompt" data-testid="text-contact-prompt">Напишите Владиславу — автору этой концепции. Сообщение в WhatsApp будет о портфолио и разработке, а не о бронировании или посещении вымышленной кофейни.</p>
          </div>
          <div className="contact-buttons">
            <a href={whatsappUrl} className="button button-primary" target="_blank" rel="noopener noreferrer" data-testid="link-whatsapp">
              <span><MessageCircle size={17} /> Написать Владиславу</span><ArrowRight size={17} />
            </a>
            <small>Ссылка ведёт на WhatsApp Владислава. Контакт не принадлежит кофейне «Тихое утро».</small>
          </div>
        </div>
      </section>
      </main>

      <footer data-testid="footer-main">
        <div className="container footer-inner">
          <span className="footer-brand" data-testid="text-footer">«Тихое утро» · концепция для портфолио</span>
          <a className="footer-link" href={whatsappUrl} target="_blank" rel="noopener noreferrer" data-testid="link-footer-author">Автор проекта — Владислав ↗</a>
          <span className="footer-note">Вымышленное заведение · не реальный адрес</span>
        </div>
      </footer>
    </div>
  );
}

function Router() {
  return (
    <RoutedErrorBoundary>
      <Switch>
        <Route path="/" component={Home} />
        <Route component={NotFound} />
      </Switch>
    </RoutedErrorBoundary>
  );
}

function RoutedErrorBoundary({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  return <ErrorBoundary resetKey={location}>{children}</ErrorBoundary>;
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter
          base={import.meta.env.BASE_URL.replace(/\/$/, '')}
          ssrPath={import.meta.env.SSR ? import.meta.env.BASE_URL : undefined}
        >
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;

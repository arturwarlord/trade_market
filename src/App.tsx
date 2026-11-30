import { useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Check,
  ChevronDown,
  Code2,
  Flower2,
  Globe2,
  Grid2X2,
  Layers3,
  LayoutTemplate,
  Menu,
  Search,
  ShieldCheck,
  Smartphone,
  Sparkles,
  X,
  Copy,
  PackageCheck,
} from "lucide-react";
import { HashRouter, Link, Route, Routes, useNavigate, useParams } from "react-router-dom";

type Product = {
  id: string;
  name: string;
  category: string;
  categoryKey: string;
  subtitle: string;
  description: string;
  price: string;
  cover: "rolli" | "bloom" | "sites";
  label: string;
  tags: string[];
  features: string[];
  included: string[];
  idealFor: string;
};

const products: Product[] = [
  {
    id: "rolligo",
    name: "RolliGo",
    category: "Мобильные приложения",
    categoryKey: "apps",
    subtitle: "Приложение для доставки роллов и суши",
    description: "Готовая основа для собственного сервиса доставки: меню с фотографиями, корзина, оформление заказа и личный кабинет клиента. Подойдёт ресторанам, dark kitchen и локальным сетям, которые хотят принимать заказы через своё приложение.",
    price: "Стоимость по запросу",
    cover: "rolli",
    label: "Доставка еды",
    tags: ["iOS и Android", "Каталог", "Заказы"],
    features: [
      "Каталог блюд с фотографиями и категориями",
      "Корзина и оформление заказа",
      "Личный кабинет клиента",
      "Статусы и история заказов",
      "Экран управления заказами",
    ],
    included: ["Исходный проект приложения", "Настройка под ваш бренд", "Инструкция по запуску", "Передача проекта и исходных материалов"],
    idealFor: "Ресторанам, суши-барам, dark kitchen и небольшим сетям доставки",
  },
  {
    id: "bloomly",
    name: "Bloomly",
    category: "Мобильные приложения",
    categoryKey: "apps",
    subtitle: "Сервис заказа и доставки цветов",
    description: "Приложение для цветочного магазина или сети салонов. Покупатель выбирает букет, добавляет пожелания, указывает адрес и время доставки — всё в понятном мобильном интерфейсе.",
    price: "Стоимость по запросу",
    cover: "bloom",
    label: "Доставка цветов",
    tags: ["Каталог букетов", "Доставка", "Подарки"],
    features: [
      "Каталог букетов и цветочных композиций",
      "Карточки товаров с фотографиями",
      "Пожелания к заказу и текст открытки",
      "Выбор адреса и времени доставки",
      "История покупок",
    ],
    included: ["Готовый интерфейс приложения", "Настройка цветов и фирменного стиля", "Подготовка каталога", "Инструкция по управлению"],
    idealFor: "Цветочным магазинам, салонам и локальным сервисам доставки",
  },
  {
    id: "sitecraft",
    name: "SiteCraft",
    category: "Сайты под ключ",
    categoryKey: "websites",
    subtitle: "Готовый сайт для бизнеса с адаптивной версией",
    description: "Основа современного сайта компании или студии: презентация услуг, портфолио, преимущества, форма обращения и удобная мобильная версия. Структуру и оформление можно адаптировать под вашу нишу.",
    price: "Стоимость по запросу",
    cover: "sites",
    label: "Сайт под ваш бренд",
    tags: ["Адаптивный", "SEO-основа", "Форма заявки"],
    features: [
      "Главная страница и блоки услуг",
      "Портфолио или каталог работ",
      "Адаптация под смартфоны",
      "Форма заявки",
      "Базовая SEO-структура",
    ],
    included: ["Готовый сайт и исходные файлы", "Адаптация под фирменный стиль", "Подключение домена — по согласованию", "Инструкция по управлению"],
    idealFor: "Малому бизнесу, специалистам, студиям и компаниям, которым нужен сайт без долгой разработки",
  },
];

const categories = [
  { key: "all", label: "Все продукты", icon: Grid2X2 },
  { key: "apps", label: "Приложения", icon: Smartphone },
  { key: "websites", label: "Сайты под ключ", icon: Globe2 },
  { key: "services", label: "Сервисы", icon: Layers3 },
];

function ProductArtwork({ cover, compact = false }: { cover: Product["cover"]; compact?: boolean }) {
  return (
    <div className={`artwork artwork--${cover} ${compact ? "artwork--compact" : ""}`}>
      {cover === "rolli" && (
        <>
          <div className="art-orbit art-orbit--one" />
          <div className="art-orbit art-orbit--two" />
          <div className="food-card">
            <div className="food-card__top"><span>rolli<span className="accent-dot">.</span></span><span className="food-card__menu">☰</span></div>
            <div className="food-card__eyebrow">СЕГОДНЯ В МЕНЮ</div>
            <div className="food-card__title">Вкус, который<br />хочется повторить</div>
            <div className="sushi-plate"><span>🍣</span><span>🍱</span><span>🥢</span></div>
            <div className="food-card__bottom"><span>Популярное</span><b>от 490 ₽</b></div>
          </div>
          <div className="art-sticker">ROLL<br />& GO</div>
        </>
      )}
      {cover === "bloom" && (
        <>
          <div className="bloom-blob bloom-blob--one" />
          <div className="bloom-blob bloom-blob--two" />
          <div className="flower-card">
            <div className="flower-card__top"><span>bloomly</span><span>✳</span></div>
            <div className="flower-card__image"><span>💐</span></div>
            <div className="flower-card__eyebrow">КОЛЛЕКЦИЯ ДНЯ</div>
            <div className="flower-card__title">Цветы — это<br />маленькое счастье</div>
            <div className="flower-card__bottom"><span>Нежный букет</span><b>от 2 900 ₽</b></div>
          </div>
          <div className="flower-note">с любовью<br />к деталям</div>
        </>
      )}
      {cover === "sites" && (
        <>
          <div className="site-window">
            <div className="site-window__bar"><i /><i /><i /><span>yourbrand.ru</span></div>
            <div className="site-window__nav"><b>STUDIO<span>.</span></b><div>Услуги&nbsp;&nbsp; Проекты&nbsp;&nbsp; О нас</div><small>Связаться ↗</small></div>
            <div className="site-window__hero">
              <div className="site-window__eyebrow">DIGITAL STUDIO · 2026</div>
              <div className="site-window__headline">Создаём<br /><em>новое</em><br />вместе.</div>
              <div className="site-window__text">Решения, которые помогают вашему бизнесу расти.</div>
              <div className="site-window__button">Наши проекты <ArrowUpRight size={12} /></div>
            </div>
            <div className="site-window__image"><div className="site-window__shape" /></div>
          </div>
          <div className="site-tag"><LayoutTemplate size={13} /> WEB TEMPLATE</div>
        </>
      )}
    </div>
  );
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <header className="header">
      <div className="header__inner">
        <Link to="/" className="brand" onClick={() => setMenuOpen(false)} aria-label="Trade Market — главная">
          <span className="brand__mark"><Grid2X2 size={19} strokeWidth={2.4} /></span>
          <span className="brand__text">trade<span>.</span>market</span>
        </Link>
        <nav className={`nav ${menuOpen ? "nav--open" : ""}`}>
          <Link to="/" onClick={() => setMenuOpen(false)}>Каталог</Link>
          <a href="/#how-it-works" onClick={() => setMenuOpen(false)}>Как это работает</a>
          <a href="/#about" onClick={() => setMenuOpen(false)}>О площадке</a>
        </nav>
        <div className="header__actions">
          <a className="header__contact" href="mailto:contact@trade-market.example">Связаться <ArrowUpRight size={15} /></a>
          <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Закрыть меню" : "Открыть меню"}>
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </div>
    </header>
  );
}

function ProductCard({ product, index }: { product: Product; index: number }) {
  return (
    <article className="product-card" style={{ animationDelay: `${index * 70}ms` }}>
      <Link to={`/product/${product.id}`} className="product-card__visual" aria-label={`Подробнее о продукте ${product.name}`}>
        <ProductArtwork cover={product.cover} compact />
        <span className="product-card__badge">{product.label}</span>
        <span className="product-card__open"><ArrowUpRight size={18} /></span>
      </Link>
      <div className="product-card__body">
        <div className="product-card__meta"><span>{product.category}</span><span className="product-card__dot" /></div>
        <Link to={`/product/${product.id}`} className="product-card__title">{product.name}</Link>
        <p className="product-card__subtitle">{product.subtitle}</p>
        <div className="product-card__bottom">
          <div className="tag-row">{product.tags.slice(0, 2).map((tag) => <span key={tag}>{tag}</span>)}</div>
          <Link to={`/product/${product.id}`} className="text-link">Открыть <ArrowRight size={14} /></Link>
        </div>
      </div>
    </article>
  );
}

function HomePage() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("featured");

  const visibleProducts = useMemo(() => {
    let result = products.filter((product) => {
      const categoryMatch = activeCategory === "all" || product.categoryKey === activeCategory;
      const query = search.trim().toLowerCase();
      const searchMatch = !query || [product.name, product.subtitle, product.category, product.description, ...product.tags].join(" ").toLowerCase().includes(query);
      return categoryMatch && searchMatch;
    });
    if (sort === "name") result = [...result].sort((a, b) => a.name.localeCompare(b.name, "ru"));
    return result;
  }, [activeCategory, search, sort]);

  return (
    <>
      <section className="hero">
        <div className="hero__glow hero__glow--one" />
        <div className="hero__glow hero__glow--two" />
        <div className="container hero__inner">
          <div className="hero__copy">
            <div className="eyebrow"><span className="eyebrow__line" /> МАРКЕТПЛЕЙС ГОТОВЫХ РЕШЕНИЙ</div>
            <h1>Ваш следующий<br />проект начинается <em>здесь.</em></h1>
            <p className="hero__description">Готовые приложения, сайты и цифровые продукты для бизнеса. Выберите решение, изучите возможности и запустите свою идею быстрее.</p>
            <div className="hero__actions">
              <a className="button button--primary" href="#catalog">Смотреть каталог <ArrowRight size={17} /></a>
              <a className="hero__secondary" href="#how-it-works">Как это работает <ArrowUpRight size={16} /></a>
            </div>
            <div className="hero__trust">
              <span><ShieldCheck size={16} /> Передача исходных материалов</span>
              <span><BadgeCheck size={16} /> Решения под ваш бренд</span>
            </div>
          </div>
          <div className="hero__showcase">
            <div className="showcase-ring showcase-ring--outer" />
            <div className="showcase-ring showcase-ring--inner" />
            <div className="showcase-card showcase-card--main">
              <div className="showcase-card__top"><span>ПОДБОРКА НЕДЕЛИ</span><Sparkles size={15} /></div>
              <div className="showcase-card__stack">
                <div className="stack-item stack-item--roll"><span className="stack-item__icon">🍣</span><div><b>RolliGo</b><small>Доставка еды</small></div><ArrowUpRight size={15} /></div>
                <div className="stack-item stack-item--bloom"><span className="stack-item__icon">💐</span><div><b>Bloomly</b><small>Цветочный магазин</small></div><ArrowUpRight size={15} /></div>
                <div className="stack-item stack-item--site"><span className="stack-item__icon">✳</span><div><b>SiteCraft</b><small>Сайт для бизнеса</small></div><ArrowUpRight size={15} /></div>
              </div>
              <div className="showcase-card__foot"><span>Выберите идею</span><span className="showcase-dots"><i /><i /><i /></span></div>
            </div>
            <div className="floating-note floating-note--top"><span className="floating-note__icon"><PackageCheck size={17} /></span><div><b>Готово к адаптации</b><small>Под ваш бизнес</small></div></div>
            <div className="floating-note floating-note--bottom"><span className="floating-note__icon floating-note__icon--blue"><Layers3 size={17} /></span><div><b>Цифровые продукты</b><small>В одном месте</small></div></div>
          </div>
        </div>
        <div className="hero__bottom container">
          <span>ПРОДУКТЫ ДЛЯ ВАШЕГО БИЗНЕСА</span>
          <div className="hero__categories"><span><Smartphone size={14} /> Приложения</span><span><Globe2 size={14} /> Сайты</span><span><Code2 size={14} /> Цифровые решения</span></div>
        </div>
      </section>

      <main>
        <section className="catalog-section container" id="catalog">
          <div className="section-heading">
            <div>
              <div className="eyebrow"><span className="eyebrow__line" /> КАТАЛОГ</div>
              <h2>Найдите своё <em>решение.</em></h2>
              <p>Выбирайте готовый продукт и адаптируйте его под свои задачи.</p>
            </div>
            <div className="catalog-count"><b>{visibleProducts.length.toString().padStart(2, "0")}</b><span>продукта<br />в подборке</span></div>
          </div>

          <div className="catalog-toolbar">
            <div className="category-tabs" role="tablist" aria-label="Категории товаров">
              {categories.map(({ key, label, icon: Icon }) => (
                <button key={key} className={`category-tab ${activeCategory === key ? "category-tab--active" : ""}`} onClick={() => setActiveCategory(key)} role="tab" aria-selected={activeCategory === key}>
                  <Icon size={16} /> {label}
                </button>
              ))}
            </div>
            <div className="catalog-tools">
              <label className="search-box">
                <Search size={16} />
                <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Поиск продуктов..." aria-label="Поиск продуктов" />
                {search && <button onClick={() => setSearch("")} aria-label="Очистить поиск"><X size={14} /></button>}
              </label>
              <label className="sort-select"><span>Сортировка</span><select value={sort} onChange={(event) => setSort(event.target.value)} aria-label="Сортировка"><option value="featured">По подборке</option><option value="name">По названию</option></select><ChevronDown size={14} /></label>
            </div>
          </div>

          {visibleProducts.length > 0 ? (
            <div className="product-grid">{visibleProducts.map((product, index) => <ProductCard key={product.id} product={product} index={index} />)}</div>
          ) : (
            <div className="empty-state"><Search size={25} /><b>Ничего не найдено</b><p>Попробуйте изменить запрос или выбрать другую категорию.</p><button className="button button--light" onClick={() => { setSearch(""); setActiveCategory("all"); }}>Сбросить фильтры</button></div>
          )}
        </section>

        <section className="how-section" id="how-it-works">
          <div className="container">
            <div className="section-heading section-heading--center">
              <div className="eyebrow"><span className="eyebrow__line" /> ПРОСТОЙ ПРОЦЕСС</div>
              <h2>От выбора до <em>запуска.</em></h2>
              <p>Понятный путь к готовому цифровому продукту.</p>
            </div>
            <div className="steps-grid">
              <div className="step-card"><span className="step-card__number">01</span><div className="step-card__icon"><Search size={21} /></div><h3>Выберите продукт</h3><p>Изучите каталог, описание, возможности и визуальные материалы.</p></div>
              <div className="step-card"><span className="step-card__number">02</span><div className="step-card__icon"><MessageIcon /></div><h3>Обсудите детали</h3><p>Согласуйте комплектацию, адаптацию под бренд и условия передачи.</p></div>
              <div className="step-card"><span className="step-card__number">03</span><div className="step-card__icon"><PackageCheck size={21} /></div><h3>Получите решение</h3><p>Получите готовые материалы и информацию для дальнейшего запуска.</p></div>
            </div>
          </div>
        </section>

        <section className="about-strip container" id="about">
          <div className="about-strip__icon"><Sparkles size={22} /></div>
          <div><div className="eyebrow">TRADE MARKET</div><h2>Меньше времени на разработку.<br /><em>Больше — на развитие бизнеса.</em></h2></div>
          <p>Мы собираем готовые цифровые продукты, которые можно изучить, выбрать и адаптировать под свою задачу.</p>
        </section>
      </main>
      <Footer />
    </>
  );
}

function MessageIcon() {
  return <svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5Z" /></svg>;
}

function ProductPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = products.find((item) => item.id === id);
  const [copied, setCopied] = useState(false);

  if (!product) {
    return <div className="not-found container"><span>404</span><h1>Продукт не найден</h1><Link to="/" className="button button--primary">Вернуться в каталог <ArrowRight size={16} /></Link></div>;
  }

  const copyRequest = async () => {
    const text = `Здравствуйте! Меня заинтересовал продукт ${product.name} (${product.subtitle}). Расскажите, пожалуйста, о стоимости, комплектации и условиях передачи.`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.prompt("Скопируйте текст запроса:", text);
    }
  };

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.prompt("Скопируйте ссылку:", window.location.href);
    }
  };

  return (
    <>
      <main className="product-detail container">
        <button className="back-link" onClick={() => navigate(-1)}><ArrowLeft size={16} /> Назад</button>
        <div className="detail-top">
          <div className="detail-copy">
            <div className="breadcrumb"><Link to="/">Каталог</Link><span>/</span><span>{product.category}</span></div>
            <div className="eyebrow"><span className="eyebrow__line" /> {product.category.toUpperCase()}</div>
            <h1>{product.name}<span className="title-period">.</span></h1>
            <p className="detail-subtitle">{product.subtitle}</p>
            <div className="detail-tags">{product.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
            <div className="detail-price"><small>УСЛОВИЯ ПРИОБРЕТЕНИЯ</small><b>{product.price}</b><span>Финальная стоимость зависит от комплектации и необходимых доработок.</span></div>
            <div className="detail-actions">
              <button className="button button--primary" onClick={copyRequest}>{copied ? <Check size={17} /> : <Copy size={17} />}{copied ? "Скопировано" : "Скопировать запрос"}</button>
              <button className="button button--outline" onClick={copyLink}><ArrowUpRight size={17} /> Поделиться</button>
            </div>
          </div>
          <div className="detail-art"><ProductArtwork cover={product.cover} /></div>
        </div>

        <div className="detail-content">
          <section className="detail-main">
            <div className="detail-section">
              <div className="eyebrow"><span className="eyebrow__line" /> О ПРОДУКТЕ</div>
              <h2>Готовая основа<br /><em>для вашей идеи.</em></h2>
              <p className="detail-description">{product.description}</p>
            </div>
            <div className="detail-section">
              <div className="eyebrow"><span className="eyebrow__line" /> ВОЗМОЖНОСТИ</div>
              <h2>Что умеет <em>продукт.</em></h2>
              <div className="feature-list">{product.features.map((feature) => <div className="feature-item" key={feature}><span><Check size={15} /></span>{feature}</div>)}</div>
            </div>
            <div className="detail-section">
              <div className="eyebrow"><span className="eyebrow__line" /> ДЛЯ КОГО</div>
              <p className="detail-description">{product.idealFor}.</p>
            </div>
          </section>
          <aside className="detail-aside">
            <div className="included-card">
              <div className="included-card__icon"><PackageCheck size={20} /></div>
              <h3>Что входит в комплект</h3>
              <div className="included-list">{product.included.map((item) => <div key={item}><Check size={14} />{item}</div>)}</div>
              <div className="included-note"><ShieldCheck size={16} /><span>Состав и объём передачи фиксируются перед покупкой.</span></div>
            </div>
            <div className="aside-help"><div className="aside-help__icon"><Sparkles size={17} /></div><b>Нужна адаптация?</b><p>Обсудите фирменный стиль, дополнительные функции и подготовку продукта к запуску.</p><button onClick={copyRequest}>Подготовить запрос <ArrowUpRight size={14} /></button></div>
          </aside>
        </div>
        <div className="detail-more"><div><div className="eyebrow">ЕЩЁ В КАТАЛОГЕ</div><h2>Посмотрите другие <em>решения.</em></h2></div><Link to="/" className="text-link">Весь каталог <ArrowRight size={15} /></Link></div>
        <div className="product-grid product-grid--related">{products.filter((item) => item.id !== product.id).slice(0, 2).map((item, index) => <ProductCard key={item.id} product={item} index={index} />)}</div>
      </main>
      <Footer />
    </>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__top">
        <Link to="/" className="brand brand--footer"><span className="brand__mark"><Grid2X2 size={18} /></span><span className="brand__text">trade<span>.</span>market</span></Link>
        <p>Готовые цифровые продукты<br />для новых возможностей.</p>
        <a href="mailto:contact@trade-market.example" className="footer__mail">Связаться с нами <ArrowUpRight size={16} /></a>
      </div>
      <div className="container footer__bottom"><span>© {new Date().getFullYear()} Trade Market</span><span>Цифровые решения для вашего бизнеса</span><a href="#top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>Наверх ↑</a></div>
    </footer>
  );
}

function App() {
  return <HashRouter><Header /><Routes><Route path="/" element={<HomePage />} /><Route path="/product/:id" element={<ProductPage />} /><Route path="*" element={<HomePage />} /></Routes></HashRouter>;
}

export default App;

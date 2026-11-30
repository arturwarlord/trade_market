import { useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  BriefcaseBusiness,
  Check,
  ChevronDown,
  Code2,
  Copy,
  Flower2,
  Globe2,
  Grid2X2,
  Headphones,
  Layers3,
  LayoutTemplate,
  Menu,
  MessageCircle,
  Monitor,
  PackageCheck,
  Search,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Store,
  Truck,
  X,
  Zap,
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
  { key: "apps", label: "Мобильные приложения", icon: Smartphone },
  { key: "websites", label: "Готовые сайты", icon: Monitor },
  { key: "delivery", label: "Доставка и сервисы", icon: Truck },
  { key: "shops", label: "Интернет-магазины", icon: Store },
  { key: "business", label: "Бизнес-решения", icon: BriefcaseBusiness },
  { key: "marketplaces", label: "Маркетплейсы", icon: Layers3 },
  { key: "custom", label: "Под заказ", icon: Code2 },
];

function ProductArtwork({ cover, compact = false }: { cover: Product["cover"]; compact?: boolean }) {
  return (
    <div className={"artwork artwork--" + cover + (compact ? " artwork--compact" : "")}>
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

function Header({ search, setSearch }: { search: string; setSearch: (value: string) => void }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <header className="header">
      <div className="header__inner">
        <Link to="/" className="brand" onClick={() => setMenuOpen(false)} aria-label="Trade Market — главная">
          <span className="brand__mark"><ShoppingBag size={23} strokeWidth={1.8} /></span>
          <span className="brand__lockup">
            <span className="brand__text">Trade <span>Market</span></span>
            <small>Маркетплейс готовых решений</small>
          </span>
        </Link>
        <nav className={"nav " + (menuOpen ? "nav--open" : "")}>
          <Link className="nav__active" to="/" onClick={() => setMenuOpen(false)}>Главная</Link>
          <Link to="/#catalog" onClick={() => setMenuOpen(false)}>Каталог</Link>
          <Link to="/#categories" onClick={() => setMenuOpen(false)}>Категории <ChevronDown size={13} /></Link>
          <Link to="/#how-it-works" onClick={() => setMenuOpen(false)}>Как это работает</Link>
          <Link to="/#about" onClick={() => setMenuOpen(false)}>Поддержка</Link>
        </nav>
        <div className="header__tools">
          <label className="header-search">
            <Search size={16} />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              onFocus={() => navigate("/#catalog")}
              placeholder="Поиск продуктов..."
              aria-label="Поиск продуктов"
            />
            {search && <button type="button" onClick={() => setSearch("")} aria-label="Очистить поиск"><X size={14} /></button>}
          </label>
          <Link className="header-icon" to="/#catalog" aria-label="Каталог"><Grid2X2 size={18} /></Link>
          <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Закрыть меню" : "Открыть меню"}>
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
    </header>
  );
}

function HeroDevice({ variant }: { variant: "flower" | "food" | "site" }) {
  const content = {
    flower: { name: "Bloomly", caption: "Доставка цветов", icon: "✿", art: "💐" },
    food: { name: "RoliGo", caption: "Доставка еды и продуктов", icon: "♧", art: "🍣" },
    site: { name: "SiteCraft", caption: "Сайт под ключ", icon: "▱", art: "⌘" },
  }[variant];

  return (
    <div className={"hero-device hero-device--" + variant}>
      <div className="hero-device__frame">
        <div className="hero-device__notch" />
        <div className="hero-device__screen">
          <div className="hero-device__top"><span>{content.name}</span><span>•••</span></div>
          <div className="hero-device__icon">{content.icon}</div>
          <div className="hero-device__caption">{content.caption}</div>
          <div className="hero-device__art">{content.art}</div>
          <div className="hero-device__dots"><i /><i /><i /></div>
        </div>
      </div>
    </div>
  );
}

function ProductCard({ product, index }: { product: Product; index: number }) {
  const tags = product.id === "rolligo"
    ? ["Android", "iOS"]
    : product.id === "bloomly"
      ? ["Android", "iOS"]
      : ["Веб-сайт", "Адаптивный"];

  return (
    <article className={"product-card product-card--" + product.cover} style={{ animationDelay: (index * 70) + "ms" }}>
      <Link to={"/product/" + product.id} className="product-card__visual" aria-label={"Подробнее о продукте " + product.name}>
        <div className="product-card__copy">
          <div className="product-card__title-row">
            <span className="product-card__icon">
              {product.cover === "rolli" ? <Truck size={18} /> : product.cover === "bloom" ? <Flower2 size={18} /> : <Layers3 size={18} />}
            </span>
            <b>{product.name}</b>
          </div>
          <p>{product.subtitle}</p>
          <div className="product-card__tags">
            {tags.map((tag) => <span key={tag}>{tag}</span>)}
          </div>
          <div className="product-card__price">
            <strong>{product.price}</strong>
            <span>Подробнее <ArrowUpRight size={13} /></span>
          </div>
        </div>
        <div className="product-card__art">
          <ProductArtwork cover={product.cover} compact />
        </div>
      </Link>
    </article>
  );
}

function HomePage({ search, setSearch }: { search: string; setSearch: (value: string) => void }) {
  const [activeCategory, setActiveCategory] = useState("all");
  const [sort, setSort] = useState("featured");

  const visibleProducts = useMemo(() => {
    let result = products.filter((product) => {
      let categoryMatch = activeCategory === "all";
      if (activeCategory === "apps") categoryMatch = product.categoryKey === "apps";
      if (activeCategory === "websites") categoryMatch = product.categoryKey === "websites";
      if (activeCategory === "delivery") categoryMatch = product.id === "rolligo" || product.id === "bloomly";
      if (activeCategory === "business") categoryMatch = true;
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
        <div className="hero__ambient hero__ambient--one" />
        <div className="hero__ambient hero__ambient--two" />
        <div className="container hero__inner">
          <div className="hero__copy">
            <div className="hero__kicker"><Zap size={14} fill="currentColor" /> Готовые решения для бизнеса</div>
            <h1>Приложения и сайты<br /><span>под ключ</span></h1>
            <p className="hero__description">Покупайте готовые цифровые продукты: мобильные приложения, сайты, сервисы и проекты для быстрого запуска бизнеса.</p>
            <div className="hero__actions">
              <Link className="button button--primary" to="/#catalog"><ShoppingBag size={16} /> Перейти в каталог</Link>
              <Link className="button button--secondary" to="/#how-it-works"><span className="play-mark">▶</span> Как это работает</Link>
            </div>
          </div>
          <div className="hero__showcase" aria-label="Примеры готовых цифровых продуктов">
            <div className="hero__light hero__light--left" />
            <div className="hero__light hero__light--right" />
            <HeroDevice variant="flower" />
            <HeroDevice variant="food" />
            <HeroDevice variant="site" />
          </div>
        </div>
      </section>

      <main className="main-content">
        <section className="category-section container" id="categories">
          <div className="section-topline">
            <h2>Категории продуктов</h2>
            <Link to="/#catalog" className="section-link">Все категории <ArrowRight size={14} /></Link>
          </div>
          <div className="category-grid">
            {categories.map(({ key, label, icon: Icon }) => (
              <button
                key={key}
                className={"category-card " + (activeCategory === key ? "category-card--active" : "")}
                onClick={() => { setActiveCategory(key); document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" }); }}
                aria-pressed={activeCategory === key}
              >
                <Icon size={23} strokeWidth={1.8} />
                <span>{label}</span>
              </button>
            ))}
          </div>
        </section>

        <section className="products-section container" id="catalog">
          <div className="section-topline section-topline--products">
            <div>
              <h2>Популярные решения</h2>
              {search && <p className="filter-caption">Результаты поиска: «{search}»</p>}
            </div>
            <div className="products-heading-tools">
              <label className="sort-select"><span>Сортировать:</span><select value={sort} onChange={(event) => setSort(event.target.value)} aria-label="Сортировка"><option value="featured">Популярные</option><option value="name">По названию</option></select><ChevronDown size={13} /></label>
              <Link to="/#catalog" className="section-link">Смотреть все <ArrowRight size={14} /></Link>
            </div>
          </div>

          {visibleProducts.length > 0 ? (
            <div className="product-grid">{visibleProducts.map((product, index) => <ProductCard key={product.id} product={product} index={index} />)}</div>
          ) : (
            <div className="empty-state">
              <Search size={25} />
              <b>{search ? "Ничего не найдено" : "В этой категории пока нет продуктов"}</b>
              <p>{search ? "Попробуйте изменить поисковый запрос." : "Скоро здесь появятся новые готовые решения."}</p>
              <button className="button button--secondary" onClick={() => { setSearch(""); setActiveCategory("all"); }}>Показать все продукты</button>
            </div>
          )}
        </section>

        <section className="benefits-section container" aria-label="Преимущества Trade Market">
          <div className="benefit-item"><RocketIcon /><div><b>Быстрый запуск</b><span>Готовая основа для проекта</span></div></div>
          <div className="benefit-item"><Code2 size={28} /><div><b>Исходный код</b><span>Передача исходных материалов</span></div></div>
          <div className="benefit-item"><Layers3 size={29} /><div><b>Лёгкая адаптация</b><span>Под ваш бренд и задачи</span></div></div>
          <div className="benefit-item"><Headphones size={29} /><div><b>Помощь с запуском</b><span>Информация на всех этапах</span></div></div>
        </section>

        <section className="how-section" id="how-it-works">
          <div className="container">
            <div className="section-heading section-heading--center">
              <div className="section-kicker">ПРОСТОЙ ПРОЦЕСС</div>
              <h2>От выбора до <em>запуска.</em></h2>
              <p>Понятный путь к готовому цифровому продукту.</p>
            </div>
            <div className="steps-grid">
              <div className="step-card"><span className="step-card__number">01</span><div className="step-card__icon"><Search size={21} /></div><h3>Выберите продукт</h3><p>Изучите каталог, описание, возможности и визуальные материалы.</p></div>
              <div className="step-card"><span className="step-card__number">02</span><div className="step-card__icon"><MessageCircle size={21} /></div><h3>Обсудите детали</h3><p>Согласуйте комплектацию, адаптацию под бренд и условия передачи.</p></div>
              <div className="step-card"><span className="step-card__number">03</span><div className="step-card__icon"><PackageCheck size={21} /></div><h3>Получите решение</h3><p>Получите готовые материалы и информацию для дальнейшего запуска.</p></div>
            </div>
          </div>
        </section>

        <section className="about-strip container" id="about">
          <div className="about-strip__icon"><Sparkles size={22} /></div>
          <div><div className="section-kicker">TRADE MARKET</div><h2>Меньше времени на разработку.<br /><em>Больше — на развитие бизнеса.</em></h2></div>
          <p>Мы собираем готовые цифровые продукты, которые можно изучить, выбрать и адаптировать под свою задачу.</p>
        </section>
      </main>
      <Footer />
    </>
  );
}

function RocketIcon() {
  return <svg viewBox="0 0 28 28" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M15.5 3.5c4.5-.5 7.5-.5 9 .5 1 1.5 1 4.5.5 9l-8.5 8.5-9-9z" /><path d="M7.5 12.5 3 14l-1 7 7-1 1.5-4.5M15 8.5h.01M4 24l5-5" /><circle cx="17.5" cy="9.5" r="2" /></svg>;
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
    const requestText = "Здравствуйте! Меня заинтересовал продукт " + product.name + " (" + product.subtitle + "). Расскажите, пожалуйста, о стоимости, комплектации и условиях передачи.";
    try {
      await navigator.clipboard.writeText(requestText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.prompt("Скопируйте текст запроса:", requestText);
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
            <div className="detail-kicker">{product.category.toUpperCase()}</div>
            <h1>{product.name}<span className="title-period">.</span></h1>
            <p className="detail-subtitle">{product.subtitle}</p>
            <div className="detail-tags">{product.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
            <div className="detail-price"><small>УСЛОВИЯ ПРИОБРЕТЕНИЯ</small><b>{product.price}</b><span>Финальная стоимость зависит от комплектации и необходимых доработок.</span></div>
            <div className="detail-actions">
              <button className="button button--primary" onClick={copyRequest}>{copied ? <Check size={17} /> : <Copy size={17} />}{copied ? "Скопировано" : "Скопировать запрос"}</button>
              <button className="button button--secondary" onClick={copyLink}><ArrowUpRight size={17} /> Поделиться</button>
            </div>
          </div>
          <div className="detail-art"><ProductArtwork cover={product.cover} /></div>
        </div>

        <div className="detail-content">
          <section className="detail-main">
            <div className="detail-section">
              <div className="detail-kicker">О ПРОДУКТЕ</div>
              <h2>Готовая основа<br /><em>для вашей идеи.</em></h2>
              <p className="detail-description">{product.description}</p>
            </div>
            <div className="detail-section">
              <div className="detail-kicker">ВОЗМОЖНОСТИ</div>
              <h2>Что умеет <em>продукт.</em></h2>
              <div className="feature-list">{product.features.map((feature) => <div className="feature-item" key={feature}><span><Check size={15} /></span>{feature}</div>)}</div>
            </div>
            <div className="detail-section">
              <div className="detail-kicker">ДЛЯ КОГО</div>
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
        <div className="detail-more"><div><div className="detail-kicker">ЕЩЁ В КАТАЛОГЕ</div><h2>Посмотрите другие <em>решения.</em></h2></div><Link to="/" className="section-link">Весь каталог <ArrowRight size={15} /></Link></div>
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
        <Link to="/" className="brand brand--footer"><span className="brand__mark"><ShoppingBag size={21} /></span><span className="brand__lockup"><span className="brand__text">Trade <span>Market</span></span><small>Маркетплейс готовых решений</small></span></Link>
        <p>Готовые цифровые продукты<br />для новых возможностей.</p>
        <Link to="/#catalog" className="footer__mail">Смотреть каталог <ArrowUpRight size={16} /></Link>
      </div>
      <div className="container footer__bottom"><span>© {new Date().getFullYear()} Trade Market</span><span>Цифровые решения для вашего бизнеса</span><button className="footer__to-top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>Наверх ↑</button></div>
    </footer>
  );
}

function AppShell() {
  const [search, setSearch] = useState("");
  return (
    <>
      <Header search={search} setSearch={setSearch} />
      <Routes>
        <Route path="/" element={<HomePage search={search} setSearch={setSearch} />} />
        <Route path="/product/:id" element={<ProductPage />} />
        <Route path="*" element={<HomePage search={search} setSearch={setSearch} />} />
      </Routes>
    </>
  );
}

function App() {
  return <HashRouter><AppShell /></HashRouter>;
}

export default App;

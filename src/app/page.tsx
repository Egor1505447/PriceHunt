"use client";

import { useMemo, useState } from "react";
import { Search, MapPin, Moon, Sun, Heart, Truck, TrendingDown, ShieldCheck, Star, ChevronRight } from "lucide-react";

type Offer = { shop: string; price: number; delivery: number };
type Product = { id: string; name: string; category: string; brand: string; image: string; rating: number; offers: Offer[] };
const categories = ["Смартфоны", "Компьютеры", "Наушники", "Бытовая техника", "Дом и интерьер", "Спорт", "Красота"];
const products: Product[] = [
 {id:"iphone15",name:"Apple iPhone 15, 128 ГБ",category:"Смартфоны",brand:"Apple",image:"https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=700",rating:4.8,offers:[{shop:"iStore",price:2199,delivery:0},{shop:"21vek",price:2249,delivery:9},{shop:"Techno.by",price:2179,delivery:35}]},
 {id:"s24",name:"Samsung Galaxy S24, 256 ГБ",category:"Смартфоны",brand:"Samsung",image:"https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=700",rating:4.7,offers:[{shop:"M.Video",price:2399,delivery:0},{shop:"21vek",price:2350,delivery:19},{shop:"5 элемент",price:2449,delivery:0}]},
 {id:"sony",name:"Sony WH-1000XM5",category:"Наушники",brand:"Sony",image:"https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=700",rating:4.9,offers:[{shop:"Audio.by",price:899,delivery:0},{shop:"21vek",price:929,delivery:10},{shop:"Shop.by",price:875,delivery:39}]},
 {id:"mac",name:"Apple MacBook Air 13″ M3",category:"Компьютеры",brand:"Apple",image:"https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=700",rating:4.9,offers:[{shop:"iStore",price:3799,delivery:0},{shop:"21vek",price:3850,delivery:15},{shop:"Techno.by",price:3749,delivery:49}]},
 {id:"dyson",name:"Dyson V8 Absolute",category:"Бытовая техника",brand:"Dyson",image:"https://images.unsplash.com/photo-1558317374-067fb5f30001?w=700",rating:4.6,offers:[{shop:"5 элемент",price:1399,delivery:0},{shop:"21vek",price:1429,delivery:12}]},
 {id:"nike",name:"Nike Pegasus 41",category:"Спорт",brand:"Nike",image:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700",rating:4.7,offers:[{shop:"Sportmaster",price:429,delivery:0},{shop:"RunLab",price:399,delivery:25}]}
];
const total = (p: Product) => Math.min(...p.offers.map(o => o.price + o.delivery));
const money = (n: number) => new Intl.NumberFormat("ru-RU").format(n) + " BYN";

export default function Home() {
 const [city,setCity] = useState("");
 const [query,setQuery] = useState("");
 const [category,setCategory] = useState("Все товары");
 const [sort,setSort] = useState("best");
 const [free,setFree] = useState(false);
 const [dark,setDark] = useState(false);
 const [favorites,setFavorites] = useState<string[]>([]);
 const [selected,setSelected] = useState<Product|null>(null);
 const [cityDialog,setCityDialog] = useState(true);
 const list = useMemo(() => products.filter(p =>
   (category === "Все товары" || p.category === category) &&
   p.name.toLowerCase().includes(query.toLowerCase()) &&
   (!free || p.offers.some(o => o.delivery === 0))
 ).sort((a,b) => sort === "popular" ? b.rating-a.rating : sort === "price" ? Math.min(...a.offers.map(o=>o.price))-Math.min(...b.offers.map(o=>o.price)) : total(a)-total(b)),[query,category,sort,free]);
 const cities = ["Минск","Брест","Витебск","Гомель","Гродно","Могилёв","Барановичи","Борисов"];
 return <main className={dark?"app dark":"app"}>
  <header><a className="logo" href="#">↘ price<span>hunt</span></a><nav><a href="#catalog">Каталог</a><a href="#about">О проекте</a></nav><div className="head-actions"><button onClick={()=>setCityDialog(true)}><MapPin size={16}/>{city||"Выбрать город"}</button><button className="icon-btn" onClick={()=>setDark(!dark)}>{dark?<Sun/>:<Moon/>}</button></div></header>
  <section className="hero"><div><label>УМНЫЙ ПОИСК ПО МАГАЗИНАМ</label><h1>Покупай умнее.<br/><em>Плати меньше.</em></h1><p>Сравниваем цены и доставку, чтобы ты видел настоящую выгоду — в одном месте.</p><div className="search"><Search/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Найти смартфон, ноутбук, наушники..."/></div><small>Выбери город, чтобы сравнить стоимость с доставкой.</small></div><div className="visual"><div className="visual-card"><span>PRICEHUNT PICK</span><div className="visual-mark">✦</div><b>Выгодная покупка</b><strong>от 899 BYN</strong><small>Цена уже с доставкой</small></div></div></section>
  <section className="perks" id="about"><div><TrendingDown/><b>Реальная выгода</b><small>Цена + доставка</small></div><div><Truck/><b>По твоему городу</b><small>Регион влияет на доставку</small></div><div><ShieldCheck/><b>Прозрачное сравнение</b><small>Магазины в одном месте</small></div></section>
  <section className="section"><label>КАТЕГОРИИ</label><h2>Что ищем сегодня?</h2><div className="categories"><button className={category==="Все товары"?"active":""} onClick={()=>setCategory("Все товары")}>Все товары</button>{categories.map(c=><button key={c} className={category===c?"active":""} onClick={()=>setCategory(c)}>{c}</button>)}</div></section>
  <section className="section" id="catalog"><div className="section-head"><div><label>ЕДИНЫЙ КАТАЛОГ</label><h2>Находки для тебя</h2><p>Один товар — предложения всех магазинов в одной карточке.</p></div><span>{list.length} товаров</span></div><div className="filters"><select value={sort} onChange={e=>setSort(e.target.value)}><option value="best">Сначала выгоднее с доставкой</option><option value="price">Сначала дешевле</option><option value="popular">Сначала популярные</option></select><label className="check"><input type="checkbox" checked={free} onChange={e=>setFree(e.target.checked)}/> Бесплатная доставка</label></div><div className="grid">{list.map(p=><article className="product" key={p.id}><div className="photo"><img src={p.image} alt={p.name}/><button className="heart" onClick={()=>setFavorites(v=>v.includes(p.id)?v.filter(x=>x!==p.id):[...v,p.id])}><Heart fill={favorites.includes(p.id)?"currentColor":"none"}/></button></div><div className="product-body"><div className="meta">{p.brand}<span><Star size={13} fill="currentColor"/> {p.rating}</span></div><h3>{p.name}</h3><strong className="price">{money(total(p))}</strong><small className="muted">с доставкой · от {money(Math.min(...p.offers.map(o=>o.price)))}</small><button className="compare" onClick={()=>setSelected(p)}>Сравнить {p.offers.length} магазина <ChevronRight size={16}/></button></div></article>)}</div>{!list.length&&<p>Ничего не найдено.</p>}</section>
  <footer><b>↘ price<span>hunt</span></b><small>© 2026 PriceHunt · Цены демонстрационные</small></footer>
  {cityDialog&&<div className="overlay"><div className="dialog"><label>ВАШ РЕГИОН</label><h2>Выбери город</h2><p>Город обязателен для корректного сравнения доставки.</p><div className="cities">{cities.map(c=><button key={c} onClick={()=>{setCity(c);setCityDialog(false)}}>{c}</button>)}</div></div></div>}
  {selected&&<div className="overlay" onClick={()=>setSelected(null)}><div className="dialog offers" onClick={e=>e.stopPropagation()}><button className="close" onClick={()=>setSelected(null)}>×</button><label>{selected.category} · {selected.brand}</label><h2>{selected.name}</h2><h3>Предложения магазинов</h3>{[...selected.offers].sort((a,b)=>a.price+a.delivery-b.price-b.delivery).map(o=><div className="offer" key={o.shop}><div><b>{o.shop}</b><small>Доставка: {o.delivery?money(o.delivery):"бесплатно"}</small></div><strong>{money(o.price+o.delivery)}</strong></div>)}<small className="muted">Данные демонстрационные.</small></div></div>}
 </main>;
}

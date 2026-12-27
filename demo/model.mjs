// Demonstration prices and descriptions; dish photos are the original project's assets.
const data = [
['Пицца','Маргарита',430,0,'пицца/margarita.jpg','Томатный соус, моцарелла и свежий базилик.'],
['Пицца','Четыре сезона',590,10,'пицца/4sezona.jpeg','Четыре вкуса на тонком итальянском тесте.'],
['Пицца','Ветчина и грибы',520,0,'пицца/vetchina_gribi.jpg','Нежная ветчина, грибы и расплавленный сыр.'],
['Пицца','Фокачча',240,0,'пицца/Fokacha.jpg','Ароматная итальянская лепёшка с травами.'],
['Пицца','Фокачча по-неаполитански',290,0,'пицца/4-Fokacha_neapolitanskaya.jpg','Традиционная лепёшка в неаполитанском стиле.'],
['Паста','Карбонара',490,0,'pasta/carbonara.jpg','Классическая паста со сливочным соусом.'],
['Паста','Болоньезе',510,10,'pasta/bolonieze.jpg','Паста с насыщенным мясным соусом.'],
['Паста','Аматричана',470,0,'pasta/amatrichana.jpg','Паста с томатным соусом и пикантными специями.'],
['Паста','Путтанеска',450,0,'pasta/puttaneska.jpg','Итальянские томаты, маслины и травы.'],
['Паста','Паста с томатами',390,0,'pasta/pasta_s_tomatami.jpg','Свежие томаты и ароматный базилик.'],
['Салаты','Цезарь с курицей',410,0,'salats/chezar_s_kuritsey.jpg','Листья салата, курица, сыр и хрустящие сухарики.'],
['Салаты','Цезарь с креветками',530,10,'salats/chezar_s_krevetcami.jpg','Сочные креветки, салат и фирменный соус.'],
['Салаты','Греческий',350,0,'salats/grecheskiy.jpg','Помидоры, огурцы, оливки и сыр.'],
['Салаты','Нисуаз',490,0,'salats/nisuaz.jpg','Тунец, овощи и пряная заправка.'],
['Салаты','Салат с лососем',540,0,'salats/s_lososem.jpg','Лосось с нежной зеленью.'],
['Салаты','Свежие овощи',280,0,'salats/fresh_vagetables.jpeg','Сезонные овощи и зелень.'],
['Супы','Минестроне',290,0,'soup/minestrone.jpg','Традиционный итальянский овощной суп.'],
['Горячее','Дорадо',690,0,'goryachee/dorado.jpeg','Запечённая рыба с ароматными травами.'],
['Горячее','Лосось',710,10,'goryachee/losos.jpg','Нежное филе лосося с гарниром.'],
['Горячее','Филе говядины',850,0,'goryachee/file_govyadini.jpg','Говядина, приготовленная до сочности.'],
['Горячее','Сальтимбокка',620,0,'goryachee/saltimbocca.jpg','Итальянское горячее блюдо с травами.'],
['Горячее','Шницель',430,0,'goryachee/shitchel.jpg','Золотистый шницель.'],
['Ризотто','Ризотто',450,0,'rizotto/riz.jpg','Кремовый рис в итальянском стиле.'],
['Закуски','Капрезе',360,0,'zakusky_k_vinu/capreze.jpg','Моцарелла, томаты и базилик.'],
['Закуски','Брускетта',280,0,'zakusky_k_vinu/bruscketta.jpg','Хрустящий хлеб с ароматной начинкой.'],
['Закуски','Сырная тарелка',590,10,'zakusky_dlya_dvoih/cheese.jpg','Ассорти сыров для двоих.'],
['Закуски','Итальянский сет',740,0,'zakusky_dlya_dvoih/italian_set.jpg','Набор закусок для совместной трапезы.'],
['Закуски','Оливки',190,0,'zakusky_k_vinu/olivky.png','Оливки с ароматными травами.'],
['Гарниры','Картофельное пюре',190,0,'garnir/pure.jpg','Нежный картофельный гарнир.'],
['Гарниры','Запечённый картофель',210,0,'garnir/zapechenniy_cartofel.jpg','Румяный картофель с травами.'],
['Бизнес-ланч','Ланч № 1',470,0,'lunch/lunch_1.jpg','Комплексный обед в итальянском стиле.'],
['Бизнес-ланч','Ланч № 2',490,0,'lunch/lunch_2.jpg','Сытный обед из нескольких блюд.'],
['Десерты','Чизкейк',290,0,'deserts/chizkeyc.png','Нежный сливочный десерт.'],
['Десерты','Наполеон',280,10,'deserts/napoleon.jpg','Слоёный десерт с кремом.'],
['Десерты','Десерт дня',270,0,'deserts/desserts3.jpg','Сладкое дополнение к итальянскому кофе.'],
['Кофе и чай','Эспрессо',120,0,'coffee/espresso.jpg','Крепкий итальянский кофе.'],
['Кофе и чай','Ристретто',130,0,'coffee/ristretto.jpg','Насыщенный кофе маленького объёма.'],
['Кофе и чай','Капучино',190,0,'coffee/i.jpg','Эспрессо с нежной молочной пеной.'],
['Кофе и чай','Чай',150,0,'chay/i.jpg','Чай к десертам и закускам.']
];
export const dishes=data.map(([category,name,price,discount,image,description],i)=>({id:i+1,category,name,price,discount,image,description}));
export const categories=['Все блюда',...new Set(dishes.map(d=>d.category))];
export const cents=d=>Math.round(d.price*100*(100-d.discount)/100);
export const byId=id=>dishes.find(d=>d.id===Number(id));
export function filter({category='Все блюда',query='',sale=false,sort='default'}={}) {query=query.trim().toLocaleLowerCase('ru');let result=dishes.filter(d=>(category==='Все блюда'||d.category===category)&&(!sale||d.discount>0)&&(!query||[d.name,d.description,d.category].some(v=>v.toLocaleLowerCase('ru').includes(query))));if(sort==='price')result.sort((a,b)=>cents(a)-cents(b));if(sort==='-price')result.sort((a,b)=>cents(b)-cents(a));return result}
export function normalize(raw){let result={};for(const [id,n] of Object.entries(raw??{}))if(byId(id)&&Number.isSafeInteger(n)&&n>0&&n<=99)result[id]=n;return result}
export function update(cart,id,delta){if(!byId(id)||!Number.isInteger(delta))return normalize(cart);let c=normalize(cart);let n=Math.min(99,Math.max(0,(c[id]||0)+delta));if(n)c[id]=n;else delete c[id];return c}
export const cartRows=cart=>Object.entries(normalize(cart)).map(([id,quantity])=>({dish:byId(id),quantity}));
export const summary=cart=>cartRows(cart).reduce((s,r)=>({count:s.count+r.quantity,total:s.total+cents(r.dish)*r.quantity}),{count:0,total:0});
export function load(storage){try{return normalize(JSON.parse(storage.getItem('little-italy-demo-cart')??'{}'))}catch{return {}}}
export function save(storage,cart){try{storage.setItem('little-italy-demo-cart',JSON.stringify(normalize(cart)))}catch{}}
export function validateReservation(date,time,guests,today){if(typeof date!=='string'||date<today||!/^\d{4}-\d{2}-\d{2}$/.test(date)||typeof time!=='string'||!/^([01]\d|2[0-3]):[0-5]\d$/.test(time)||time<'10:00'||time>'22:00'||!Number.isInteger(Number(guests))||Number(guests)<1||Number(guests)>8)throw Error('Выберите будущую дату, время с 10:00 до 22:00 и число гостей от 1 до 8.');return {date,time,guests:Number(guests)}}
export function checkout(cart,delivery,payment,address){let totals=summary(cart);if(!totals.count)throw Error('Корзина пуста.');if(!['cafe','delivery'].includes(delivery)||!['card','on_get'].includes(payment)||delivery==='delivery'&&!String(address??'').trim())throw Error('Заполните параметры заказа.');return {...totals,delivery,payment}}

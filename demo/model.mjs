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
['Кофе и чай','Чай',150,0,'chay/i.jpg','Чай к десертам и закускам.'],
["Супы","Томатный суп с базиликом",310,0,"illustrations/tomato-soup.svg","Густой суп из томатов и пряных трав."],
["Супы","Крем-суп из шампиньонов",330,0,"illustrations/mushroom-soup.svg","Нежный сливочный суп с грибами."],
["Супы","Куриный суп с пастой",290,0,"illustrations/chicken-soup.svg","Лёгкий бульон, курица и мелкая паста."],
["Гарниры","Овощи гриль",270,0,"illustrations/grill-veg.svg","Цукини, перец и баклажан на гриле."],
["Гарниры","Рис с травами",210,0,"illustrations/herb-rice.svg","Рассыпчатый рис с итальянскими травами."],
["Ризотто","Ризотто с грибами",520,0,"illustrations/mushroom-risotto.svg","Кремовый рис, шампиньоны и пармезан."],
["Ризотто","Ризотто с креветками",650,10,"illustrations/shrimp-risotto.svg","Рис с креветками, лимоном и зеленью."],
["Ризотто","Ризотто с тыквой",480,0,"illustrations/pumpkin-risotto.svg","Сливочное ризотто с запечённой тыквой."],
["Бизнес-ланч","Ланч № 3 — итальянский",540,0,"illustrations/lunch-3.svg","Суп минестроне, паста и салат."],
["Бизнес-ланч","Ланч № 4 — лёгкий",490,0,"illustrations/lunch-4.svg","Суп, овощи гриль и рис с травами."],
["Десерты","Тирамису",340,0,"illustrations/tiramisu.svg","Итальянский десерт с маскарпоне, кофе и какао."],
["Десерты","Панна-котта",320,0,"illustrations/panna-cotta.svg","Сливочный десерт с ягодным соусом."]
];
export const dishes=data.map(([category,name,price,discount,image,description],i)=>({id:i+1,category,name,price,discount,image,description}));
export const categories=['Все блюда',...new Set(dishes.map(d=>d.category))];
export const cents=d=>Math.round(d.price*100*(100-d.discount)/100);
export const byId=id=>dishes.find(d=>d.id===Number(id));
export const MAX_QUANTITY=99;
const normalizedText=value=>String(value??'').trim().toLocaleLowerCase('ru').replaceAll('ё','е');
export function filter({category='Все блюда',query='',sale=false,sort='default'}={}) {query=normalizedText(query);let result=dishes.filter(d=>(category==='Все блюда'||d.category===category)&&(!sale||d.discount>0)&&(!query||[d.name,d.description,d.category].some(v=>normalizedText(v).includes(query))));if(sort==='price')result.sort((a,b)=>cents(a)-cents(b));if(sort==='-price')result.sort((a,b)=>cents(b)-cents(a));return result}
export function normalize(raw){let result={};for(const [id,n] of Object.entries(raw??{}))if(String(Number(id))===id&&byId(id)&&Number.isSafeInteger(n)&&n>0&&n<=MAX_QUANTITY)result[id]=n;return result}
export function update(cart,id,delta){if(!byId(id)||!Number.isSafeInteger(delta))return normalize(cart);id=Number(id);let c=normalize(cart);let n=Math.min(MAX_QUANTITY,Math.max(0,(c[id]||0)+delta));if(n)c[id]=n;else delete c[id];return c}
export const cartRows=cart=>Object.entries(normalize(cart)).map(([id,quantity])=>({dish:byId(id),quantity}));
export const summary=cart=>cartRows(cart).reduce((s,r)=>({count:s.count+r.quantity,total:s.total+cents(r.dish)*r.quantity}),{count:0,total:0});
export function load(storage){try{return normalize(JSON.parse(storage.getItem('little-italy-demo-cart')??'{}'))}catch{return {}}}
export function save(storage,cart){try{storage.setItem('little-italy-demo-cart',JSON.stringify(normalize(cart)));return true}catch{return false}}
const validCalendarDate=value=>{if(typeof value!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(value))return false;const d=new Date(value+'T00:00:00Z');return !Number.isNaN(d.getTime())&&d.toISOString().slice(0,10)===value};
export function validateReservation(date,time,guests,today,now='00:00'){if(!validCalendarDate(date)||date<today||typeof time!=='string'||!/^([01]\d|2[0-3]):[0-5]\d$/.test(time)||time<'10:00'||time>'22:00'||(date===today&&time<=now)||!Number.isInteger(Number(guests))||Number(guests)<1||Number(guests)>8)throw Error('Выберите будущую дату и время работы кафе (10:00–22:00), от 1 до 8 гостей.');return {date,time,guests:Number(guests)}}
export function checkout(cart,delivery,payment,address){let totals=summary(cart);if(!totals.count)throw Error('Корзина пуста.');if(!['cafe','delivery'].includes(delivery)||!['card','on_get'].includes(payment)||delivery==='delivery'&&!String(address??'').trim())throw Error('Заполните параметры заказа.');return {...totals,delivery,payment}}


export function bookingConfirmation(details,today,now,number){
 const r=validateReservation(details.date,details.time,details.guests,today,now);
 const firstName=String(details.firstName??'').trim(),lastName=String(details.lastName??'').trim(),middleName=String(details.middleName??'').trim();
 if(!firstName||!lastName||[firstName,lastName,middleName].some(v=>v.length>60))throw Error('Введите тестовые фамилию и имя, отчество — при наличии.');
 const contact=String(details.contact??'').trim();if(details.kind==='phone'){const digits=contact.replace(/\D/g,'');if(!/^\+?[\d\s()\-]+$/.test(contact)||digits.length<10||digits.length>15)throw Error('Введите тестовый телефон: от 10 до 15 цифр.')}else if(details.kind==='email'){if(contact.length>254||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact))throw Error('Введите тестовый адрес электронной почты.')}else throw Error('Выберите способ подтверждения.');
 return{number,fullName:[lastName,firstName,middleName].filter(Boolean).join(' '),contact,...r};
}
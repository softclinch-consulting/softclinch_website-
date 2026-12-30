export const categories = ['Fruits & Vegetables','Dairy & Eggs','Bakery','Staples','Snacks','Beverages','Personal Care','Household']
export const stages = [['Shop your daily','essentials.'],['Thousands of','fresh products.'],['Fast billing,','live stock.'],['Packed and dispatched','in minutes.'],['Track your','rider live.'],['Delivered','✓']]
export const milestones = ['Shop','Discover','Bill','Pack','Track','Delivered']
export const boundaries = [0,.15,.35,.55,.7,.85]
export const statuses = ['Order placed','Packed','Out for delivery','Delivered']
export const money = (n:number) => `₹${Math.round(n).toLocaleString('en-IN')}`
type Seed = [string,number,string,number,number,number]
const seeds: Seed[] = [
  ['Hass Avocados',0,'2 pcs',149,199,8],['Fresh Strawberries',0,'250 g',129,179,9],['Farm Fresh Brown Eggs',1,'6 pcs',89,110,10],['Fresh Broccoli',0,'1 pc',65,85,11],['Fresh Blueberries',0,'125 g',199,249,12],['Organic Bananas',0,'6 pcs',59,75,13],['Vine Tomatoes',0,'500 g',48,60,14],['Aged Cheddar',1,'200 g',229,279,15],
  ['Seasonal Greens Basket',0,'500 g',140,169,0],['Baby Spinach',0,'200 g',42,55,0],['Fresh Carrots',0,'500 g',46,55,0],['Whole Milk',1,'500 ml',34,38,1],['Greek Yogurt',1,'200 g',99,115,1],['Unsalted Butter',1,'100 g',72,79,15],['Sourdough Loaf',2,'400 g',189,210,2],['Whole Wheat Bread',2,'400 g',55,65,2],['Seeded Multigrain Loaf',2,'400 g',119,135,2],['Rustic Dinner Rolls',2,'4 pcs',89,99,2],['Country Rye Bread',2,'400 g',145,160,2],['Aged Basmati Rice',3,'1 kg',165,210,3],['Brown Rice',3,'1 kg',124,149,3],['Red Lentils',3,'500 g',88,105,3],['Whole Wheat Flour',3,'1 kg',72,85,3],['Rolled Oats',3,'500 g',125,159,3],
  ['Sea Salt Potato Chips',4,'100 g',59,70,4],['Roasted Makhana',4,'80 g',119,149,4],['Kettle-Cooked Chips',4,'100 g',79,95,4],['Roasted Banana Chips',4,'150 g',86,105,4],['Cold-Pressed Orange Juice',5,'250 ml',95,119,5],['Sparkling Lemon Water',5,'330 ml',49,59,5],['Sugar-free Iced Tea',5,'250 ml',72,89,5],['Carrot & Orange Juice',5,'250 ml',105,129,5],['Oat Milk',5,'1 L',199,239,1],['Gentle Hand Wash',6,'250 ml',115,149,6],['Aloe Body Wash',6,'300 ml',169,199,6],['Unscented Bar Soap',6,'100 g',59,75,6],['Botanical Shampoo',6,'250 ml',215,249,6],['Kitchen Surface Spray',7,'500 ml',149,179,7],['Plant-Based Dish Liquid',7,'500 ml',119,145,7],['Scrub Sponge Set',7,'3 pcs',79,99,7],
]
export const products = seeds.map(([name, category, pack, price, mrp, image],id) => ({
  id,name,category,pack,price,mrp,image,discount:Math.round((mrp-price)/mrp*100),
  rating: +(4.2 + (7-id%8)*.1).toFixed(1), reviews:48 + (id*31)%245, stock:id%11===9?0:id%7===4?4:24-id%9,
  maker:['Market Select','Daily Harvest','Pantry Goods'][id%3],
  tags:[...(category===0||id%5===0?['Organic']:[]),...([0,3,4,5].includes(category)&&id!==32?['Vegan']:[]),...(id%4===0||id===30?['Sugar-free']:[])],
}))
export type Product = typeof products[number]
export type Line = {id:number; variant:number; qty:number; sub:string}
export type Order = {id:string; lines:Line[]; total:number; date:number; address:string; slot:string; payment:string; status:number; rider:string}
export const keyFor = (id:number,variant:number) => `${id}:${variant}`
export const packName = (p:Product,v:number) => v ? `2 × ${p.pack}` : p.pack
export const unitPrice = (p:Product,v:number) => v ? Math.round(p.price*1.9) : p.price
export const initialOrder:Order = {id:'FC-1048',lines:[{id:0,variant:0,qty:1,sub:'Replace with similar'},{id:2,variant:0,qty:1,sub:'Replace with similar'}],total:278,date:Date.now()-86400000*3,address:'24, Garden View, Indiranagar, Bengaluru',slot:'Express · 30–45 min',payment:'Cash on delivery',status:3,rider:'Arjun M.'}

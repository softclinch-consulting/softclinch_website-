export type Variant = { size: string; adjustment: number }
export type Product = {
  id: string; name: string; image: string; category: string; tags: string[]; original: number; price: number; stock: number;
  colors: { name: string; hex: string; image?: string }[]; variants: Variant[]; label: string; material: string; fit: string; description: string
}
export type Line = { id: string; size: string; color: string; quantity: number }
export type Profile = { name: string; email: string }
export type Address = { name: string; email: string; phone: string; street: string; city: string; region: string; pin: string }
export type Order = {
  id: string; date: string; address: Address; status: string; payment: string; delivery: string; total: number; subtotal: number; fee: number; discount: number;
  items: (Line & { name: string; image: string; price: number; original: number })[]; returnStatus?: string
}
export type Coupon = { code: string; percent: number }
export const categories = ['New Arrivals', 'Best Sellers', 'Shirts', 'T-Shirts', 'Trousers', 'Pants', 'Jeans', 'Cargo Pants', 'Jackets', 'Formal Wear', 'Co-ord Sets', 'Ethnic Wear', 'Perfumes', 'Footwear', 'Accessories']
export const slug = (text: string) => text.toLowerCase().replaceAll(' ', '-')
export const money = (value: number) => `₹${Math.round(value).toLocaleString('en-IN')}`
export const pricing = (p: Product, size?: string) => {
  const adjustment = p.variants.find(v => v.size === size)?.adjustment ?? 0
  const original = Math.max(0, p.original + adjustment), price = Math.max(0, p.price + adjustment)
  return { original, price, off: original ? Math.max(0, Math.round((original - price) / original * 100)) : 0 }
}
const product = (id: string, name: string, category: string, original: number, price: number, color: string, hex: string, label: string, sizes: string[], material: string, fit: string, description: string, tags: string[] = []): Product => ({
  id, name, category, original, price, tags, image: `/products/${id}.jpeg`, stock: 24, colors: [{ name: color, hex }], label, variants: sizes.map((size, i) => ({ size, adjustment: category === 'Perfumes' ? [0, -400, 800][i] : 0 })), material, fit, description,
})
export const products = [
  product('linen', 'Essential Linen Shirt', 'Shirts', 2499, 1799, 'Olive', '#596044', 'NEW ARRIVAL', ['S','M','L','XL'], 'Linen blend', 'Relaxed camp collar', 'A laid-back camp collar in breathable linen, cut with just enough room for the warmest days.'),
  product('trouser', 'Relaxed Fit Trousers', 'Trousers', 2799, 1999, 'Charcoal', '#252525', 'BEST SELLER', ['28','30','32','34','36'], 'Woven suiting blend', 'Relaxed straight leg', 'A clean front and an easy straight leg take these tailored trousers from work to dinner.', ['Pants','Formal Wear']),
  product('shirt', 'Premium Oversized Shirt', 'Shirts', 2299, 1699, 'Espresso', '#351C12', 'NEW ARRIVAL', ['S','M','L','XL'], 'Brushed cotton twill', 'Oversized', 'A generous cut, curved hem and softly brushed cotton make this an easy piece to wear open or buttoned.', ['Formal Wear']),
  product('perfume', 'Signature Eau de Parfum', 'Perfumes', 1999, 1499, 'Amber', '#79543B', 'BEST SELLER', ['50ml','30ml','100ml'], 'Bergamot, cedar and amber', 'Eau de parfum', 'Bright bergamot opens into dry cedar before settling into warm amber.'),
  product('denim', 'Straight Leg Indigo Jeans', 'Jeans', 2999, 2199, 'Indigo', '#29364c', 'NEW ARRIVAL', ['28','30','32','34','36'], 'Cotton denim', 'Straight leg', 'Deep indigo denim with a mid-rise waist and a straight leg, finished with classic contrast stitching.', ['Pants']),
  product('jacket', 'The Studio Zip Jacket', 'Jackets', 3999, 2999, 'Charcoal', '#252525', 'BEST SELLER', ['S','M','L','XL'], 'Dense cotton twill', 'Regular fit', 'A stand collar, two-way zip and discreet pockets give this everyday layer a clean finish.'),
]
export const blankAddress: Address = { name: '', email: '', phone: '', street: '', city: '', region: '', pin: '' }
export const demoProfile = { name: 'Aarav Mehta', email: 'aarav@example.com' }
export const demoAddress = { ...demoProfile, phone: '9876543210', street: '24 Studio Lane', city: 'Mumbai', region: 'Maharashtra', pin: '400001' }
export const lineKey = (l: Line) => JSON.stringify([l.id,l.size,l.color])
export const demoOrders: Order[] = [0, 1].map((i) => {
  const p = products[i], quantity = 1, size = p.variants[i].size, color = p.colors[0].name, cost = pricing(p, size)
  return { id: `AB-100${i+1}`, date: new Date(Date.now() - (i ? 13 : 2) * 86400000).toISOString(), address: demoAddress, status: i ? 'Delivered' : 'Shipped', payment: i ? 'Credit card' : 'UPI', delivery: 'Standard', total: cost.price + 99, subtotal: cost.price, fee: 99, discount: 0, items: [{ id: p.id, size, color, quantity, name: p.name, image: p.image, ...cost }] }
})

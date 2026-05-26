export interface Producto {
  id: number
  name: string
  cat: 'remeras' | 'shorts' | 'calzas' | 'accesorios'
  gender: 'hombre' | 'mujer' | 'unisex'
  price: number
  old_price: number | null
  tag: 'new' | 'sale' | null
  sizes: string[]
  image: string | null
  icon: string
  description: string
  stock: number
}

export interface CartItem extends Producto {
  qty: number
  selectedSize: string
}
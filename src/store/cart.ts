import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { CartItem, Producto } from '@/types'

interface CartStore {
  items: CartItem[]
  addItem: (product: Producto, size: string) => void
  removeItem: (id: number) => void
  changeQty: (id: number, delta: number) => void
  clearCart: () => void
  total: () => number
  count: () => number
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],

      addItem: (product, size) => {
        const existing = get().items.find(i => i.id === product.id && i.selectedSize === size)
        if (existing) {
          set(state => ({
            items: state.items.map(i =>
              i.id === product.id && i.selectedSize === size
                ? { ...i, qty: i.qty + 1 }
                : i
            )
          }))
        } else {
          set(state => ({ items: [...state.items, { ...product, qty: 1, selectedSize: size }] }))
        }
      },

      removeItem: (id) => set(state => ({ items: state.items.filter(i => i.id !== id) })),

      changeQty: (id, delta) => set(state => ({
        items: state.items
          .map(i => i.id === id ? { ...i, qty: i.qty + delta } : i)
          .filter(i => i.qty > 0)
      })),

      clearCart: () => set({ items: [] }),

      total: () => get().items.reduce((s, i) => s + i.price * i.qty, 0),

      count: () => get().items.reduce((s, i) => s + i.qty, 0),
    }),
    { name: 'ironform-cart' } // ← persiste en localStorage automáticamente
  )
)
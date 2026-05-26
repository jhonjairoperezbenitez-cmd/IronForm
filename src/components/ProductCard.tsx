'use client'
import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Producto } from '@/types'
import { useCartStore } from '@/store/cart'

export default function ProductCard({ product }: { product: Producto }) {
  const addItem = useCartStore(s => s.addItem)
  const [wished, setWished] = useState(false)

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault()
    const size = product.sizes[0] || 'U'
    addItem(product, size)
  }

  return (
    <Link href={`/producto/${product.id}`} className="group relative bg-[#141414] block">
      {/* Imagen */}
      <div className="relative aspect-[3/4] bg-[#1a1a1a] overflow-hidden">
        {product.image
          ? <Image src={product.image} alt={product.name} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
          : <div className="flex items-center justify-center h-full text-6xl opacity-10">{product.icon}</div>
        }

        {/* Tag */}
        {product.tag && (
          <span className={`absolute top-3 left-3 px-2 py-1 text-[10px] font-mono tracking-widest uppercase
            ${product.tag === 'new' ? 'bg-accent text-black' : 'bg-red-500 text-white'}`}>
            {product.tag === 'new' ? 'NUEVO' : 'SALE'}
          </span>
        )}

        {/* Quick add */}
        <button onClick={handleAdd}
          className="absolute bottom-0 left-0 right-0 bg-accent text-black py-3 text-center
                     font-mono text-[11px] tracking-widest uppercase
                     translate-y-full group-hover:translate-y-0 transition-transform duration-300">
          + Agregar al carrito
        </button>

        {/* Wishlist */}
        <button onClick={e => { e.preventDefault(); setWished(!wished) }}
          className="absolute top-3 right-3 w-8 h-8 bg-black/60 flex items-center justify-center
                     opacity-0 group-hover:opacity-100 transition-opacity text-sm">
          {wished ? '♥' : '♡'}
        </button>
      </div>

      {/* Info */}
      <div className="p-4">
        <p className="text-[11px] text-gray-500 uppercase tracking-wide mb-1">{product.cat} · {product.gender}</p>
        <p className="text-sm font-medium mb-2">{product.name}</p>
        <div className="flex items-center justify-between">
          <div>
            <span className="font-mono text-accent">€{product.price.toFixed(2)}</span>
            {product.old_price && (
              <span className="font-mono text-gray-500 text-xs line-through ml-2">€{product.old_price}</span>
            )}
          </div>
          <div className="flex gap-1">
            {product.sizes.slice(0, 3).map(s => (
              <span key={s} className="w-6 h-6 border border-white/10 text-[9px] text-gray-500
                                       flex items-center justify-center font-mono">{s}</span>
            ))}
          </div>
        </div>
      </div>
    </Link>
  )
}
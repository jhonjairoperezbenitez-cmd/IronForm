'use client'
import Link from 'next/link'
import { useCartStore } from '@/store/cart'
import { useState } from 'react'

export default function Nav() {
  const count = useCartStore(s => s.count())
  const [cartOpen, setCartOpen] = useState(false)

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-10 h-16
                    bg-black/90 backdrop-blur-md border-b border-white/10">
      <Link href="/" className="font-bebas text-[28px] tracking-widest text-accent">
        IRONFORM
      </Link>

      <ul className="flex gap-8 list-none">
        {[
          { label: 'Colección', href: '/catalogo' },
          { label: 'Hombres',   href: '/catalogo?genero=hombre' },
          { label: 'Mujeres',   href: '/catalogo?genero=mujer' },
          { label: 'Accesorios',href: '/catalogo?categoria=accesorios' },
          { label: 'Sale',      href: '/catalogo?tag=sale' },
        ].map(link => (
          <li key={link.label}>
            <Link href={link.href}
              className="text-white/70 hover:text-white text-xs tracking-widest uppercase transition-opacity">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>

      <div className="flex items-center gap-5">
        <button className="text-white/80 hover:text-white text-lg">🔍</button>
        <Link href="/cuenta" className="text-white/80 hover:text-white text-lg">👤</Link>
        <button
          onClick={() => setCartOpen(true)}
          className="flex items-center gap-2 bg-accent text-black px-4 py-2
                     font-mono text-xs tracking-widest uppercase hover:bg-accent/80 transition-colors">
          🛒 Carrito
          <span className="bg-red-500 text-white rounded-full w-4 h-4 text-[10px]
                           flex items-center justify-center">
            {count}
          </span>
        </button>
      </div>
    </nav>
  )
}
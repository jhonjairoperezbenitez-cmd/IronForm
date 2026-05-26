import { createClient } from '@/lib/supabase'
import ProductCard from '@/components/ProductCard'
import Filters from '@/components/Filters'

interface Props {
  searchParams: { categoria?: string; genero?: string; tag?: string; q?: string }
}

export default async function CatalogoPage({ searchParams }: Props) {
  const supabase = createClient()

  let query = supabase.from('productos').select('*')

  if (searchParams.categoria) query = query.eq('cat', searchParams.categoria)
  if (searchParams.genero)    query = query.eq('gender', searchParams.genero)
  if (searchParams.tag)       query = query.eq('tag', searchParams.tag)
  if (searchParams.q)         query = query.ilike('name', `%${searchParams.q}%`)

  const { data: productos, error } = await query.order('id')

  return (
    <div className="pt-16 min-h-screen bg-[#0d0d0d]">
      <div className="px-20 py-16">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="font-mono text-[11px] text-accent tracking-widest uppercase mb-2">// Colección completa</p>
            <h1 className="font-bebas text-5xl tracking-wider">PRODUCTOS</h1>
          </div>
          <p className="font-mono text-xs text-gray-500">{productos?.length ?? 0} productos</p>
        </div>

        <div className="grid grid-cols-[260px_1fr] gap-12">
          <Filters selected={''} onChange={function (value: string): void {
            throw new Error('Function not implemented.');
          } } />
          <div className="grid grid-cols-3 gap-0.5">
            {productos?.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      </div>
    </div>
  )
}
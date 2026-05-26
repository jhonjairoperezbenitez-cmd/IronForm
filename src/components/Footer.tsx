export default function Footer() {
  return (
    <footer className="border-t border-zinc-800 mt-24">
      <div className="max-w-7xl mx-auto px-6 py-14">
        <div className="grid md:grid-cols-4 gap-10">
          <div>
            <h2 className="text-2xl font-bold">
              IRONFORM
            </h2>

            <p className="text-zinc-400 mt-3">
              Premium gymwear y accesorios para entrenamiento.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4">
              Shop
            </h3>

            <ul className="space-y-2 text-zinc-400">
              <li>Hombres</li>
              <li>Mujeres</li>
              <li>Calzado</li>
              <li>Accesorios</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">
              Empresa
            </h3>

            <ul className="space-y-2 text-zinc-400">
              <li>Nosotros</li>
              <li>Contacto</li>
              <li>FAQ</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">
              Newsletter
            </h3>

            <input
              placeholder="Tu email"
              className="w-full bg-zinc-900 rounded-lg px-4 py-3 border border-zinc-800"
            />

            <button className="w-full mt-3 rounded-lg bg-white text-black py-3 font-semibold">
              Suscribirme
            </button>
          </div>
        </div>

        <div className="border-t border-zinc-800 mt-10 pt-6 text-sm text-zinc-500">
          © 2026 IRONFORM. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
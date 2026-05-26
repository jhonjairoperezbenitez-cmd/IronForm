"use client";

import { ShoppingBag } from "lucide-react";

type Props = {
  open: boolean;
  onClose: () => void;
};

export default function CartDrawer({
  open,
  onClose,
}: Props) {
  return (
    <>
      {open && (
        <div
          className="fixed inset-0 bg-black/60 z-40"
          onClick={onClose}
        />
      )}

      <aside
        className={`
          fixed top-0 right-0 h-screen w-[400px]
          bg-zinc-950 border-l border-zinc-800
          z-50 transition-transform duration-300
          ${open ? "translate-x-0" : "translate-x-full"}
        `}
      >
        <div className="p-6 border-b border-zinc-800 flex justify-between">
          <h2 className="font-bold text-xl flex items-center gap-2">
            <ShoppingBag size={20} />
            Carrito
          </h2>

          <button onClick={onClose}>
            ✕
          </button>
        </div>

        <div className="p-6">
          <p className="text-zinc-400">
            Tu carrito está vacío
          </p>
        </div>

        <div className="absolute bottom-0 w-full border-t border-zinc-800 p-6">
          <button className="w-full bg-white text-black py-4 rounded-xl font-bold">
            Checkout
          </button>
        </div>
      </aside>
    </>
  );
}
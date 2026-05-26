"use client";

import { useState } from "react";
import Footer from "@/components/Footer";
import Filters from "@/components/Filters";
import CartDrawer from "@/components/CartDrawer";

type Product = {
  id: number;
  name: string;
  category: string;
  price: number;
};

type Props = {
  products: Product[];
};

export default function HomePage({
  products,
}: Props) {
  const [selectedCategory, setSelectedCategory] =
    useState("todos");

  const [cartOpen, setCartOpen] =
    useState(false);

  const filteredProducts =
    selectedCategory === "todos"
      ? products
      : products.filter(
          (p) =>
            p.category === selectedCategory
        );

  return (
    <>
      <main className="min-h-screen bg-black text-white">
        <div className="max-w-7xl mx-auto px-6 py-10">
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-5xl font-bold">
              IRONFORM
            </h1>

            <button
              onClick={() =>
                setCartOpen(true)
              }
              className="border border-zinc-700 rounded-xl px-5 py-3"
            >
              Carrito
            </button>
          </div>

          <Filters
            selected={selectedCategory}
            onChange={setSelectedCategory}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredProducts.map(
              (product) => (
                <div
                  key={product.id}
                  className="bg-zinc-900 rounded-2xl p-5"
                >
                  <h2 className="font-bold text-lg">
                    {product.name}
                  </h2>

                  <p className="text-zinc-400">
                    {product.category}
                  </p>

                  <p className="text-2xl mt-4 font-bold">
                    €{product.price}
                  </p>
                </div>
              )
            )}
          </div>
        </div>
      </main>

      <Footer />

      <CartDrawer
        open={cartOpen}
        onClose={() =>
          setCartOpen(false)
        }
      />
    </>
  );
}
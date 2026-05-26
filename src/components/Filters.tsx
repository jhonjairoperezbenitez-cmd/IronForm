"use client";

type Props = {
  selected: string;
  onChange: (value: string) => void;
};

const categories = [
  "todos",
  "remeras",
  "shorts",
  "calzado",
  "accesorios",
];

export default function Filters({
  selected,
  onChange,
}: Props) {
  return (
    <div className="flex gap-3 flex-wrap mb-10">
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => onChange(cat)}
          className={`
            px-5 py-2 rounded-full border transition
            ${
              selected === cat
                ? "bg-white text-black"
                : "border-zinc-700 text-zinc-300"
            }
          `}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}
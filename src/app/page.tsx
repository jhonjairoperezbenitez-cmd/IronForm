import HomePage from "@/components/HomePage";
import { supabase } from "@/lib/supabase";

export default async function Page() {
  const { data } =
    await supabase
      .from("products")
      .select("*");

  return (
    <HomePage
      products={data ?? []}
    />
  );
}
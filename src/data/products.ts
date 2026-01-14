export type Product = {
  id: string;
  name: string;
  price: number;
};

export const PRODUCTS: Product[] = Array.from({length: 20}).map((_, idx) => {
  const n = idx + 1;
  return {
    id: `p${n}`,
    name: `Product ${n}`,
    price: 10 + n,
  };
});


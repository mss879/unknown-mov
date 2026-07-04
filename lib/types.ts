export type Category =
  | "Cycling"
  | "Women's Cycling"
  | "Triathlon"
  | "Run"
  | "Ritual Objects";

export type Product = {
  slug: string;
  name: string;
  category: Category;
  drop: string;
  dropNumber?: string;
  price: number;
  statement: string;
  story: string;
  fit: string;
  details: string[];
  conditions: string;
  sizes: string[];
  /** Remaining stock per size. Absent when the backend is not connected. */
  sizeStock?: Record<string, number>;
  care: string;
  image: string;
  women?: boolean;
  soldOut?: boolean;
};

export type Drop = {
  slug: string;
  number: string;
  name: string;
  concept: string;
  story: string;
  status: "live" | "archived";
  image: string;
  season: string;
};

export type Note = {
  slug: string;
  title: string;
  category: string;
  date: string;
  dek: string;
  image: string;
  body: string[];
};

export type CartItem = {
  slug: string;
  name: string;
  size: string;
  qty: number;
  price: number;
  image: string;
  category: Category;
};

export type ActionState = {
  status: "idle" | "success" | "error";
  message?: string;
};

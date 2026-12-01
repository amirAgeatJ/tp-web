import { JsonDB, Config } from "node-json-db";
import { User, Product, Order } from "./types";

export const db = new JsonDB(new Config("data/db", true, true, "/"));

const SEED_USERS: User[] = [
  { id: 1, name: "Alice Martin", username: "alice", email: "alice@example.com" },
  { id: 2, name: "Bruno Petit", username: "bruno", email: "bruno@example.com" },
];

const SEED_PRODUCTS: Product[] = [
  { id: 1, name: "Casque audio", stock: 10 },
  { id: 2, name: "Clavier mécanique", stock: 5 },
  { id: 3, name: "Souris sans fil", stock: 8 },
];

async function ensurePath<T>(path: string, fallback: T): Promise<void> {
  try {
    await db.getData(path);
  } catch {
    await db.push(path, fallback, true);
  }
}

export async function initDb(): Promise<void> {
  await ensurePath<User[]>("/users", SEED_USERS);
  await ensurePath<Product[]>("/products", SEED_PRODUCTS);
  await ensurePath<Order[]>("/orders", []);
}

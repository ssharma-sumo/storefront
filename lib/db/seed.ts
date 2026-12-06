import { neon } from "@neondatabase/serverless";
import { sql } from "drizzle-orm";
import { drizzle } from "drizzle-orm/neon-http";

import { categories, inventory, products } from "./schema";
import { imagesFor, seedCategories, slugify, stockFor } from "./seed-data";

// Idempotent: running it again updates catalogue fields and never resets existing stock.
async function main() {
  const url = process.env.DATABASE_URL_UNPOOLED ?? process.env.DATABASE_URL;
  if (!url) throw new Error("DATABASE_URL is not set. See .env.example.");

  const db = drizzle(neon(url));
  let index = 0;
  let productCount = 0;

  for (const category of seedCategories) {
    const [{ id: categoryId }] = await db
      .insert(categories)
      .values({
        slug: category.slug,
        name: category.name,
        description: category.description,
      })
      .onConflictDoUpdate({
        target: categories.slug,
        set: { name: category.name, description: category.description },
      })
      .returning({ id: categories.id });

    const rows = category.products.map(([name, priceInr, description]) => ({
      slug: slugify(name),
      name,
      description,
      priceInr,
      categoryId,
      images: imagesFor(slugify(name)),
    }));

    const saved = await db
      .insert(products)
      .values(rows)
      .onConflictDoUpdate({
        target: products.slug,
        set: {
          name: sql`excluded.name`,
          description: sql`excluded.description`,
          priceInr: sql`excluded.price_inr`,
          categoryId: sql`excluded.category_id`,
          images: sql`excluded.images`,
        },
      })
      .returning({ id: products.id });

    await db
      .insert(inventory)
      .values(
        saved.map(({ id }) => ({ productId: id, stock: stockFor(index++) })),
      )
      .onConflictDoNothing();

    productCount += saved.length;
  }

  console.log(
    `Seeded ${seedCategories.length} categories and ${productCount} products.`,
  );
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});

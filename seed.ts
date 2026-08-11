import * as dotenv from "dotenv";
dotenv.config();
import { db } from "./src/db";
import { categories, products, wholesalePricing } from "./src/db/schema";

async function seed() {
  console.log("Seeding database...");

  // Categories
  const catData = [
    { name: "Groceries", slug: "groceries", description: "Everyday food items" },
    { name: "Cooking Essentials", slug: "cooking-essentials", description: "Oils, salt, sugar, flour" },
    { name: "Beverages", slug: "beverages", description: "Water, soda, juice, tea, coffee" },
    { name: "Household Essentials", slug: "household-essentials", description: "Cleaning products, toilet paper" },
    { name: "Personal Care", slug: "personal-care", description: "Soap, shampoo, toothpaste" },
    { name: "Baby Products", slug: "baby-products", description: "Diapers, baby food" },
    { name: "Institutional Supplies", slug: "institutional-supplies", description: "Bulk supplies for businesses" },
    { name: "Bulk & Wholesale", slug: "bulk-wholesale", description: "Large quantity packs" },
  ];

  const insertedCategories = await db.insert(categories).values(catData).returning();

  const cookingEssentials = insertedCategories.find(c => c.slug === "cooking-essentials")!;
  const groceries = insertedCategories.find(c => c.slug === "groceries")!;
  const household = insertedCategories.find(c => c.slug === "household-essentials")!;

  // Products
  const productsData = [
    {
      name: "Pembe Pure Vegetable Cooking Oil",
      slug: "pembe-pure-vegetable-cooking-oil-5l",
      description: "High quality pure vegetable cooking oil.",
      sku: "PVCO-5L",
      brand: "Pembe",
      categoryId: cookingEssentials.id,
      retailPrice: "1250",
      wholesalePrice: "1080",
      stock: 500,
      moq: 5,
      unit: "5 Litres",
      isFeatured: true,
      image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=500&q=80"
    },
    {
      name: "Premium Long Grain Rice",
      slug: "premium-long-grain-rice-25kg",
      description: "High quality long grain rice.",
      sku: "PLGR-25KG",
      brand: "Samwest",
      categoryId: groceries.id,
      retailPrice: "3500",
      wholesalePrice: "3100",
      stock: 200,
      moq: 2,
      unit: "25kg",
      isFeatured: true,
      image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=500&q=80"
    },
    {
      name: "Soft & Gentle Toilet Paper",
      slug: "soft-gentle-toilet-paper-bale",
      description: "Soft and absorbent toilet paper, 40 rolls per bale.",
      sku: "SGTP-BALE",
      brand: "SoftCare",
      categoryId: household.id,
      retailPrice: "1800",
      wholesalePrice: "1550",
      stock: 150,
      moq: 3,
      unit: "Bale (40 Rolls)",
      isBestSeller: true,
      image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=500&q=80"
    },
    {
      name: "Pure White Sugar",
      slug: "pure-white-sugar-50kg",
      description: "Fine granulated white sugar.",
      sku: "PWS-50KG",
      brand: "Mumias",
      categoryId: groceries.id,
      retailPrice: "6500",
      wholesalePrice: "6100",
      stock: 100,
      moq: 1,
      unit: "50kg",
      isFeatured: true,
      image: "https://images.unsplash.com/photo-1581448670596-41846347f391?w=500&q=80"
    }
  ];

  const insertedProducts = await db.insert(products).values(productsData).returning();

  // Wholesale Pricing for Cooking Oil
  const oil = insertedProducts.find(p => p.sku === "PVCO-5L")!;
  await db.insert(wholesalePricing).values([
    { productId: oil.id, minQty: 1, maxQty: 4, unitPrice: "1200" },
    { productId: oil.id, minQty: 5, maxQty: 9, unitPrice: "1150" },
    { productId: oil.id, minQty: 10, maxQty: 49, unitPrice: "1100" },
    { productId: oil.id, minQty: 50, maxQty: null, unitPrice: "1050" },
  ]);

  console.log("Seeding completed successfully.");
}

seed().catch(err => {
  console.error("Seeding failed:", err);
  process.exit(1);
});

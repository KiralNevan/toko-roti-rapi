import { config } from "dotenv";

import { hash } from "@node-rs/argon2";
import { PrismaPg } from "@prisma/adapter-pg";

import { Prisma, PrismaClient } from "../generated/prisma/client";

config({ path: ".env.local" });
config();

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  throw new Error("DATABASE_URL wajib diisi untuk menjalankan seed.");
}

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString }),
});

const categories = [
  { name: "Roti", slug: "roti", sortOrder: 1, isSeasonal: false },
  { name: "Basahan", slug: "basahan", sortOrder: 2, isSeasonal: false },
  { name: "Kletikan", slug: "kletikan", sortOrder: 3, isSeasonal: false },
  { name: "Frozen Food", slug: "frozen", sortOrder: 4, isSeasonal: false },
  {
    name: "Snack Box & Nasi Box",
    slug: "snack-box",
    sortOrder: 5,
    isSeasonal: false,
  },
  { name: "Tampahan", slug: "tampahan", sortOrder: 6, isSeasonal: false },
  { name: "Hantaran", slug: "hantaran", sortOrder: 7, isSeasonal: false },
  { name: "Parcel", slug: "parcel", sortOrder: 8, isSeasonal: true },
] as const;

const settings: Record<string, Prisma.InputJsonValue> = {
  contact: {
    whatsapp: "6285100604013",
    phone: "0243540560",
    email: "rapi_bakery@yahoo.co.id",
  },
  hours: {
    monday: { open: "06:30", close: "14:30", closed: false },
    tuesday: { open: "06:30", close: "14:30", closed: false },
    wednesday: { open: "06:30", close: "14:30", closed: false },
    thursday: { open: "06:30", close: "14:30", closed: false },
    friday: { open: "06:30", close: "14:30", closed: false },
    saturday: { open: "06:30", close: "14:30", closed: false },
    sunday: { open: "06:30", close: "10:00", closed: false },
  },
  hoursConfirmed: false,
  links: {
    grabFood:
      "https://food.grab.com/id/id/restaurant/toko-roti-rapi-kauman-delivery/6-C2XFSE5VNNU2A6",
    belaPengadaan: "https://bela.gratisongkir.id/stores/store-634784f15211b",
    instagram: "https://www.instagram.com/tokorotirapi/",
    tiktok: "https://www.tiktok.com/@rapibakery",
    maps: "https://maps.google.com/maps?cid=14359516041965824929",
  },
  seasonal: {
    active: false,
    label: "Parcel Lebaran",
    note: "",
  },
  capacity: {
    defaultMaxBoxes: 100,
    confirmed: false,
  },
  payments: ["CASH", "DEBIT", "QRIS"],
  legal: {
    entity: "CV. Toko Rapi",
    taxStatus: "PKP mikro",
    address: "Jl. Kauman No. 66, Kauman, Semarang Tengah, Semarang 50139",
  },
};

async function main() {
  for (const category of categories) {
    await prisma.category.upsert({
      where: { slug: category.slug },
      update: {
        name: category.name,
        sortOrder: category.sortOrder,
        isSeasonal: category.isSeasonal,
      },
      create: {
        name: category.name,
        slug: category.slug,
        sortOrder: category.sortOrder,
        isSeasonal: category.isSeasonal,
      },
    });
  }

  for (const [key, value] of Object.entries(settings)) {
    await prisma.siteSetting.upsert({
      where: { key },
      update: { value },
      create: { key, value },
    });
  }

  const email = (process.env.SEED_ADMIN_EMAIL ?? "admin@rotirapi.local")
    .trim()
    .toLowerCase();
  const password = process.env.SEED_ADMIN_PASSWORD ?? "AdminRapi1958!";

  if (password.length < 12) {
    throw new Error("SEED_ADMIN_PASSWORD minimal 12 karakter.");
  }

  const passwordHash = await hash(password, {
    memoryCost: 19_456,
    timeCost: 2,
    parallelism: 1,
  });

  await prisma.user.upsert({
    where: { email },
    update: {
      name: "Owner",
      role: "OWNER",
      isActive: true,
    },
    create: {
      name: "Owner",
      email,
      passwordHash,
      role: "OWNER",
    },
  });

  console.log(`Seed selesai. Admin: ${email}`);
  if (!process.env.SEED_ADMIN_PASSWORD) {
    console.warn(
      "SEED_ADMIN_PASSWORD tidak diatur; memakai password default development.",
    );
  }
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

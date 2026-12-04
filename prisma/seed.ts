import { config } from "dotenv";

import { hash } from "@node-rs/argon2";
import { PrismaPg } from "@prisma/adapter-pg";

import { brand } from "../config/brand";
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

const settings: Record<string, Prisma.InputJsonValue> = {
  ...brand.defaults,
  hoursConfirmed: false,
  seasonal: {
    active: false,
    label: "",
    note: "",
  },
};

async function main() {
  for (const [key, value] of Object.entries(settings)) {
    await prisma.siteSetting.upsert({
      where: { key },
      update: { value },
      create: { key, value },
    });
  }

  const email = (process.env.SEED_ADMIN_EMAIL ?? "admin@umkm.local")
    .trim()
    .toLowerCase();
  const password = process.env.SEED_ADMIN_PASSWORD ?? "AdminUmkm123!";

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

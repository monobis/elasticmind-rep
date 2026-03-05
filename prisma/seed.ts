import { PrismaClient } from "@prisma/client";
import argon2 from "argon2";

const prisma = new PrismaClient();

async function main() {
  const hashedPassword = await argon2.hash("senha123");

  await prisma.admin.upsert({
    where: { email: "admin@elasticmind.com.br" },
    update: {},
    create: {
      email: "admin@elasticmind.com.br",
      password: hashedPassword,
    },
  });

  console.log("Seed concluído.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

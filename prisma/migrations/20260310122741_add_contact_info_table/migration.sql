-- CreateEnum
CREATE TYPE "social_platform" AS ENUM ('GITHUB', 'LINKEDIN', 'X', 'INSTAGRAM', 'FACEBOOK', 'YOUTUBE', 'TIKTOK', 'WHATSAPP');

-- CreateTable
CREATE TABLE "contact_info" (
    "id" TEXT NOT NULL,
    "email" TEXT,
    "phone" TEXT,
    "address" TEXT,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "contact_info_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "social_links" (
    "id" TEXT NOT NULL,
    "platform" "social_platform" NOT NULL,
    "url" TEXT NOT NULL,
    "visible" BOOLEAN NOT NULL DEFAULT true,
    "order" INTEGER NOT NULL DEFAULT 0,
    "contactInfoId" TEXT NOT NULL,

    CONSTRAINT "social_links_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "social_links" ADD CONSTRAINT "social_links_contactInfoId_fkey" FOREIGN KEY ("contactInfoId") REFERENCES "contact_info"("id") ON DELETE CASCADE ON UPDATE CASCADE;

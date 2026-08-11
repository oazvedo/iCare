/*
  Warnings:

  - Added the required column `pharmacyId` to the `medicines` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "PharmacyStatus" AS ENUM ('PENDENTE', 'APROVADA', 'REJEITADA');

-- DropIndex
DROP INDEX "medicines_category_idx";

-- AlterTable
ALTER TABLE "medicines" ADD COLUMN     "pharmacyId" TEXT NOT NULL;

-- CreateTable
CREATE TABLE "pharmacies" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "cnpj" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "phone" TEXT,
    "status" "PharmacyStatus" NOT NULL DEFAULT 'PENDENTE',
    "zipCode" TEXT NOT NULL,
    "street" TEXT NOT NULL,
    "number" TEXT NOT NULL,
    "complement" TEXT,
    "district" TEXT NOT NULL,
    "city" TEXT NOT NULL,
    "state" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "pharmacies_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "pharmacies_cnpj_key" ON "pharmacies"("cnpj");

-- CreateIndex
CREATE UNIQUE INDEX "pharmacies_email_key" ON "pharmacies"("email");

-- CreateIndex
CREATE INDEX "pharmacies_status_idx" ON "pharmacies"("status");

-- CreateIndex
CREATE INDEX "medicines_pharmacyId_category_idx" ON "medicines"("pharmacyId", "category");

-- AddForeignKey
ALTER TABLE "medicines" ADD CONSTRAINT "medicines_pharmacyId_fkey" FOREIGN KEY ("pharmacyId") REFERENCES "pharmacies"("id") ON DELETE CASCADE ON UPDATE CASCADE;

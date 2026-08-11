-- CreateEnum
CREATE TYPE "UserRole" AS ENUM ('CLIENTE', 'FARMACEUTICO', 'ADMIN');

-- AlterTable
ALTER TABLE "users" ADD COLUMN     "pharmacyId" TEXT,
ADD COLUMN     "role" "UserRole" NOT NULL DEFAULT 'CLIENTE';

-- CreateIndex
CREATE INDEX "users_pharmacyId_idx" ON "users"("pharmacyId");

-- AddForeignKey
ALTER TABLE "users" ADD CONSTRAINT "users_pharmacyId_fkey" FOREIGN KEY ("pharmacyId") REFERENCES "pharmacies"("id") ON DELETE SET NULL ON UPDATE CASCADE;

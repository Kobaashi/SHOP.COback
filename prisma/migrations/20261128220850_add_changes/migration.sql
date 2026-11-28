/*
  Warnings:

  - You are about to drop the column `delete_at` on the `Product` table. All the data in the column will be lost.
  - You are about to drop the column `delete_at` on the `User` table. All the data in the column will be lost.
  - You are about to drop the column `delete_at` on the `sellerProfile` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Product" DROP COLUMN "delete_at",
ADD COLUMN     "deleted_at" TIMESTAMP(3);

-- AlterTable
ALTER TABLE "User" DROP COLUMN "delete_at",
ADD COLUMN     "deleted_at" TIMESTAMP(3);

-- AlterTable
ALTER TABLE "sellerProfile" DROP COLUMN "delete_at",
ADD COLUMN     "deleted_at" TIMESTAMP(3);

/*
  Warnings:

  - You are about to drop the column `format` on the `PortfolioItem` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "PortfolioItem" DROP COLUMN "format",
ADD COLUMN     "aspectRatio" TEXT NOT NULL DEFAULT '16:9',
ADD COLUMN     "platform" TEXT NOT NULL DEFAULT 'youtube';

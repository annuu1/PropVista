-- CreateEnum
CREATE TYPE "ListingPurpose" AS ENUM ('SALE', 'RENT');

-- CreateEnum
CREATE TYPE "PossessionStatus" AS ENUM ('NEW_LAUNCH', 'UNDER_CONSTRUCTION', 'READY_TO_MOVE');

-- AlterTable
ALTER TABLE "Property"
ADD COLUMN "isReraVerified" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN "listingPurpose" "ListingPurpose" NOT NULL DEFAULT 'SALE',
ADD COLUMN "manualTags" TEXT[] DEFAULT ARRAY[]::TEXT[],
ADD COLUMN "possessionStatus" "PossessionStatus",
ADD COLUMN "priceLabel" TEXT;

-- CreateEnum
CREATE TYPE "RelationType" AS ENUM ('PREQUEL', 'SEQUEL', 'SIDE_STORY', 'MOVIE', 'ONA', 'OVA', 'SPECIAL', 'SPIN_OFF', 'SUMMARY', 'OTHER');

-- CreateTable
CREATE TABLE "anime_relations" (
    "id" TEXT NOT NULL,
    "relation" "RelationType" NOT NULL,
    "order" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "animeId" TEXT NOT NULL,
    "relatedAnimeId" TEXT NOT NULL,

    CONSTRAINT "anime_relations_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "anime_relations_relatedAnimeId_idx" ON "anime_relations"("relatedAnimeId");

-- CreateIndex
CREATE INDEX "anime_relations_animeId_order_idx" ON "anime_relations"("animeId", "order");

-- CreateIndex
CREATE UNIQUE INDEX "anime_relations_animeId_relatedAnimeId_key" ON "anime_relations"("animeId", "relatedAnimeId");

-- AddForeignKey
ALTER TABLE "anime_relations" ADD CONSTRAINT "anime_relations_animeId_fkey" FOREIGN KEY ("animeId") REFERENCES "anime"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "anime_relations" ADD CONSTRAINT "anime_relations_relatedAnimeId_fkey" FOREIGN KEY ("relatedAnimeId") REFERENCES "anime"("id") ON DELETE CASCADE ON UPDATE CASCADE;

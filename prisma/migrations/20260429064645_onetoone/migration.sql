/*
  Warnings:

  - A unique constraint covering the columns `[userId]` on the table `Usersetting` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `userId` to the `Usersetting` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Usersetting" ADD COLUMN     "userId" INTEGER NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "Usersetting_userId_key" ON "Usersetting"("userId");

-- AddForeignKey
ALTER TABLE "Usersetting" ADD CONSTRAINT "Usersetting_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

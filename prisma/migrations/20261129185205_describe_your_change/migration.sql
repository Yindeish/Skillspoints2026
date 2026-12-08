/*
  Warnings:

  - You are about to drop the `OTP` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropTable
DROP TABLE "OTP";

-- CreateTable
CREATE TABLE "Password Reset Token" (
    "userId" INTEGER NOT NULL,
    "token" TEXT NOT NULL,

    CONSTRAINT "Password Reset Token_pkey" PRIMARY KEY ("userId")
);

-- AddForeignKey
ALTER TABLE "Password Reset Token" ADD CONSTRAINT "Password Reset Token_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("idUser") ON DELETE CASCADE ON UPDATE NO ACTION;

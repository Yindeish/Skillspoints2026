/*
  Warnings:

  - A unique constraint covering the columns `[token]` on the table `Password Reset Token` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `expiresAt` to the `Password Reset Token` table without a default value. This is not possible if the table is not empty.
  - Added the required column `expiresAt` to the `Token` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Password Reset Token" ADD COLUMN     "expiresAt" TIMESTAMPTZ(6) NOT NULL;

-- AlterTable
ALTER TABLE "Token" ADD COLUMN     "expiresAt" TIMESTAMPTZ(6) NOT NULL;

-- CreateTable
CREATE TABLE IF NOT EXISTS "OTP" (
    "otpHashed" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "expiresAt" TIMESTAMPTZ(6) NOT NULL,
    "attemptCount" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "OTP_pkey" PRIMARY KEY ("email")
);

-- CreateIndex
CREATE UNIQUE INDEX "Password Reset Token_token_key" ON "Password Reset Token"("token");

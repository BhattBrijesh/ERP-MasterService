/*
  Warnings:

  - Added the required column `days` to the `grace_periods` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `grace_periods` ADD COLUMN `days` INTEGER NOT NULL;
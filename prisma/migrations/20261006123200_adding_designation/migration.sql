-- CreateTable
CREATE TABLE `designations` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `name` VARCHAR(191NOT NULL,
    `code` VARCHAR(191) NOT NULL,
    `is_active` BOOLEAN NOT NULL DEFAULT true,
    `createdAt` DATETIME(3NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3NOT NULL,

    UNIQUE INDEX `designations_code_key`(`code`),
    PRIMARY KEY (`id`)
DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

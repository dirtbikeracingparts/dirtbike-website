-- CreateTable
CREATE TABLE `login_logs` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `fecha_login` DATETIME NOT NULL,
    `id_usuario` INTEGER NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `usuario` (
    `id_usuario` INTEGER NOT NULL AUTO_INCREMENT,
    `nombre` VARCHAR(100) NOT NULL,
    `apellido1` VARCHAR(100) NULL,
    `apellido2` VARCHAR(100) NULL,
    `correo` VARCHAR(100) NOT NULL,
    `contrasena` VARCHAR(255) NOT NULL,
    `id_rol` ENUM('ADMIN', 'TECNICO', 'USER') NOT NULL DEFAULT 'USER',
    `ultimo_inicio_sesion` DATETIME NULL,
    `activo` BOOLEAN NOT NULL DEFAULT true,

    UNIQUE INDEX `usuario_correo_key`(`correo`),
    PRIMARY KEY (`id_usuario`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `especificaciones` (
    `id_especificacion` INTEGER NOT NULL AUTO_INCREMENT,
    `especificacion` VARCHAR(100) NOT NULL,

    PRIMARY KEY (`id_especificacion`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `certificaciones` (
    `id_certificacion` INTEGER NOT NULL AUTO_INCREMENT,
    `certificacion` VARCHAR(100) NOT NULL,

    PRIMARY KEY (`id_certificacion`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `adapacionvehiculos` (
    `id_adaptacion` INTEGER NOT NULL AUTO_INCREMENT,
    `adaptacion` VARCHAR(100) NOT NULL,

    PRIMARY KEY (`id_adaptacion`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `stockportalla` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `talla` VARCHAR(191) NOT NULL,
    `stock` INTEGER NOT NULL,
    `id_producto` INTEGER NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `categoria` (
    `id_categoria` INTEGER NOT NULL AUTO_INCREMENT,
    `nombre` VARCHAR(191) NOT NULL,

    PRIMARY KEY (`id_categoria`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `subcategoria` (
    `id_subcategoria` INTEGER NOT NULL AUTO_INCREMENT,
    `nombre` VARCHAR(191) NOT NULL,
    `id_categoria` INTEGER NOT NULL,

    PRIMARY KEY (`id_subcategoria`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `materialescare` (
    `id_care` INTEGER NOT NULL AUTO_INCREMENT,
    `titulo` VARCHAR(100) NOT NULL,
    `Nota` VARCHAR(100) NOT NULL,
    `Materiales` VARCHAR(100) NOT NULL,

    PRIMARY KEY (`id_care`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `imagenesproducto` (
    `id_imagen` INTEGER NOT NULL AUTO_INCREMENT,
    `url` TEXT NOT NULL,
    `altText` VARCHAR(191) NULL,
    `id_producto` INTEGER NOT NULL,
    `id_color` INTEGER NOT NULL,

    PRIMARY KEY (`id_imagen`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `colores` (
    `id_color` INTEGER NOT NULL AUTO_INCREMENT,
    `nombre` VARCHAR(50) NOT NULL,

    PRIMARY KEY (`id_color`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `productos` (
    `id_producto` INTEGER NOT NULL AUTO_INCREMENT,
    `nombre` VARCHAR(100) NOT NULL,
    `tituloDescripcion` VARCHAR(255) NULL,
    `descripcion` VARCHAR(255) NULL,
    `precio` INTEGER NOT NULL,
    `stock` INTEGER NOT NULL,
    `id_subcategoria` INTEGER NOT NULL,
    `id_care` INTEGER NULL,

    PRIMARY KEY (`id_producto`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `_especificacionesToproductos` (
    `A` INTEGER NOT NULL,
    `B` INTEGER NOT NULL,

    UNIQUE INDEX `_especificacionesToproductos_AB_unique`(`A`, `B`),
    INDEX `_especificacionesToproductos_B_index`(`B`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `_certificacionesToproductos` (
    `A` INTEGER NOT NULL,
    `B` INTEGER NOT NULL,

    UNIQUE INDEX `_certificacionesToproductos_AB_unique`(`A`, `B`),
    INDEX `_certificacionesToproductos_B_index`(`B`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `_adapacionvehiculosToproductos` (
    `A` INTEGER NOT NULL,
    `B` INTEGER NOT NULL,

    UNIQUE INDEX `_adapacionvehiculosToproductos_AB_unique`(`A`, `B`),
    INDEX `_adapacionvehiculosToproductos_B_index`(`B`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `login_logs` ADD CONSTRAINT `login_logs_id_usuario_fkey` FOREIGN KEY (`id_usuario`) REFERENCES `usuario`(`id_usuario`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `stockportalla` ADD CONSTRAINT `stockportalla_id_producto_fkey` FOREIGN KEY (`id_producto`) REFERENCES `productos`(`id_producto`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `subcategoria` ADD CONSTRAINT `subcategoria_id_categoria_fkey` FOREIGN KEY (`id_categoria`) REFERENCES `categoria`(`id_categoria`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `imagenesproducto` ADD CONSTRAINT `imagenesproducto_id_producto_fkey` FOREIGN KEY (`id_producto`) REFERENCES `productos`(`id_producto`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `imagenesproducto` ADD CONSTRAINT `imagenesproducto_id_color_fkey` FOREIGN KEY (`id_color`) REFERENCES `colores`(`id_color`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `productos` ADD CONSTRAINT `productos_id_subcategoria_fkey` FOREIGN KEY (`id_subcategoria`) REFERENCES `subcategoria`(`id_subcategoria`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `productos` ADD CONSTRAINT `productos_id_care_fkey` FOREIGN KEY (`id_care`) REFERENCES `materialescare`(`id_care`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `_especificacionesToproductos` ADD CONSTRAINT `_especificacionesToproductos_A_fkey` FOREIGN KEY (`A`) REFERENCES `especificaciones`(`id_especificacion`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `_especificacionesToproductos` ADD CONSTRAINT `_especificacionesToproductos_B_fkey` FOREIGN KEY (`B`) REFERENCES `productos`(`id_producto`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `_certificacionesToproductos` ADD CONSTRAINT `_certificacionesToproductos_A_fkey` FOREIGN KEY (`A`) REFERENCES `certificaciones`(`id_certificacion`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `_certificacionesToproductos` ADD CONSTRAINT `_certificacionesToproductos_B_fkey` FOREIGN KEY (`B`) REFERENCES `productos`(`id_producto`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `_adapacionvehiculosToproductos` ADD CONSTRAINT `_adapacionvehiculosToproductos_A_fkey` FOREIGN KEY (`A`) REFERENCES `adapacionvehiculos`(`id_adaptacion`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `_adapacionvehiculosToproductos` ADD CONSTRAINT `_adapacionvehiculosToproductos_B_fkey` FOREIGN KEY (`B`) REFERENCES `productos`(`id_producto`) ON DELETE CASCADE ON UPDATE CASCADE;

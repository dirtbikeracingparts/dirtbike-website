"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProductosRoutes = void 0;
const express_1 = require("express");
const productosController_1 = require("../controllers/productosController");
class ProductosRoutes {
    static get routes() {
        const router = (0, express_1.Router)();
        const controller = new productosController_1.productosController();
        router.get("/", controller.getProductos);
        router.get("/:id", controller.getById);
        router.get("/subcategoria/:subcategoria", controller.getProductosBySubcategoria);
        return router;
    }
}
exports.ProductosRoutes = ProductosRoutes;

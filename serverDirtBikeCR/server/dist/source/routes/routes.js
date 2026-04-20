"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppRoutes = void 0;
const express_1 = require("express");
const usuario_routes_1 = require("./usuario.routes");
const productos_routes_1 = require("./productos.routes");
class AppRoutes {
    static get routes() {
        const router = (0, express_1.Router)();
        // ----Agregar las rutas----
        router.use("/usuario", usuario_routes_1.UsuarioRoutes.routes);
        router.use("/productos", productos_routes_1.ProductosRoutes.routes);
        return router;
    }
}
exports.AppRoutes = AppRoutes;

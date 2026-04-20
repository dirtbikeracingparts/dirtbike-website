import { Router } from "express";
import { UsuarioRoutes } from "./usuario.routes";
import { ProductosRoutes } from "./productos.routes";
export class AppRoutes {
  static get routes(): Router {
    const router = Router();
    // ----Agregar las rutas----
    router.use("/usuario", UsuarioRoutes.routes);
    router.use("/productos", ProductosRoutes.routes);

    return router;
  }
}

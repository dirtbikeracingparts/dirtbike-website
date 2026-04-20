import { Router } from "express";
import { productosController } from "../controllers/productosController";

export class ProductosRoutes {
  static get routes(): Router {
    const router = Router();
    const controller = new productosController();

    router.get("/", controller.getProductos);
    router.get("/:id", controller.getById);
    router.get("/categoria/:subcategoria", controller.getProductosBySubcategoria);
    router.get("/categoria/:categoria/subcategoria/:subcategoria", controller.getProductosByCategoriaYSubcategoria);
    
    return router;
  }
}

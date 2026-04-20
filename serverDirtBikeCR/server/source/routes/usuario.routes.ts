import { Router } from "express";
import { usuarioController } from "../controllers/usuarioController";

export class UsuarioRoutes {
  static get routes(): Router {
    const router = Router();
    const controller = new usuarioController();

    router.get("/", controller.getUsuarios);
    router.get("/:id", controller.getById);

    return router;
  }
}

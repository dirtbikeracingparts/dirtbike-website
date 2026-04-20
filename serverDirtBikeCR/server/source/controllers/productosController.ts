import { Request, Response, NextFunction } from "express";
import { AppError } from "../errors/custom.error";
import { PrismaClient } from "@prisma/client";

export class productosController {
  prisma = new PrismaClient();

  // Listado de productos
  getProductos = async (
    request: Request,
    response: Response,
    next: NextFunction,
  ) => {
    try {
      const listado = await this.prisma.productos.findMany({
        include: {
          especificaciones: true,
          certificaciones: true,
          adaptaciones: true,
          tallas: true,
          imagenes: {
            include: {
              color: true,
            },
          },
          materialesCare: true,
          subcategoria: {
            include: {
              categoria: true,
            },
          },
        },
      });
      response.json(listado);
    } catch (error: any) {
      console.error("Error en getProductos:", error);
      response.status(500).json({
        status: "error",
        message: "No se pudo obtener la lista de productos",
        detalle: error.message, // mensaje técnico
        sugerencia:
          "Verifica que el modelo 'productos' existe en schema.prisma y coincide con la tabla en la base de datos",
      });
    }
  };

  getProductosBySubcategoria = async (
    request: Request,
    response: Response,
    next: NextFunction,
  ) => {
    try {
      // Recibimos el nombre de la subcategoría como parámetro en la URL
      const subcategoriaParam = Array.isArray(request.params.subcategoria)
        ? request.params.subcategoria[0]
        : request.params.subcategoria;
      const listado = await this.prisma.productos.findMany({
        where: {
          subcategoria: {
            categoria: {
              nombre: subcategoriaParam,
            },
          },
        },
        include: {
          especificaciones: true,
          certificaciones: true,
          adaptaciones: true,
          tallas: true,
          imagenes: {
            include: {
              color: true,
            },
          },
          materialesCare: true,
          subcategoria: {
            include: {
              categoria: true,
            },
          },
        },
      });
      response.json(listado);
    } catch (error: any) {
      console.error("Error en getProductosBySubcategoria:", error);
      response.status(500).json({
        status: "error",
        message: "No se pudo obtener la lista de productos por subcategoría",
        detalle: error.message,
        sugerencia:
          "Verifica que el modelo 'subcategoria' existe en schema.prisma y que el nombre coincide con el valor enviado en la URL",
      });
    }
  };

  getProductosByCategoriaYSubcategoria = async (
    request: Request,
    response: Response,
    next: NextFunction,
  ) => {
    try {
      // Recibimos categoría y subcategoría como parámetros en la URL
      const subcategoriaParam = Array.isArray(request.params.subcategoria)
        ? request.params.subcategoria[0]
        : request.params.subcategoria;

      const categoriaParam = Array.isArray(request.params.categoria)
        ? request.params.categoria[0]
        : request.params.categoria;

      const listado = await this.prisma.productos.findMany({
        where: {
          subcategoria: {
            nombre: subcategoriaParam, // ej. "Fox"
            categoria: {
              nombre: categoriaParam, // ej. "Cascos"
            },
          },
        },
        include: {
          especificaciones: true,
          certificaciones: true,
          adaptaciones: true,
          tallas: true,
          imagenes: {
            include: { color: true },
          },
          materialesCare: true,
          subcategoria: {
            include: { categoria: true },
          },
        },
      });

      response.json(listado);
    } catch (error: any) {
      console.error("Error en getProductosByCategoriaYSubcategoria:", error);
      response.status(500).json({
        status: "error",
        message:
          "No se pudo obtener la lista de productos por categoría y subcategoría",
        detalle: error.message,
      });
    }
  };

  //Obtener por Id
  getById = async (
    request: Request,
    response: Response,
    next: NextFunction,
  ) => {
    try {
      const id_producto = parseInt(
        Array.isArray(request.params.id)
          ? request.params.id[0]
          : request.params.id,
        10,
      );

      if (isNaN(id_producto)) {
        return next(AppError.badRequest("El ID del producto no es válido"));
      }

      const producto = await this.prisma.productos.findUnique({
        where: { id_producto: id_producto },
        include: {
          especificaciones: true,
          certificaciones: true,
          adaptaciones: true,
          tallas: true,
          imagenes: {
            include: { color: true },
          },
          materialesCare: true,
          subcategoria: {
            include: {
              categoria: true,
            },
          },
        },
      });

      if (producto) {
        response.json(producto);
      } else {
        next(AppError.notFound("No existe el producto con ese ID"));
      }
    } catch (error: any) {
      next(error);
    }
  };
}

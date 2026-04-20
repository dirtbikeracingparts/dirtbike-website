"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ImageController = void 0;
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
const ImageConfig_1 = __importDefault(require("../middleware/ImageConfig"));
const __basedir = path_1.default.resolve();
const baseUrl = "http://localhost:3000/";
const directoryPath = path_1.default.join(__basedir, "/assets/uploads/");
class ImageController {
    upload = async (request, response, next) => {
        try {
            //Subir la imagen
            await (0, ImageConfig_1.default)(request, response);
            if (!request.file) {
                response.status(400).send({ message: "¡Por favor sube un archivo!" });
                return;
            }
            // Archivo anterior
            let previousFileName = request.body.previousFileName;
            // Si existe un archivo anterior, eliminarlo
            if (previousFileName) {
                const previousFilePath = path_1.default.join(directoryPath, previousFileName);
                if (fs_1.default.existsSync(previousFilePath)) {
                    fs_1.default.unlinkSync(previousFilePath);
                    console.log(`Archivo eliminado: ${previousFilePath}`);
                }
            }
            response.status(200).send({
                message: "Archivo subido exitosamente",
                fileName: request.file.filename,
            });
        }
        catch (error) {
            next(error);
        }
    };
    getListFiles = (request, response, next) => {
        try {
            fs_1.default.readdir(directoryPath, (err, files) => {
                if (err) {
                    response.status(500).send({
                        message: "¡No se pueden escanear los archivos!",
                    });
                    return;
                }
                const fileInfos = files.map((file) => ({
                    name: file,
                    url: baseUrl + file,
                }));
                response.status(200).send(fileInfos);
            });
        }
        catch (error) {
            next(error);
        }
    };
    download = (request, response, next) => {
        try {
            const filenameParam = Array.isArray(request.params.name)
                ? request.params.name[0]
                : request.params.name;
            //const fileName = request.params.name;
            const directoryPath = path_1.default.join(__basedir, "/assets/uploads//");
            response.download(path_1.default.join(directoryPath, filenameParam), filenameParam, (err) => {
                if (err) {
                    response.status(500).send({
                        message: "No se pudo descargar el archivo. " + err,
                    });
                }
            });
        }
        catch (error) {
            next(error);
        }
    };
}
exports.ImageController = ImageController;

"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const multer_1 = __importDefault(require("multer"));
const util_1 = __importDefault(require("util"));
const path_1 = __importDefault(require("path"));
const fs_1 = __importDefault(require("fs"));
// Definición del tamaño máximo del archivo en bytes
const maxSize = 2 * 1024 * 1024;
const __basedir = path_1.default.resolve();
// Configuración del almacenamiento con multer
const storage = multer_1.default.diskStorage({
    destination: (request, file, cb) => {
        cb(null, path_1.default.join(__basedir, "/assets/uploads/"));
    },
    filename: (request, file, cb) => {
        const uploadPath = path_1.default.join(__basedir, "/assets/uploads/");
        const previousFileName = request.body.previousFileName;
        // Borrar el archivo anterior si existe
        if (previousFileName && previousFileName != '') {
            const previousFilePath = path_1.default.join(uploadPath, previousFileName);
            fs_1.default.unlink(previousFilePath, (err) => {
                if (err && err.code !== 'ENOENT') { // 'ENOENT' significa "archivo no encontrado"
                    console.error('Error al intentar borrar el archivo anterior:', err);
                }
                else if (!err) {
                    console.log(`Archivo anterior ${previousFileName} borrado exitosamente.`);
                }
            });
        }
        // Generar el nombre del nuevo archivo
        cb(null, 'System_' + Date.now()
            + path_1.default.extname(file.originalname));
    },
});
// Configuración de multer con el tamaño máximo del archivo
const uploadFile = (0, multer_1.default)({
    storage: storage,
    limits: { fileSize: maxSize },
}).single('file');
// Convertir el middleware a una promesa
const ImageConfig = util_1.default.promisify(uploadFile);
exports.default = ImageConfig;

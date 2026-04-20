"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const categorias_1 = require("./seeds/categorias");
const subcategorias_1 = require("./seeds/subcategorias");
const colores_1 = require("./seeds/colores");
const materialesCare_1 = require("./seeds/materialesCare");
const prisma = new client_1.PrismaClient();
const main = async () => {
    try {
        // Categorías
        await prisma.categoria.createMany({
            data: categorias_1.categorias,
            skipDuplicates: true,
        });
        // Subcategorías
        await prisma.subcategoria.createMany({
            data: subcategorias_1.subcategorias.filter((item) => item !== undefined),
            skipDuplicates: true,
        });
        // Colores
        await prisma.colores.createMany({
            data: colores_1.colores,
            skipDuplicates: true,
        });
        // Materiales Care
        await prisma.materialescare.createMany({
            data: materialesCare_1.materialesCare,
            skipDuplicates: true,
        });
        //Casco 1
        await prisma.productos.create({
            data: {
                nombre: "V Core Helmet",
                tituloDescripcion: "Ofreciendo rendimiento y comodidad a todos los conductores de motos de cross",
                descripcion: "Con un rendimiento líder en su clase, el casco V1 Core ofrece características, seguridad y comodidad de vanguardia para los pilotos habituales, lo que lo convierte en uno de los cascos de motocross más competitivos del mercado. Combinando seguridad, ajuste y sensación, eleva una vez más el listón como casco económico con una visión de rendimiento",
                precio: 85000,
                stock: 50,
                id_subcategoria: 1,
                especificaciones: {
                    create: [
                        { especificacion: "Equipada con Mips®" },
                        { especificacion: "El sistema de liberación de visera está diseñado para liberarse en caso de choque." },
                        { especificacion: "Construcción ligera de carcasa de policarbonato moldeado por inyección y ABS" },
                        { especificacion: "4 tamaños de carcasa y 5 de EPS para un ajuste preciso" },
                        { especificacion: "Forro cómodo y almohadillas para las mejillas extraíbles y lavables" },
                        { especificacion: "9 entradas de aire y 4 salidas de aire para un flujo de aire óptimo" },
                        { especificacion: "Cumple con las certificaciones DOT" }
                    ],
                },
                certificaciones: {
                    create: [
                        { certificacion: "Exceeds DOT" }
                    ],
                },
                id_care: 1,
                imagenes: {
                    create: [
                        //Blanco 
                        { url: "Imagen.webp", id_color: 1 }, { url: "Imagen1.webp", id_color: 1 }, { url: "Imagen2.webp", id_color: 1 }, { url: "Imagen3.webp", id_color: 1 }, { url: "Imagen4.webp", id_color: 1 },
                        //Negro
                        { url: "Imagen5.webp", id_color: 2 }, { url: "Imagen6.webp", id_color: 2 }, { url: "Imagen7.webp", id_color: 2 }, { url: "Imagen9.webp", id_color: 2 },
                        //Azul
                        { url: "Imagen10.webp", id_color: 3 }, { url: "Imagen11.webp", id_color: 3 }, { url: "Imagen12.webp", id_color: 3 }, { url: "Imagen14.webp", id_color: 3 }
                        //Rojo
                        ,
                        { url: "Imagen15.webp", id_color: 4 }, { url: "Imagen16.webp", id_color: 4 }, { url: "Imagen18.webp", id_color: 4 }, { url: "Imagen19.webp", id_color: 4 }
                    ],
                },
            },
        });
        //Casco 2
        await prisma.productos.create({
            data: {
                nombre: "V1 Shield Helmet",
                tituloDescripcion: "El nuevo estándar",
                descripcion: "El casco V1 Shield ofrece una gama de características avanzadas para mejorar la seguridad, el ajuste y la comodidad del conductor, lo que lo convierte en uno de los cascos de moto de nivel básico más competitivos y versátiles del mercado. Al cumplir con las nuevas certificaciones ECE 22.06 y DOT, estamos aquí para elevar sus estándares de ajuste y funcionalidad en todos los ámbitos",
                precio: 115000,
                stock: 50,
                id_subcategoria: 1,
                especificaciones: {
                    create: [
                        { especificacion: "Visera ajustable con tornillos laterales desmontables" },
                        { especificacion: "Cubierta de ventilación bucal extraíble y mentonera acolchada de EVA" },
                        { especificacion: "Se ha demostrado que el sistema de protección adicional Mips® reduce el movimiento de rotación cuando se implementa en un casco al absorber y redirigir energías y fuerzas que de otro modo se transmitirían al cerebro" },
                        { especificacion: "La construcción liviana de la carcasa de policarbonato moldeado por inyección y ABS está diseñada para dispersar la energía en caso de choque" },
                        { especificacion: "7 entradas de aire y 4 salidas de aire para un flujo de aire óptimo" },
                        { especificacion: "Cumple con las certificaciones ECE 22.06 y DOT" },
                    ],
                    connect: [
                        { id_especificacion: 4 }, { id_especificacion: 5 }
                    ],
                },
                id_care: 2,
                imagenes: {
                    create: [
                        //Rojo
                        { url: "V1ShieldHelmet4.webp", id_color: 4 }, { url: "V1ShieldHelmet25.webp", id_color: 4 }, { url: "V1ShieldHelmet1.webp", id_color: 4 }, { url: "V1ShieldHelmet2.webp", id_color: 4 }, { url: "V1ShieldHelmet3.webp", id_color: 4 },
                        //Azul
                        { url: "V1ShieldHelmet17.webp", id_color: 3 }, { url: "V1ShieldHelmet15.webp", id_color: 3 }, { url: "V1ShieldHelmet16.webp", id_color: 3 }, { url: "V1ShieldHelmet18.webp", id_color: 3 }, { url: "V1ShieldHelmet19.webp", id_color: 3 },
                        //Verde
                        { url: "V1ShieldHelmet6.webp", id_color: 5 }, { url: "V1ShieldHelmet9.webp", id_color: 5 }, { url: "V1ShieldHelmet8.webp", id_color: 5 }, { url: "V1ShieldHelmet10.webp", id_color: 5 }, { url: "V1ShieldHelmet5.webp", id_color: 5 },
                        //Negro
                        { url: "V1ShieldHelmet11.webp", id_color: 2 }, { url: "V1ShieldHelmet12.webp", id_color: 2 }, { url: "V1ShieldHelmet13.webp", id_color: 2 }, { url: "V1ShieldHelmet14.webp", id_color: 2 },
                        //Anaranjado
                        { url: "V1ShieldHelmet21.webp", id_color: 6 }, { url: "V1ShieldHelmet22.webp", id_color: 6 }, { url: "V1ShieldHelmet23.webp", id_color: 6 }, { url: "V1ShieldHelmet24.webp", id_color: 6 }, { url: "V1ShieldHelmet20.webp", id_color: 6 },
                        //Rosado
                        { url: "V1ShieldHelmet30.webp", id_color: 7 }, { url: "V1ShieldHelmet26.webp", id_color: 7 }, { url: "V1ShieldHelmet27.webp", id_color: 7 }, { url: "V1ShieldHelmet28.webp", id_color: 7 }, { url: "V1ShieldHelmet29.webp", id_color: 7 }
                    ],
                },
            },
        });
        //Casco 3
        await prisma.productos.create({
            data: {
                nombre: "V1 Solid Helmet",
                tituloDescripcion: "El nuevo estándar",
                descripcion: "El casco V1 Solid ofrece una gama de características avanzadas...",
                precio: 100000,
                stock: 50,
                id_subcategoria: 1,
                especificaciones: {
                    create: [
                        { especificacion: "4 tamaños de carcasa y 6 tamaños de EPS para un ajuste preciso (adultos y jóvenes)" },
                        { especificacion: "Almohadillas para las mejillas personalizables" },
                        { especificacion: "Kit para clima frío disponible (se vende por separado)" },
                        { especificacion: "Cierre de correa de barbilla con anillo en D de acero" }
                    ],
                    connect: [
                        { id_especificacion: 1 }, // "Cumple con las certificaciones ECE 22.06 y DOT"
                        { id_especificacion: 2 }, // "Equipada con Mips®"
                        { id_especificacion: 4 }, // "4 tamaños de carcasa y 5 de EPS..."
                        { id_especificacion: 5 } // "Forro cómodo y almohadillas..."
                    ],
                },
                id_care: 3,
                imagenes: {
                    create: [
                        // Negro Brillante
                        { url: "V1SolidHelmet5.webp", id_color: 8 }, { url: "V1SolidHelmet1.webp", id_color: 8 }, { url: "V1SolidHelmet2.webp", id_color: 8 }, { url: "V1SolidHelmet3.webp", id_color: 8 }, { url: "V1SolidHelmet4.webp", id_color: 8 },
                        // Negro Mate
                        { url: "V1SolidHelmet6.webp", id_color: 9 }, { url: "V1SolidHelmet7.webp", id_color: 9 }, { url: "V1SolidHelmet8.webp", id_color: 9 }, { url: "V1SolidHelmet9.webp", id_color: 9 }, { url: "V1SolidHelmet10.webp", id_color: 9 },
                        // Blanco
                        { url: "V1SolidHelmet16.webp", id_color: 1 }, { url: "V1SolidHelmet12.webp", id_color: 1 }, { url: "V1SolidHelmet13.webp", id_color: 1 }, { url: "V1SolidHelmet14.webp", id_color: 1 }, { url: "V1SolidHelmet15.webp", id_color: 1 },
                        // Café
                        { url: "V1SolidHelmet20.webp", id_color: 10 }, { url: "V1SolidHelmet21.webp", id_color: 10 }, { url: "V1SolidHelmet17.webp", id_color: 10 }, { url: "V1SolidHelmet18.webp", id_color: 10 }, { url: "V1SolidHelmet19.webp", id_color: 10 }
                    ],
                },
            },
        });
        // Casco 4
        await prisma.productos.create({
            data: {
                nombre: "V1 Kairos Helmet",
                tituloDescripcion: "El nuevo estándar",
                descripcion: "El casco V1 Kairos ofrece una gama de características avanzadas...",
                precio: 117000,
                stock: 50,
                id_subcategoria: 1,
                especificaciones: {
                    connect: [
                        { id_especificacion: 3 }, // "Se ha demostrado que el sistema de protección adicional Mips®..."
                        { id_especificacion: 6 }, // "Visera ajustable con tornillos laterales desmontables"
                        { id_especificacion: 7 }, // "La construcción liviana de la carcasa..."
                        { id_especificacion: 4 }, // "4 tamaños de carcasa y 5 de EPS..."
                        { id_especificacion: 5 }, // "Forro cómodo y almohadillas..."
                        { id_especificacion: 8 }, // "Cubierta de ventilación bucal extraíble..."
                        { id_especificacion: 9 }, // "7 entradas de aire y 4 salidas..."
                        { id_especificacion: 1 } // "Cumple con las certificaciones ECE 22.06 y DOT"
                    ],
                },
                id_care: 2,
                imagenes: {
                    create: [
                        // Negro
                        { url: "V1KairosHelmet2.webp", id_color: 2 }, { url: "V1KairosHelmet3.webp", id_color: 2 }, { url: "V1KairosHelmet4.webp", id_color: 2 }, { url: "V1KairosHelmet5.webp", id_color: 2 }, { url: "V1KairosHelmet6.webp", id_color: 2 },
                        // Blanco
                        { url: "V1KairosHelmet7.webp", id_color: 1 }, { url: "V1KairosHelmet8.webp", id_color: 1 }, { url: "V1KairosHelmet9.webp", id_color: 1 }, { url: "V1KairosHelmet10.webp", id_color: 1 }, { url: "V1KairosHelmet11.webp", id_color: 1 },
                        // Verde
                        { url: "V1KairosHelmet12.webp", id_color: 5 }, { url: "V1KairosHelmet13.webp", id_color: 5 }, { url: "V1KairosHelmet14.webp", id_color: 5 }, { url: "V1KairosHelmet15.webp", id_color: 5 }, { url: "V1KairosHelmet1.webp", id_color: 5 }
                    ],
                },
            },
        });
        //Casco 5
        await prisma.productos.create({
            data: {
                nombre: "V1 Collect Helmet",
                tituloDescripcion: "El nuevo estándar",
                descripcion: "El casco V1 Collect ofrece una gama de características avanzadas...",
                precio: 115000,
                stock: 50,
                id_subcategoria: 1,
                especificaciones: {
                    connect: [
                        { id_especificacion: 3 }, // "Se ha demostrado que el sistema de protección adicional Mips®..."
                        { id_especificacion: 6 }, // "Visera ajustable con tornillos laterales desmontables"
                        { id_especificacion: 7 }, // "La construcción liviana de la carcasa..."
                        { id_especificacion: 4 }, // "4 tamaños de carcasa y 5 de EPS..."
                        { id_especificacion: 5 }, // "Forro cómodo y almohadillas..."
                        { id_especificacion: 8 }, // "Cubierta de ventilación bucal extraíble..."
                        { id_especificacion: 9 }, // "7 entradas de aire y 4 salidas..."
                        { id_especificacion: 1 } // "Cumple con las certificaciones ECE 22.06 y DOT"
                    ],
                },
                id_care: 2,
                imagenes: {
                    create: [
                        // Verde
                        { url: "V1CollectHelmet21.webp", id_color: 5 }, { url: "V1CollectHelmet2.webp", id_color: 5 }, { url: "V1CollectHelmet3.webp", id_color: 5 }, { url: "V1CollectHelmet4.webp", id_color: 5 }, { url: "V1CollectHelmet5.webp", id_color: 5 },
                        // Morado
                        { url: "V1CollectHelmet6.webp", id_color: 11 }, { url: "V1CollectHelmet7.webp", id_color: 11 }, { url: "V1CollectHelmet8.webp", id_color: 11 }, { url: "V1CollectHelmet9.webp", id_color: 11 }, { url: "V1CollectHelmet10.webp", id_color: 11 },
                        // Blanco
                        { url: "V1CollectHelmet11.webp", id_color: 1 }, { url: "V1CollectHelmet12.webp", id_color: 1 }, { url: "V1CollectHelmet13.webp", id_color: 1 }, { url: "V1CollectHelmet14.webp", id_color: 1 }, { url: "V1CollectHelmet15.webp", id_color: 1 },
                        // Azul
                        { url: "V1CollectHelmet16.webp", id_color: 3 }, { url: "V1CollectHelmet17.webp", id_color: 3 }, { url: "V1CollectHelmet18.webp", id_color: 3 }, { url: "V1CollectHelmet19.webp", id_color: 3 }, { url: "V1CollectHelmet20.webp", id_color: 3 }
                    ],
                },
            },
        });
        //Googgle 1
        await prisma.productos.create({
            data: {
                nombre: "Main Kairos Mirrored",
                tituloDescripcion: "See more with pro-level Vue dirt bike goggles",
                descripcion: "The Vue Vision Limited Edition Vivid Lens Goggles ensure the widest field of view...",
                precio: 30000,
                stock: 50,
                id_subcategoria: 2,
                especificaciones: {
                    create: [
                        //18
                        { especificacion: "All-new design offers a wide view port for unparalleled vision" },
                        { especificacion: "VLS™ (Variable Lens System) design allows transfer of standard and injection molded lenses in the same frame" },
                        { especificacion: "Triple-layer face foam with fleece liner" }, //20
                        { especificacion: "Lexan™ lens offers UV protection" },
                        { especificacion: "Strap-mounted third tear-off post" },
                        { especificacion: "Non-slip silicone strap" },
                        { especificacion: "Microfiber goggle bag included" },
                        { especificacion: "Mirror Lexan™ lens" }
                    ]
                },
                imagenes: {
                    create: [
                        { url: "MainKairos1.webp", id_color: 1 }, // Blanco
                        { url: "MainKairos2.webp", id_color: 5 }, // Verde
                        { url: "MainKairos3.webp", id_color: 4 } // Rojo
                    ]
                }
            }
        });
        //Google 2
        await prisma.productos.create({
            data: {
                nombre: "Airspace Drip Mirrored Lens Goggles",
                tituloDescripcion: "Casco ligero con ventilación avanzada y certificación DOT.",
                descripcion: "Casco ligero con ventilación avanzada y certificación DOT.",
                precio: 45000,
                stock: 50,
                id_subcategoria: 2,
                especificaciones: {
                    create: [
                        //26
                        { especificacion: "All-new design offers a wide viewport for unparalleled peripheral vision via enlarged outer frame and improved frame angle" },
                        { especificacion: "Outrigger design creates a secure fit to keep dust and debris out of the viewport" },
                        { especificacion: "Triple-layer face foam with fleece liner provides superior sweat absorption" },
                        { especificacion: "Injected lens offers roost protection" },
                        { especificacion: "6-pin lens retention system keeps the lens securely attached to the frame" },
                        { especificacion: "45 mm non-slip silicone strap improves grip on helmet" },
                        { especificacion: "3-post tear-off system ready" },
                        { especificacion: "Dark grey injected lens" },
                        { especificacion: "Additional clear lens included" },
                        { especificacion: "Protective nose guard is removable" }
                    ],
                    connect: [
                        { id_especificacion: 19 }, // "VLS™ (Variable Lens System)..."
                        { id_especificacion: 24 } // "Microfiber goggle bag included"
                    ]
                },
                imagenes: {
                    create: [
                        //Blanco
                        { url: "AirSpace1.webp", id_color: 1 },
                        //Negro
                        { url: "AirSpace2.webp", id_color: 2 },
                        //Anaranjado
                        { url: "AirSpace3.webp", id_color: 6 },
                        //Rojo
                        { url: "AirSpace4.webp", id_color: 4 },
                        //Verde
                        { url: "AirSpace5.webp", id_color: 5 },
                        //Verde Limon
                        { url: "AirSpace6.webp", id_color: 12 },
                        //Gris
                        { url: "AirSpace7.webp", id_color: 13 },
                        //Vino
                        { url: "AirSpace8.webp", id_color: 14 },
                        //Turquesa
                        { url: "AirSpace9.webp", id_color: 15 },
                        //Celeste
                        { url: "AirSpace10.webp", id_color: 16 }
                    ]
                }
            }
        });
        //Google 3
        await prisma.productos.create({
            data: {
                nombre: "Main Collect Mirror Lens Goggles",
                tituloDescripcion: "Casco ligero con ventilación avanzada y certificación DOT.",
                descripcion: "Casco ligero con ventilación avanzada y certificación DOT.",
                precio: 25000,
                stock: 50,
                id_subcategoria: 2,
                especificaciones: {
                    create: [
                        //36
                        { especificacion: "Wide view port provides exceptional peripheral vision" },
                        { especificacion: "Clear Lexan™ lens" },
                        { especificacion: "Meets EN1938:2010 standard" }
                    ],
                    connect: [
                        { id_especificacion: 19 }, // "VLS™ (Variable Lens System)..."
                        { id_especificacion: 20 }, // "Triple-layer face foam with fleece liner"
                        { id_especificacion: 21 }, // "Lexan™ lens offers UV protection"
                        { id_especificacion: 22 }, // "Strap-mounted third tear-off post"
                        { id_especificacion: 23 } // "Non-slip silicone strap"
                    ]
                },
                imagenes: {
                    create: [
                        //Anaranjado
                        { url: "CollectMirror2.webp", id_color: 6 },
                        //Blanco
                        { url: "CollectMirror3.webp", id_color: 1 },
                        //Turquesa
                        { url: "CollectMirror4.webp", id_color: 15 },
                        //Verde
                        { url: "CollectMirror5.webp", id_color: 5 }
                    ]
                }
            }
        });
        //Googles 4
        await prisma.productos.create({
            data: {
                nombre: "Main Goggles",
                tituloDescripcion: "Casco ligero con ventilación avanzada y certificación DOT.",
                descripcion: "Casco ligero con ventilación avanzada y certificación DOT.",
                precio: 25000,
                stock: 50,
                id_subcategoria: 2,
                especificaciones: {
                    connect: [
                        { id_especificacion: 36 }, // "Wide view port provides exceptiona..."
                        { id_especificacion: 19 }, // "VLS™ (Variable Lens System) design."
                        { id_especificacion: 20 }, // "Triple-layer face foam with fleece liner"
                        { id_especificacion: 21 }, // "Lexan™ lens offers UV protection"
                        { id_especificacion: 22 }, // "Strap-mounted third tear-off post"
                        { id_especificacion: 23 }, // "Non-slip silicone strap"
                        { id_especificacion: 37 }, // "Clear Lexan™ lens"
                        { id_especificacion: 38 } // "Meets EN1938:2010 standard"
                    ]
                },
                imagenes: {
                    create: [
                        //Azul
                        { url: "MainGoogles2.webp", id_color: 3 },
                        //Negro
                        { url: "MainGoogles3.webp", id_color: 2 },
                        //Rosado
                        { url: "MainGoogles4.webp", id_color: 7 },
                        //Rojo
                        { url: "MainGoogles5.webp", id_color: 4 },
                        //Anaranjado
                        { url: "MainGoogles6.webp", id_color: 6 },
                        //Blanco
                        { url: "MainGoogles7.webp", id_color: 1 },
                        //Verde
                        { url: "MainGoogles8.webp", id_color: 5 }
                    ]
                }
            }
        });
        //Googles 5
        await prisma.productos.create({
            data: {
                nombre: "Main Mirrored",
                tituloDescripcion: "Casco ligero con ventilación avanzada y certificación DOT.",
                descripcion: "Casco ligero con ventilación avanzada y certificación DOT.",
                precio: 30000,
                stock: 50,
                id_subcategoria: 2, // Googgles Fox
                especificaciones: {
                    connect: [
                        { id_especificacion: 36 }, // "Wide view port provides exceptiona..."
                        { id_especificacion: 19 }, // "VLS™ (Variable Lens System) design."
                        { id_especificacion: 20 }, // "Triple-layer face foam with fleece liner"
                        { id_especificacion: 21 }, // "Lexan™ lens offers UV protection"
                        { id_especificacion: 22 }, // "Strap-mounted third tear-off post"
                        { id_especificacion: 23 }, // "Non-slip silicone strap"
                        { id_especificacion: 37 }, // "Clear Lexan™ lens"
                        { id_especificacion: 38 } // "Meets EN1938:2010 standard"
                    ]
                },
                imagenes: {
                    create: [
                        //Rosado
                        { url: "MainMirrored1.webp", id_color: 7 },
                        //Rojo
                        { url: "MainMirrored2.webp", id_color: 4 },
                        //Anaranjado
                        { url: "MainMirrored3.webp", id_color: 6 },
                        //Verde
                        { url: "MainMirrored4.webp", id_color: 5 }
                    ]
                }
            }
        });
        //Exhaust 1
        await prisma.productos.create({
            data: {
                nombre: "Exhaust Yoshimura CRF250F/300F RS-2",
                tituloDescripcion: "STAINLESS FULL EXHAUST, W/ ALUMINUM MUFFLER",
                descripcion: "CRF250F 19-25 / CRF300F RS-2 STAINLESS FULL EXHAUST, W/ ALUMINUM MUFFLER",
                precio: 25000,
                stock: 50,
                id_subcategoria: 4, // Exhaust Yoshinura
                especificaciones: {
                    create: [
                        //39
                        { especificacion: "Honda CRF250F 2019" },
                        { especificacion: "Honda CRF250F 2020" },
                        { especificacion: "Honda CRF250F 2021" },
                        { especificacion: "Honda CRF250F 2022" },
                        { especificacion: "Honda CRF250F 2023" },
                        { especificacion: "Honda CRF250F 2024" },
                        { especificacion: "Honda CRF300F 2025" },
                        { especificacion: "Honda CRF300F 2026" }
                    ]
                },
                imagenes: {
                    create: [
                        { url: "YoshimuraCRF250F2.webp", id_color: 13 },
                        { url: "YoshimuraCRF250F3.webp", id_color: 13 },
                        { url: "YoshimuraCRF250F4.webp", id_color: 13 },
                        { url: "YoshimuraCRF250F5.webp", id_color: 13 },
                    ]
                }
            }
        });
        //Exhaust 2
        await prisma.productos.create({
            data: {
                nombre: "Exhaust Yoshimura CRF300L RS-12",
                tituloDescripcion: "STAINLESS SLIP-ON EXHAUST, W/ STAINLESS MUFFLER",
                descripcion: "CRF300L/RALLY 21-25 RACE RS-12 STAINLESS SLIP-ON EXHAUST, W/ STAINLESS MUFFLER",
                precio: 463000,
                stock: 50,
                id_subcategoria: 4, // Exhaust Yoshinura
                especificaciones: {
                    create: [
                        //47
                        { especificacion: "Honda CRF300L 2021" },
                        { especificacion: "Honda CRF300L 2022" },
                        { especificacion: "Honda CRF300L 2023" },
                        { especificacion: "Honda CRF300L 2024" },
                        { especificacion: "Honda CRF300L 2025" },
                        { especificacion: "Honda CRF300L Rally 2021" },
                        { especificacion: "Honda CRF300L Rally 2022" },
                        { especificacion: "Honda CRF300L Rally 2023" },
                        { especificacion: "Honda CRF300L Rally 2024" },
                        { especificacion: "Honda CRF300L Rally 2025" }
                    ]
                },
                imagenes: {
                    create: [
                        { url: "YoshimuraCRF300L2.webp", id_color: 13 },
                        { url: "YoshimuraCRF300L3.webp", id_color: 13 },
                        { url: "YoshimuraCRF300L4.webp", id_color: 13 },
                        { url: "YoshimuraCRF300L5.webp", id_color: 13 },
                    ]
                }
            }
        });
        //Exhaust 3
        await prisma.productos.create({
            data: {
                nombre: "CRF450R/RX 25-26 RS-12 STAINLESS FULL EXHAUST, W/ STAINLESS MUFFLER",
                tituloDescripcion: "CRF450R/RX 25-26 RS-12 STAINLESS FULL EXHAUST, W/ STAINLESS MUFFLER",
                descripcion: "CRF450R/RX 25-26 RS-12 STAINLESS FULL EXHAUST, W/ STAINLESS MUFFLER",
                precio: 650000,
                stock: 50,
                id_subcategoria: 4, // Exhaust Yoshinura
                especificaciones: {
                    create: [
                        //57
                        { especificacion: "Honda CRF450R 2025" },
                        { especificacion: "Honda CRF450R 2025" },
                        { especificacion: "Honda CRF450RX 2025" },
                        { especificacion: "Honda CRF450RX 2026" }
                    ]
                },
                imagenes: {
                    create: [
                        { url: "CRF450R.webp", id_color: 13 },
                        { url: "CRF450R1.webp", id_color: 13 },
                        { url: "CRF450R2.webp", id_color: 13 },
                        { url: "CRF450R3.webp", id_color: 13 },
                    ]
                }
            }
        });
        //Exhaust 4
        await prisma.productos.create({
            data: {
                nombre: "Exhaust Yoshimura TRANSALP 2024 RS3 ",
                tituloDescripcion: "STAINLESS SLIP-ON EXHAUST, W/ STAINLESS MUFFLER",
                descripcion: "TRANSALP 2024 RS-12 STAINLESS SLIP-ON EXHAUST, W/ STAINLESS MUFFLER",
                precio: 380000,
                stock: 50,
                id_subcategoria: 4, // Exhaust Yoshinura
                especificaciones: {
                    create: [
                        //61
                        { especificacion: "Honda Transalp 2024" },
                        { especificacion: "Honda Transalp 2025" },
                        { especificacion: "Honda Transalp 2026" }
                    ]
                },
                imagenes: {
                    create: [
                        { url: "TRANSALP32024RS1.webp", id_color: 13 },
                        { url: "TRANSALP2024RS2.webp", id_color: 13 },
                        { url: "TRANSALP2024RS3.webp", id_color: 13 }
                    ]
                }
            }
        });
        //Exhaust 5
        await prisma.productos.create({
            data: {
                nombre: "YZ450F 23-25 RS-12 STAINLESS FULL EXHAUST, W/ ALUMINUM MUFFLER",
                tituloDescripcion: "YZ450F 23-25 RS-12 STAINLESS FULL EXHAUST, W/ ALUMINUM MUFFLER",
                descripcion: "YZ450F 23-25 RS-12 STAINLESS FULL EXHAUST, W/ ALUMINUM MUFFLER",
                precio: 650000,
                stock: 50,
                id_subcategoria: 4, // Exhaust Yoshinura
                especificaciones: {
                    create: [
                        //64
                        { especificacion: "Yamaha YZ450F 2023" },
                        { especificacion: "Yamaha YZ450F 2024" },
                        { especificacion: "Yamaha YZ450F 2025" }
                    ]
                },
                imagenes: {
                    create: [
                        { url: "YZ450F4.webp", id_color: 13 },
                        { url: "YZ450F3.webp", id_color: 13 },
                        { url: "YZ450F2.webp", id_color: 13 },
                        { url: "YZ450F1.webp", id_color: 13 }
                    ]
                }
            }
        });
        //Exhaust 6
        await prisma.productos.create({
            data: {
                nombre: "STAINLESS STEEL ALUM. FACT-4.1 RCT W/R.CARBON CAP FULL SYSTEM",
                tituloDescripcion: "STAINLESS STEEL ALUM. FACT-4.1 RCT W/R.CARBON CAP FULL SYSTEM",
                descripcion: "Disponible únicamente por pedido especial. Contáctanos para más información sobre disponibilidad y tiempo de entrega.",
                precio: 0,
                stock: 50,
                id_subcategoria: 4, // Exhaust Yoshinura
                especificaciones: {
                    create: [
                        //67
                        { especificacion: "HONDA CRF450R 2021" },
                        { especificacion: "HONDA CRF450R 2022" },
                        { especificacion: "HONDA CRF450R 2023" },
                        { especificacion: "HONDA CRF450R 2024" },
                        { especificacion: "HONDA CRF450R 2025" },
                        { especificacion: "HONDA CRF450R 2026" },
                        { especificacion: "HONDA CRF450RX 2021" },
                        { especificacion: "HONDA CRF450RX 2022" },
                        { especificacion: "HONDA CRF450RX 2023" },
                        { especificacion: "HONDA CRF450RX 2024" },
                        { especificacion: "HONDA CRF450RX 2025" },
                        { especificacion: "HONDA CRF450RX 2026" }
                    ]
                },
                imagenes: {
                    create: [
                        { url: "STAINLESSSTEELALUM3.webp", id_color: 13 },
                        { url: "STAINLESSSTEELALUM2.webp", id_color: 13 },
                        { url: "STAINLESSSTEELALUM1.webp", id_color: 13 }
                    ]
                }
            }
        });
        //Exhaust 7
        await prisma.productos.create({
            data: {
                nombre: "FACTORY 4.1 RCT TITANIUM ANODIZED FULL SYSTEM W CARBON",
                tituloDescripcion: "FACTORY 4.1 RCT TITANIUM ANODIZED FULL SYSTEM W CARBON",
                descripcion: "Disponible únicamente por pedido especial. Contáctanos para más información sobre disponibilidad y tiempo de entrega.",
                precio: 0,
                stock: 50,
                id_subcategoria: 4, // Exhaust Yoshinura
                especificaciones: {
                    connect: [
                        { id_especificacion: 67 }, // "Honda CRF450R 2021"
                        { id_especificacion: 68 }, // "Honda CRF450RX 2021"
                        { id_especificacion: 69 }, // "Honda CRF450R 2022"
                        { id_especificacion: 70 }, // "Honda CRF450RX 2022"
                        { id_especificacion: 71 }, // "Honda CRF450R 2023"
                        { id_especificacion: 72 }, // "Honda CRF450RX 2023"
                        { id_especificacion: 73 }, // "Honda CRF450R 2024"
                        { id_especificacion: 74 }, // "Honda CRF450RX 2024"
                        { id_especificacion: 75 }, // "Honda CRF450R 2025"
                        { id_especificacion: 76 }, // "Honda CRF450RX 2025"
                        { id_especificacion: 77 }, // "Honda CRF450R 2026"
                        { id_especificacion: 78 } // "Honda CRF450RX 2026"
                    ]
                },
                imagenes: {
                    create: [
                        { url: "FACTORY4.1RCTTITANIUM2.webp", id_color: 13 },
                        { url: "FACTORY4.1RCTTITANIUMCARBON1.webp", id_color: 13 }
                    ]
                }
            }
        });
        //Exhaust 8
        await prisma.productos.create({
            data: {
                nombre: "FACTORY 4.1 RCT TITANIUM ANODIZED SL (SLIP-ON) W CARBON CAP",
                tituloDescripcion: "FACTORY 4.1 RCT TITANIUM ANODIZED SL (SLIP-ON) W CARBON CAP",
                descripcion: "Disponible únicamente por pedido especial. Contáctanos para más información sobre disponibilidad y tiempo de entrega.",
                precio: 0,
                stock: 50,
                id_subcategoria: 4, // Exhaust Yoshinura
                especificaciones: {
                    connect: [
                        { id_especificacion: 67 }, // "Honda CRF450R 2021"
                        { id_especificacion: 68 }, // "Honda CRF450RX 2021"
                        { id_especificacion: 69 }, // "Honda CRF450R 2022"
                        { id_especificacion: 70 }, // "Honda CRF450RX 2022"
                        { id_especificacion: 71 }, // "Honda CRF450R 2023"
                        { id_especificacion: 72 }, // "Honda CRF450RX 2023"
                        { id_especificacion: 73 }, // "Honda CRF450R 2024"
                        { id_especificacion: 74 }, // "Honda CRF450RX 2024"
                        { id_especificacion: 75 }, // "Honda CRF450R 2025"
                        { id_especificacion: 76 }, // "Honda CRF450RX 2025"
                        { id_especificacion: 77 }, // "Honda CRF450R 2026"
                        { id_especificacion: 78 } // "Honda CRF450RX 2026"
                    ]
                },
                imagenes: {
                    create: [
                        { url: "FACTORY4.1RCTTITANIUMANODIZEDSL3.webp", id_color: 13 },
                        { url: "FACTORY4.1RCTTITANIUMANODIZEDSL2.webp", id_color: 13 },
                        { url: "FACTORY4.1RCTTITANIUMANODIZEDSL.webp", id_color: 13 },
                    ]
                }
            }
        });
    }
    catch (error) {
        throw error;
    }
};
main()
    .then(async () => {
    await prisma.$disconnect();
})
    .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
});

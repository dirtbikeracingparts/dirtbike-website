
import { PrismaClient } from "@prisma/client";
import { categorias } from "./seeds/categorias";
import { subcategorias } from "./seeds/subcategorias";
import { colores } from "./seeds/colores";
import { materialesCare } from "./seeds/materialesCare";
const prisma = new PrismaClient();
const main = async () => {
  try {
    // Categorías
    await prisma.categoria.createMany({
      data: categorias,
      skipDuplicates: true,
    });

    // Subcategorías
    await prisma.subcategoria.createMany({
      data: subcategorias.filter((item) => item !== undefined),
      skipDuplicates: true,
    });

    // Colores
    await prisma.colores.createMany({
      data: colores,
      skipDuplicates: true,
    });

    // Materiales Care
    await prisma.materialescare.createMany({
      data: materialesCare,
      skipDuplicates: true,
    });

    //Casco 1
    await prisma.productos.create({
      data: {
        nombre: "V Core Helmet",
        tituloDescripcion: "Ofreciendo rendimiento y comodidad a todos los conductores de motos de cross",
        descripcion:
          "Con un rendimiento líder en su clase, el casco V1 Core ofrece características, seguridad y comodidad de vanguardia para los pilotos habituales, lo que lo convierte en uno de los cascos de motocross más competitivos del mercado. Combinando seguridad, ajuste y sensación, eleva una vez más el listón como casco económico con una visión de rendimiento",
        precio: 85000,
        stock: 50,
        id_subcategoria: 1,
        especificaciones: {
          create: [
            { especificacion: "Equipada con Mips®"},
            { especificacion: "El sistema de liberación de visera está diseñado para liberarse en caso de choque."},
            { especificacion: "Construcción ligera de carcasa de policarbonato moldeado por inyección y ABS"},
            { especificacion: "4 tamaños de carcasa y 5 de EPS para un ajuste preciso"},
            { especificacion: "Forro cómodo y almohadillas para las mejillas extraíbles y lavables"}, 
            { especificacion: "9 entradas de aire y 4 salidas de aire para un flujo de aire óptimo"},
            { especificacion: "Cumple con las certificaciones DOT"}
          ],
        },
        certificaciones:{
          create: [
            { certificacion: "Exceeds DOT"}
          ],
        },
        id_care: 1,
        imagenes: {
          create: [
            //Blanco 
            { url: "Imagen.webp", id_color: 1},{ url: "Imagen1.webp", id_color: 1},{ url: "Imagen2.webp", id_color: 1},{ url: "Imagen3.webp", id_color: 1},{ url: "Imagen4.webp", id_color: 1},
            //Negro
            { url: "Imagen5.webp", id_color: 2},{ url: "Imagen6.webp", id_color: 2},{ url: "Imagen7.webp", id_color: 2},{ url: "Imagen9.webp", id_color: 2},
            //Azul
            { url: "Imagen10.webp", id_color: 3},{ url: "Imagen11.webp", id_color: 3},{ url: "Imagen12.webp", id_color: 3},{ url: "Imagen14.webp", id_color: 3}
            //Rojo
            ,{ url: "Imagen15.webp", id_color: 4},{ url: "Imagen16.webp", id_color: 4},{ url: "Imagen18.webp", id_color: 4},{ url: "Imagen19.webp", id_color: 4}
          ],
        },
        cotizar: true
      },
    });

    //Casco 2
    await prisma.productos.create({
      data: {
        nombre: "V1 Shield Helmet",
        tituloDescripcion: "El nuevo estándar",
        descripcion:
          "El casco V1 Shield ofrece una gama de características avanzadas para mejorar la seguridad, el ajuste y la comodidad del conductor, lo que lo convierte en uno de los cascos de moto de nivel básico más competitivos y versátiles del mercado. Al cumplir con las nuevas certificaciones ECE 22.06 y DOT, estamos aquí para elevar sus estándares de ajuste y funcionalidad en todos los ámbitos",
        precio: 115000,
        stock: 50,
        id_subcategoria: 1,
        especificaciones: {
          create: [
            { especificacion: "Visera ajustable con tornillos laterales desmontables"}, 
            { especificacion: "Cubierta de ventilación bucal extraíble y mentonera acolchada de EVA"},
            { especificacion: "Se ha demostrado que el sistema de protección adicional Mips® reduce el movimiento de rotación cuando se implementa en un casco al absorber y redirigir energías y fuerzas que de otro modo se transmitirían al cerebro"},
            { especificacion: "La construcción liviana de la carcasa de policarbonato moldeado por inyección y ABS está diseñada para dispersar la energía en caso de choque"},
            { especificacion: "7 entradas de aire y 4 salidas de aire para un flujo de aire óptimo"},
            { especificacion: "Cumple con las certificaciones ECE 22.06 y DOT"},
          ],
          connect:[ 
            { id_especificacion: 4 },{ id_especificacion: 5 }  
          ],
        },
        id_care: 2,
        imagenes: {
          create: [
            //Rojo
            { url: "V1ShieldHelmet4.webp", id_color: 4},{ url: "V1ShieldHelmet25.webp", id_color: 4},{ url: "V1ShieldHelmet1.webp", id_color: 4},{ url: "V1ShieldHelmet2.webp", id_color: 4},{ url: "V1ShieldHelmet3.webp", id_color: 4},
            //Azul
            { url: "V1ShieldHelmet17.webp", id_color: 3},{ url: "V1ShieldHelmet15.webp", id_color: 3},{ url: "V1ShieldHelmet16.webp", id_color: 3},{ url: "V1ShieldHelmet18.webp", id_color: 3},{ url: "V1ShieldHelmet19.webp", id_color: 3},
            //Verde
            { url: "V1ShieldHelmet6.webp", id_color: 5},{ url: "V1ShieldHelmet9.webp", id_color: 5},{ url: "V1ShieldHelmet8.webp", id_color: 5},{ url: "V1ShieldHelmet10.webp", id_color: 5},{ url: "V1ShieldHelmet5.webp", id_color: 5},
            //Negro
            { url: "V1ShieldHelmet11.webp", id_color: 2},{ url: "V1ShieldHelmet12.webp", id_color: 2},{ url: "V1ShieldHelmet13.webp", id_color: 2},{ url: "V1ShieldHelmet14.webp", id_color: 2},
            //Anaranjado
            { url: "V1ShieldHelmet21.webp", id_color: 6},{ url: "V1ShieldHelmet22.webp", id_color: 6},{ url: "V1ShieldHelmet23.webp", id_color: 6},{ url: "V1ShieldHelmet24.webp", id_color: 6},{ url: "V1ShieldHelmet20.webp", id_color: 6},
            //Rosado
            { url: "V1ShieldHelmet30.webp", id_color: 7},{ url: "V1ShieldHelmet26.webp", id_color: 7},{ url: "V1ShieldHelmet27.webp", id_color: 7},{ url: "V1ShieldHelmet28.webp", id_color: 7},{ url: "V1ShieldHelmet29.webp", id_color: 7}
          ],
        },
      },
    });

    //Casco 3
    await prisma.productos.create({
    data: {
      nombre: "V1 Solid Helmet",
      tituloDescripcion: "El nuevo estándar",
      descripcion: "El casco V1 Solid ofrece una gama de características avanzadas para mejorar la seguridad, el ajuste y la comodidad del conductor, lo que lo convierte en uno de los cascos de moto de nivel básico más competitivos y versátiles del mercado. Al cumplir con las nuevas certificaciones ECE 22.06 y DOT, estamos aquí para elevar sus estándares de ajuste y funcionalidad en todos los ámbitos",
      precio: 100000,
      stock: 50,
      id_subcategoria: 1,
      especificaciones: {
        create: [
          { especificacion: "4 tamaños de carcasa y 6 tamaños de EPS para un ajuste preciso (adultos y jóvenes)"}, 
          { especificacion: "Almohadillas para las mejillas personalizables"},
          { especificacion: "Kit para clima frío disponible (se vende por separado)"},
          { especificacion: "Cierre de correa de barbilla con anillo en D de acero"}
        ],
        connect:[ 
          { id_especificacion: 1 }, // "Cumple con las certificaciones ECE 22.06 y DOT"
          { id_especificacion: 2 }, // "Equipada con Mips®"
          { id_especificacion: 4 }, // "4 tamaños de carcasa y 5 de EPS..."
          { id_especificacion: 5 }  // "Forro cómodo y almohadillas..."
        ],
      },
      id_care: 3,
      imagenes: {
        create: [
          // Negro Brillante
          { url: "V1SolidHelmet5.webp", id_color: 8}, { url: "V1SolidHelmet1.webp", id_color: 8}, { url: "V1SolidHelmet2.webp", id_color: 8}, { url: "V1SolidHelmet3.webp", id_color: 8}, { url: "V1SolidHelmet4.webp", id_color: 8},
          // Negro Mate
          { url: "V1SolidHelmet6.webp", id_color: 9}, { url: "V1SolidHelmet7.webp", id_color: 9}, { url: "V1SolidHelmet8.webp", id_color: 9}, { url: "V1SolidHelmet9.webp", id_color: 9}, { url: "V1SolidHelmet10.webp", id_color: 9},
          // Blanco
          { url: "V1SolidHelmet16.webp", id_color: 1}, { url: "V1SolidHelmet12.webp", id_color: 1}, { url: "V1SolidHelmet13.webp", id_color: 1}, { url: "V1SolidHelmet14.webp", id_color: 1}, { url: "V1SolidHelmet15.webp", id_color: 1},
          // Café
          { url: "V1SolidHelmet20.webp", id_color: 10}, { url: "V1SolidHelmet21.webp", id_color: 10}, { url: "V1SolidHelmet17.webp", id_color: 10}, { url: "V1SolidHelmet18.webp", id_color: 10}, { url: "V1SolidHelmet19.webp", id_color: 10}
        ],
      },
    },
  });

    // Casco 4
    await prisma.productos.create({
    data: {
      nombre: "V1 Kairos Helmet",
      tituloDescripcion: "El nuevo estándar",
      descripcion: "El casco V1 Kairos ofrece una gama de características avanzadas para mejorar la seguridad, el ajuste y la comodidad del conductor, lo que lo convierte en uno de los cascos de moto de nivel básico más competitivos y versátiles del mercado. Al cumplir con las nuevas certificaciones ECE 22.06 y DOT, estamos aquí para elevar sus estándares de ajuste y funcionalidad en todos los ámbitos",
      precio: 117000,
      stock: 50,
      id_subcategoria: 1,
      especificaciones: {
        connect:[ 
          { id_especificacion: 3 }, // "Se ha demostrado que el sistema de protección adicional Mips®..."
          { id_especificacion: 6 }, // "Visera ajustable con tornillos laterales desmontables"
          { id_especificacion: 7 }, // "La construcción liviana de la carcasa..."
          { id_especificacion: 4 }, // "4 tamaños de carcasa y 5 de EPS..."
          { id_especificacion: 5 }, // "Forro cómodo y almohadillas..."
          { id_especificacion: 8 }, // "Cubierta de ventilación bucal extraíble..."
          { id_especificacion: 9 }, // "7 entradas de aire y 4 salidas..."
          { id_especificacion: 1 }  // "Cumple con las certificaciones ECE 22.06 y DOT"
        ],
      },
      id_care: 2,
      imagenes: {
        create: [
          // Negro
          { url: "V1KairosHelmet2.webp", id_color: 2}, { url: "V1KairosHelmet3.webp", id_color: 2}, { url: "V1KairosHelmet4.webp", id_color: 2}, { url: "V1KairosHelmet5.webp", id_color: 2}, { url: "V1KairosHelmet6.webp", id_color: 2},
          // Blanco
          { url: "V1KairosHelmet7.webp", id_color: 1}, { url: "V1KairosHelmet8.webp", id_color: 1}, { url: "V1KairosHelmet9.webp", id_color: 1}, { url: "V1KairosHelmet10.webp", id_color: 1}, { url: "V1KairosHelmet11.webp", id_color: 1},
          // Verde
          { url: "V1KairosHelmet12.webp", id_color: 5}, { url: "V1KairosHelmet13.webp", id_color: 5}, { url: "V1KairosHelmet14.webp", id_color: 5}, { url: "V1KairosHelmet15.webp", id_color: 5}, { url: "V1KairosHelmet1.webp", id_color: 5}
        ],
      },
    },
  });

  //Casco 5
  await prisma.productos.create({
    data: {
      nombre: "V1 Collect Helmet",
      tituloDescripcion: "El nuevo estándar",
      descripcion: "El casco V1 Collect ofrece una gama de características avanzadas para mejorar la seguridad, el ajuste y la comodidad del conductor, lo que lo convierte en uno de los cascos de moto de nivel básico más competitivos y versátiles del mercado. Al cumplir con las nuevas certificaciones ECE 22.06 y DOT, estamos aquí para elevar sus estándares de ajuste y funcionalidad en todos los ámbitos",
      precio: 115000,
      stock: 50,
      id_subcategoria: 1,
      especificaciones: {
        connect:[ 
          { id_especificacion: 3 }, // "Se ha demostrado que el sistema de protección adicional Mips®..."
          { id_especificacion: 6 }, // "Visera ajustable con tornillos laterales desmontables"
          { id_especificacion: 7 }, // "La construcción liviana de la carcasa..."
          { id_especificacion: 4 }, // "4 tamaños de carcasa y 5 de EPS..."
          { id_especificacion: 5 }, // "Forro cómodo y almohadillas..."
          { id_especificacion: 8 }, // "Cubierta de ventilación bucal extraíble..."
          { id_especificacion: 9 }, // "7 entradas de aire y 4 salidas..."
          { id_especificacion: 1 }  // "Cumple con las certificaciones ECE 22.06 y DOT"
        ],
      },
      id_care: 2,
      imagenes: {
        create: [
          // Verde
          { url: "V1CollectHelmet21.webp", id_color: 5}, { url: "V1CollectHelmet2.webp", id_color: 5}, { url: "V1CollectHelmet3.webp", id_color: 5}, { url: "V1CollectHelmet4.webp", id_color: 5}, { url: "V1CollectHelmet5.webp", id_color: 5},
          // Morado
          { url: "V1CollectHelmet6.webp", id_color: 11}, { url: "V1CollectHelmet7.webp", id_color: 11}, { url: "V1CollectHelmet8.webp", id_color: 11}, { url: "V1CollectHelmet9.webp", id_color: 11}, { url: "V1CollectHelmet10.webp", id_color: 11},
          // Blanco
          { url: "V1CollectHelmet11.webp", id_color: 1}, { url: "V1CollectHelmet12.webp", id_color: 1}, { url: "V1CollectHelmet13.webp", id_color: 1}, { url: "V1CollectHelmet14.webp", id_color: 1}, { url: "V1CollectHelmet15.webp", id_color: 1},
          // Azul
          { url: "V1CollectHelmet16.webp", id_color: 3}, { url: "V1CollectHelmet17.webp", id_color: 3}, { url: "V1CollectHelmet18.webp", id_color: 3}, { url: "V1CollectHelmet19.webp", id_color: 3}, { url: "V1CollectHelmet20.webp", id_color: 3}
        ],
      },
    },
  });

  //Googgle 1
  await prisma.productos.create({
    data: {
      nombre: "Main Kairos Mirrored",
      tituloDescripcion: "Vea más con las gafas de motocross Vue de nivel profesional.",
      descripcion: "Las gafas Vue Vision Edición Limitada con Lentes Vivid garantizan el campo de visión más amplio de nuestras gafas y reducen las distracciones laterales. Cuentan con una lente precurvada de policarbonato moldeado por inyección para una claridad óptica sin distorsiones y una mayor resistencia a los impactos. Para cambiar y quitar las lentes, las gafas Vue utilizan nuestro sistema TruLock. Las pestañas giratorias del sistema permiten cambiar las lentes en segundos. Estas gafas de nivel profesional se completan con una correa de 45 mm, un sistema de ventilación de alto flujo de 360° que te mantiene fresco y reduce el empañamiento, y una cómoda espuma de 3 capas para evitar que el sudor entre en tus ojos. Se combinan con la tecnología de lentes VIVID, que garantiza una visión excelente incluso en condiciones de luz y terreno impredecibles",
      precio: 30000,
      stock: 50,
      id_subcategoria: 2,
      especificaciones: {
        create: [
          //18
          { especificacion: "El diseño totalmente nuevo ofrece un amplio campo de visión para una visión sin igual"},
          { especificacion: "El diseño VLS™ (Sistema de Lentes Variables) permite la transferencia de lentes estándar y moldeadas por inyección en la misma montura"},
          { especificacion: "Espuma facial de triple capa con forro polar"}, //20
          { especificacion: "La lente Lexan™ ofrece protección UV"},
          { especificacion: "Tercer poste desprendible montado en correa"},
          { especificacion: "Correa de silicona antideslizante"},
          { especificacion: "Incluye bolsa de microfibra para gafas"},
          { especificacion: "Lente Mirror Lexan™"}
        ]
      },
      imagenes: {
        create: [
          { url: "MainKairos1.webp", id_color: 1},   // Blanco
          { url: "MainKairos2.webp", id_color: 5},   // Verde
          { url: "MainKairos3.webp", id_color: 4}    // Rojo
        ]
      }
    }
  });

  //Google 2
  await prisma.productos.create({
    data: {
      nombre: "Airspace Drip Mirrored Lens Goggles",
      tituloDescripcion: "Las gafas de moto con la mejor relación calidad-precio",
      descripcion: "En relación calidad-precio, nuestras gafas Main Mirrored Lens son las más rentables del mercado e incorporan el sistema de lentes variables (VLS™). El VLS™ permite que tus gafas sean compatibles tanto con lentes estándar (de serie) como con lentes moldeadas por inyección (se venden por separado) en la misma montura. Con un amplio campo de visión, espuma de triple capa y función de lentes desprendibles, son una apuesta segura para la pista, a la vez que son asequibles para el bolsillo",
      precio: 45000,
      stock: 50,
      id_subcategoria: 2,
      especificaciones: {
        create: [
          //26
          { especificacion: "El nuevo diseño ofrece un amplio campo de visión para una visión periférica sin igual gracias a un marco exterior ampliado y un ángulo de marco mejorado"},
          { especificacion: "El diseño de los soportes laterales crea un ajuste seguro para mantener el polvo y los residuos fuera del visor"},
          { especificacion: "La espuma facial de triple capa con forro polar proporciona una absorción superior del sudor"},
          { especificacion: "La lente inyectada ofrece protección contra el roedor"},
          { especificacion: "El sistema de sujeción de lentes de 6 pines mantiene la lente firmemente unida a la montura"},
          { especificacion: "La correa de silicona antideslizante de 45 mm mejora el agarre al casco"},
          { especificacion: "Preparado para sistema de desprendimiento de 3 postes"},
          { especificacion: "Lente inyectada gris oscuro"},
          { especificacion: "Lente transparente adicional incluida"},
          { especificacion: "El protector nasal es extraíble"}
        ],
        connect: [
          { id_especificacion: 19 }, // "VLS™ (Variable Lens System)..."
          { id_especificacion: 24 }  // "Microfiber goggle bag included"
        ]
      },
      imagenes: {
        create: [
          //Blanco
          { url: "AirSpace1.webp", id_color: 1},
          //Negro
          { url: "AirSpace2.webp", id_color: 2},
          //Anaranjado
          { url: "AirSpace3.webp", id_color: 6},
          //Rojo
          { url: "AirSpace4.webp", id_color: 4},
          //Verde
          { url: "AirSpace5.webp", id_color: 5},
          //Verde Limon
          { url: "AirSpace6.webp", id_color: 12},
          //Gris
          { url: "AirSpace7.webp", id_color: 13},
          //Vino
          { url: "AirSpace8.webp", id_color: 14},
          //Turquesa
          { url: "AirSpace9.webp", id_color: 15}, 
          //Celeste
          { url: "AirSpace10.webp", id_color: 16}
        ]
      }
    }
  });

  //Google 3
  await prisma.productos.create({
    data: {
      nombre: "Main Collect Mirror Lens Goggles",
      tituloDescripcion: "Las gafas de moto con la mejor relación calidad-precio",
      descripcion: "En relación calidad-precio, nuestras gafas Main Mirrored Lens son las más rentables del mercado e incorporan el sistema de lentes variables (VLS™). El VLS™ permite que tus gafas sean compatibles tanto con lentes estándar (de serie) como con lentes moldeadas por inyección (se venden por separado) en la misma montura. Con un amplio campo de visión, espuma de triple capa y función de lentes desprendibles, son una apuesta segura para la pista, a la vez que son asequibles para el bolsillo",
      precio: 25000,
      stock: 50,
      id_subcategoria: 2,
      especificaciones: {
        create: [
          //36
          { especificacion: "El amplio campo de visión proporciona una visión periférica excepcional"},
          { especificacion: "Lente Lexan™ transparente"},
          { especificacion: "Cumple con la norma EN1938:2010"}
        ],
        connect: [
          { id_especificacion: 19 }, // "VLS™ (Variable Lens System)..."
          { id_especificacion: 20 }, // "Triple-layer face foam with fleece liner"
          { id_especificacion: 21 }, // "Lexan™ lens offers UV protection"
          { id_especificacion: 22 }, // "Strap-mounted third tear-off post"
          { id_especificacion: 23 }  // "Non-slip silicone strap"
        ]
      },
      imagenes: {
        create: [
          //Anaranjado
          { url: "CollectMirror2.webp", id_color: 6},
          //Blanco
          { url: "CollectMirror3.webp", id_color: 1},
          //Turquesa
          { url: "CollectMirror4.webp", id_color: 15},
          //Verde
          { url: "CollectMirror5.webp", id_color: 5}
        ]
      }
    }
  });

  //Googles 4
  await prisma.productos.create({
    data: {
      nombre: "Main Goggles",
      tituloDescripcion: "Las gafas de moto con la mejor relación calidad-precio",
      descripcion: "En relación calidad-precio, nuestras gafas Main Mirrored Lens son las más rentables del mercado e incorporan el sistema de lentes variables (VLS™). El VLS™ permite que tus gafas sean compatibles tanto con lentes estándar (de serie) como con lentes moldeadas por inyección (se venden por separado) en la misma montura. Con un amplio campo de visión, espuma de triple capa y función de lentes desprendibles, son una apuesta segura para la pista, a la vez que son asequibles para el bolsillo",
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
          { id_especificacion: 38 }  // "Meets EN1938:2010 standard"
          
        ]
      },
      imagenes: {
        create: [
          //Azul
          { url: "MainGoogles2.webp", id_color: 3},
          //Negro
          { url: "MainGoogles3.webp", id_color: 2},
          //Rosado
          { url: "MainGoogles4.webp", id_color: 7},
          //Rojo
          { url: "MainGoogles5.webp", id_color: 4},
          //Anaranjado
          { url: "MainGoogles6.webp", id_color: 6},
          //Blanco
          { url: "MainGoogles7.webp", id_color: 1},
          //Verde
          { url: "MainGoogles8.webp", id_color: 5}
        ]
      }
    }
  });

  //Googles 5
  await prisma.productos.create({
    data: {
      nombre: "Main Mirrored",
      tituloDescripcion: "Las gafas de moto con la mejor relación calidad-precio",
      descripcion: "En relación calidad-precio, nuestras gafas Main Mirrored Lens son las más rentables del mercado e incorporan el sistema de lentes variables (VLS™). El VLS™ permite que tus gafas sean compatibles tanto con lentes estándar (de serie) como con lentes moldeadas por inyección (se venden por separado) en la misma montura. Con un amplio campo de visión, espuma de triple capa y función de lentes desprendibles, son una apuesta segura para la pista, a la vez que son asequibles para el bolsillo",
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
          { id_especificacion: 38 }  // "Meets EN1938:2010 standard"
          
        ]
      },
      imagenes: {
        create: [
          //Rosado
          { url: "MainMirrored1.webp", id_color: 7}, 
          //Rojo
          { url: "MainMirrored2.webp", id_color: 4}, 
          //Anaranjado
          { url: "MainMirrored3.webp", id_color: 6},
          //Verde
          { url: "MainMirrored4.webp", id_color: 5}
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
      id_subcategoria: 5, // Exhaust Yoshinura
      especificaciones: {
        create: [
          //39
          { especificacion: "Honda CRF250F 2019"},
          { especificacion: "Honda CRF250F 2020"},
          { especificacion: "Honda CRF250F 2021"},
          { especificacion: "Honda CRF250F 2022"},
          { especificacion: "Honda CRF250F 2023"},
          { especificacion: "Honda CRF250F 2024"},
          { especificacion: "Honda CRF300F 2025"},
          { especificacion: "Honda CRF300F 2026"}
        ]
      },
      imagenes: {
        create: [
          { url: "YoshimuraCRF250F2.webp", id_color: 13},
          { url: "YoshimuraCRF250F3.webp", id_color: 13},
          { url: "YoshimuraCRF250F4.webp", id_color: 13},
          { url: "YoshimuraCRF250F5.webp", id_color: 13},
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
      id_subcategoria: 5, // Exhaust Yoshinura
      especificaciones: {
        create: [
          //47
          { especificacion: "Honda CRF300L 2021"},
          { especificacion: "Honda CRF300L 2022"},
          { especificacion: "Honda CRF300L 2023"},
          { especificacion: "Honda CRF300L 2024"},
          { especificacion: "Honda CRF300L 2025"},
          { especificacion: "Honda CRF300L Rally 2021"},
          { especificacion: "Honda CRF300L Rally 2022"},
          { especificacion: "Honda CRF300L Rally 2023"},
          { especificacion: "Honda CRF300L Rally 2024"},
          { especificacion: "Honda CRF300L Rally 2025"}
        ]
      },
      imagenes: {
        create: [
          { url: "YoshimuraCRF300L2.webp", id_color: 13},
          { url: "YoshimuraCRF300L3.webp", id_color: 13},
          { url: "YoshimuraCRF300L4.webp", id_color: 13},
          { url: "YoshimuraCRF300L5.webp", id_color: 13},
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
      id_subcategoria: 5, // Exhaust Yoshinura
      especificaciones: {
        create: [
          //57
          { especificacion: "Honda CRF450R 2025"},
          { especificacion: "Honda CRF450R 2025"},
          { especificacion: "Honda CRF450RX 2025"},
          { especificacion: "Honda CRF450RX 2026"}
        ]
      },
      imagenes: {
        create: [
          { url: "CRF450R.webp", id_color: 13},
          { url: "CRF450R1.webp", id_color: 13},
          { url: "CRF450R2.webp", id_color: 13},
          { url: "CRF450R3.webp", id_color: 13},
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
      id_subcategoria: 5, // Exhaust Yoshinura
      especificaciones: {
        create: [
          //61
          { especificacion: "Honda Transalp 2024"},
          { especificacion: "Honda Transalp 2025"},
          { especificacion: "Honda Transalp 2026"}
        ]
      },
      imagenes: {
        create: [
          { url: "TRANSALP32024RS1.webp", id_color: 13},
          { url: "TRANSALP2024RS2.webp", id_color: 13},
          { url: "TRANSALP2024RS3.webp", id_color: 13}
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
      id_subcategoria: 5, // Exhaust Yoshinura
      especificaciones: {
        create: [
          //64
          { especificacion: "Yamaha YZ450F 2023"},
          { especificacion: "Yamaha YZ450F 2024"},
          { especificacion: "Yamaha YZ450F 2025"}
        ],
        connect: [
          
        ],
      },
      imagenes: {
        create: [
          { url: "YZ450F4.webp", id_color: 13},
          { url: "YZ450F3.webp", id_color: 13},
          { url: "YZ450F2.webp", id_color: 13},
          { url: "YZ450F1.webp", id_color: 13}
        ]
      }
    }
  });

  //Exhaust 6
  await prisma.productos.create({
    data: {
      nombre: "CRF300L 21-25 RACE RS-12 STAINLESS FULL EXHAUST, W STAINLESS MUFFLER",
      tituloDescripcion: "CRF300L 21-25 RACE RS-12 STAINLESS FULL EXHAUST, W STAINLESS MUFFLER",
      descripcion: "Disponible únicamente por pedido especial. Contáctanos para más información sobre disponibilidad y tiempo de entrega",
      precio: 650000,
      stock: 50,
      id_subcategoria: 5, // Exhaust Yoshinura
      especificaciones: {
        connect: [
          { id_especificacion: 47 }, // "Honda CRF300L 2021"
          { id_especificacion: 48 }, // "Honda CRF300L 2022"
          { id_especificacion: 49 }, // "Honda CRF300L 2023"  
          { id_especificacion: 50 }, // "Honda CRF300L 2024"
          { id_especificacion: 51 },  // "Honda CRF300L 2025"
          { id_especificacion: 52 }, // "Honda CRF300L Rally 2021"
          { id_especificacion: 53 }, // "Honda CRF300L Rally 2022"
          { id_especificacion: 54 }, // "Honda CRF300L Rally 2023"
          { id_especificacion: 55 }, // "Honda CRF300L Rally 2024"
          { id_especificacion: 56 }  // "Honda CRF300L Rally 2025"
        ]
      },
      imagenes: {
        create: [
          { url: "CRF300LFULLSYSTEM4.webp", id_color: 13},
          { url: "CRF300LFULLSYSTEM2.webp", id_color: 13},
          { url: "CRF300LFULLSYSTEM3.webp", id_color: 13},
          { url: "CRF300LFULLSYSTEM1.webp", id_color: 13}
        ]
      }
    }
  });

  //Exhaust 7
  await prisma.productos.create({
    data: {
      nombre: "Yoshimura/RAPTOR 700RSE 15-25 RS-2 STAINLESS FULL EXHAUST, W ALUMINUM MUFFLER",
      tituloDescripcion: "Yoshimura/RAPTOR 700RSE 15-25 RS-2 STAINLESS FULL EXHAUST, W ALUMINUM MUFFLER",
      descripcion: "Disponible únicamente por pedido especial. Contáctanos para más información sobre disponibilidad y tiempo de entrega",
      precio: 650000,
      stock: 50,
      id_subcategoria: 5, // Exhaust Yoshinura
      especificaciones: {
        create: [
          //67
          { especificacion: "Yamaha Raptor 700 700R 700R SE 2015-2025"},
          { especificacion: "wr200 1991-1993"},
        ]
      },
      imagenes: {
        create: [
          { url: "raptor700r.webp", id_color: 13},
          { url: "raptor700.webp", id_color: 13}
        ]
      }
    }
  });

  //Exhaust 8
  await prisma.productos.create({
    data: {
      nombre: "TENERE 700 21-25 RS-12 STAINLESS SLIP-ON EXHAUST, W STAINLESS MUFFLER",
      tituloDescripcion: "TENERE 700 21-25 RS-12 STAINLESS SLIP-ON EXHAUST, W STAINLESS MUFFLER",
      descripcion: "Disponible únicamente por pedido especial. Contáctanos para más información sobre disponibilidad y tiempo de entrega",
      precio: 650000,
      stock: 50,
      id_subcategoria: 5, // Exhaust Yoshinura
      especificaciones: {
        create: [
          //69
          { especificacion: "Yamaha Tenere 700 2021-2026"},
        ]
      },
      imagenes: {
        create: [
          { url: "tenere7001.webp", id_color: 13},
          { url: "tenere700.webp", id_color: 13},
          { url: "tenere7002.webp", id_color: 13}
        ]
      }
    }
  });




  //Exhaust 1 FMF
  await prisma.productos.create({
    data: {
      nombre: "STAINLESS STEEL ALUM. FACT-4.1 RCT W/R.CARBON CAP FULL SYSTEM",
      tituloDescripcion: "STAINLESS STEEL ALUM. FACT-4.1 RCT W/R.CARBON CAP FULL SYSTEM",
      descripcion: "Disponible únicamente por pedido especial. Contáctanos para más información sobre disponibilidad y tiempo de entrega",
      precio: 0,
      stock: 50,
      id_subcategoria: 4, // Exhaust FMF
      especificaciones: {
        create: [
          //70
          { especificacion: "HONDA CRF450R 2021"},
          { especificacion: "HONDA CRF450R 2022"},
          { especificacion: "HONDA CRF450R 2023"},
          { especificacion: "HONDA CRF450R 2024"},
          { especificacion: "HONDA CRF450R 2025"},
          { especificacion: "HONDA CRF450R 2026"},
          { especificacion: "HONDA CRF450RX 2021"},
          { especificacion: "HONDA CRF450RX 2022"},
          { especificacion: "HONDA CRF450RX 2023"},
          { especificacion: "HONDA CRF450RX 2024"},
          { especificacion: "HONDA CRF450RX 2025"},
          { especificacion: "HONDA CRF450RX 2026"}
        ]
      },
      imagenes: {
        create: [
          { url: "STAINLESSSTEELALUM3.webp", id_color: 13},
          { url: "STAINLESSSTEELALUM2.webp", id_color: 13},
          { url: "STAINLESSSTEELALUM1.webp", id_color: 13}
        ]
      }
    }
  });

  //Exhaust 2 FMF

  await prisma.productos.create({
    data: {
      nombre: "FACTORY 4.1 RCT TITANIUM ANODIZED FULL SYSTEM W CARBON",
      tituloDescripcion: "FACTORY 4.1 RCT TITANIUM ANODIZED FULL SYSTEM W CARBON",
      descripcion: "Disponible únicamente por pedido especial. Contáctanos para más información sobre disponibilidad y tiempo de entrega",
      precio: 0,
      stock: 50,
      id_subcategoria: 4, // Exhaust FMF
      especificaciones: {
        connect: [
          { id_especificacion: 70 }, // "Honda CRF450R 2021"
          { id_especificacion: 71 },  // "Honda CRF450RX 2021"
          { id_especificacion: 72 },  // "Honda CRF450R 2022"
          { id_especificacion: 73 },  // "Honda CRF450RX 2022"
          { id_especificacion: 74 },  // "Honda CRF450R 2023"
          { id_especificacion: 75 },  // "Honda CRF450RX 2023"
          { id_especificacion: 76 },  // "Honda CRF450R 2024"
          { id_especificacion: 77 },  // "Honda CRF450RX 2024"
          { id_especificacion: 78 },  // "Honda CRF450R 2025"
          { id_especificacion: 79 },  // "Honda CRF450RX 2025"
          { id_especificacion: 80 },  // "Honda CRF450R 2026"
          { id_especificacion: 81 }   // "Honda CRF450RX 2026"
        ]
      },
      imagenes: {
        create: [
          { url: "FACTORY4.1RCTTITANIUM2.webp", id_color: 13},
          { url: "FACTORY4.1RCTTITANIUMCARBON1.webp", id_color: 13}
        ]
      },
      cotizar: true
    }
  });

  //Exhaust FMF 3

  await prisma.productos.create({
    data: {
      nombre: "FACTORY 4.1 RCT TITANIUM ANODIZED SL (SLIP-ON) W CARBON CAP",
      tituloDescripcion: "FACTORY 4.1 RCT TITANIUM ANODIZED SL (SLIP-ON) W CARBON CAP",
      descripcion: "Disponible únicamente por pedido especial. Contáctanos para más información sobre disponibilidad y tiempo de entrega",
      precio: 0,
      stock: 50,
      id_subcategoria: 4, // Exhaust FMF
      especificaciones: {
        connect: [
          { id_especificacion: 70 }, // "Honda CRF450R 2021"
          { id_especificacion: 71 },  // "Honda CRF450RX 2021"
          { id_especificacion: 72 },  // "Honda CRF450R 2022"
          { id_especificacion: 73 },  // "Honda CRF450RX 2022"
          { id_especificacion: 74 },  // "Honda CRF450R 2023"
          { id_especificacion: 75 },  // "Honda CRF450RX 2023"
          { id_especificacion: 76 },  // "Honda CRF450R 2024"
          { id_especificacion: 77 },  // "Honda CRF450RX 2024"
          { id_especificacion: 78 },  // "Honda CRF450R 2025"
          { id_especificacion: 79 },  // "Honda CRF450RX 2025"
          { id_especificacion: 80 },  // "Honda CRF450R 2026"
          { id_especificacion: 81 }   // "Honda CRF450RX 2026"
        ]
      },
      imagenes: {
        create: [
          { url: "FACTORY4.1RCTTITANIUMANODIZEDSL3.webp", id_color: 13},
          { url: "FACTORY4.1RCTTITANIUMANODIZEDSL2.webp", id_color: 13},
          { url: "FACTORY4.1RCTTITANIUMANODIZEDSL.webp",  id_color: 13},
        ]
      },
      cotizar: true
    }
  });

  //Exhaust FMF 4

  await prisma.productos.create({
    data: {
      nombre: "Factory 4.1 RCT STAINLESS SL (SLIP-ON) W CARBON END CAP",
      tituloDescripcion: "Factory 4.1 RCT STAINLESS SL (SLIP-ON) W CARBON END CAP",
      descripcion: "Disponible únicamente por pedido especial. Contáctanos para más información sobre disponibilidad y tiempo de entrega",
      precio: 0,
      stock: 50,
      id_subcategoria: 4, // Exhaust FMF
      especificaciones: {
        connect: [
          { id_especificacion: 70 }, // "Honda CRF450R 2021"
          { id_especificacion: 71 },  // "Honda CRF450RX 2021"
          { id_especificacion: 72 },  // "Honda CRF450R 2022"
          { id_especificacion: 73 },  // "Honda CRF450RX 2022"
          { id_especificacion: 74 },  // "Honda CRF450R 2023"
          { id_especificacion: 75 },  // "Honda CRF450RX 2023"
          { id_especificacion: 76 },  // "Honda CRF450R 2024"
          { id_especificacion: 77 },  // "Honda CRF450RX 2024"
          { id_especificacion: 78 },  // "Honda CRF450R 2025"
          { id_especificacion: 79 },  // "Honda CRF450RX 2025"
          { id_especificacion: 80 },  // "Honda CRF450R 2026"
          { id_especificacion: 81 }   // "Honda CRF450RX 2026"
        ]
      },
      imagenes: {
        create: [
          { url: "FACTORY4.1RCTSTAINLESS3.webp", id_color: 13},
          { url: "FACTORY4.1RCTSTAINLESS1.webp", id_color: 13},
          { url: "FACTORY4.1RCTSTAINLESS2.webp",  id_color: 13},
        ]
      },
      cotizar: true
    }
  });

  //Exhaust FMF 5

  await prisma.productos.create({
    data: {
      nombre: "STAINLESS MEGABOMB",
      tituloDescripcion: "STAINLESS MEGABOMB",
      descripcion: "Disponible únicamente por pedido especial. Contáctanos para más información sobre disponibilidad y tiempo de entrega",
      precio: 0,
      stock: 50,
      id_subcategoria: 4, // Exhaust FMF
      especificaciones: {
        connect: [
          { id_especificacion: 70 }, // "Honda CRF450R 2021"
          { id_especificacion: 71 },  // "Honda CRF450RX 2021"
          { id_especificacion: 72 },  // "Honda CRF450R 2022"
          { id_especificacion: 73 },  // "Honda CRF450RX 2022"
          { id_especificacion: 74 },  // "Honda CRF450R 2023"
          { id_especificacion: 75 },  // "Honda CRF450RX 2023"
          { id_especificacion: 76 },  // "Honda CRF450R 2024"
          { id_especificacion: 77 },  // "Honda CRF450RX 2024"
          { id_especificacion: 78 },  // "Honda CRF450R 2025"
          { id_especificacion: 79 },  // "Honda CRF450RX 2025"
          { id_especificacion: 80 },  // "Honda CRF450R 2026"
          { id_especificacion: 81 }   // "Honda CRF450RX 2026"
        ]
      },
      imagenes: {
        create: [
          { url: "STAINLESSMEGABOMB.webp", id_color: 13},
          { url: "STAINLESSMEGABOMB.webp", id_color: 13}
        ]
      },
      cotizar: true
    }
  });

  //Exhaust FMF 6

  await prisma.productos.create({
    data: {
      nombre: "POWERCORE 4 HEX/CRF300F-250F",
      tituloDescripcion: "POWERCORE 4 HEX",
      descripcion: "Disponible únicamente por pedido especial. Contáctanos para más información sobre disponibilidad y tiempo de entrega",
      precio: 0,
      stock: 50,
      id_subcategoria: 4, // Exhaust FMF
      especificaciones: {
        create: [
          //82
          { especificacion: "HONDA CRF250F 19-25"},
          { especificacion: "HONDA CRF300F 26"}
        ]
      },
      imagenes: {
        create: [
          { url: "POWERCORE4HEX.webp", id_color: 13}
        ]
      },
      cotizar: true
    }
  });

   //Casco Alpinestars 1
  await prisma.productos.create({
    data: {
      nombre: "SM3 Solid Helmet",
      tituloDescripcion: "SM3 Solid Helmet ECE06/DOT",
      descripcion: "Diseñado para motocross, enduro y conducción todoterreno, el casco SM3 integra tecnologías e innovaciones avanzadas diseñadas para mejorar la facilidad de uso, la comodidad y la protección contra impactos",
      precio: 85000,
      stock: 50,
      id_subcategoria: 3, // Casco Alpinestars
      id_care: 4,
      especificaciones: {
        create: [
            //84
            { especificacion: "Construcción avanzada de la carcasa: este casco cuenta con una carcasa termoinyectada que incorpora una mezcla especial de polímeros, mejorada mediante diferentes grados de grosor, diseñada para ofrecer la combinación óptima de protección contra impactos y ligereza. El modelo SM3 de talla mediana pesa 1430 g (ECE) y 1460 g (DOT)"},
            { especificacion: "Ventilación: ventilación optimizada y altos niveles de intercambio térmico gracias a sus 10 entradas y siete salidas de aire"},
            { especificacion: "Protección contra las fuerzas de aceleración rotacional: el revestimiento de baja fricción patentado por Alpinestars se aplica a la parte interior del revestimiento principal de EPS para reducir las fuerzas de aceleración rotacional que pueden producirse en determinados impactos oblicuos. Esta capa actúa esencialmente como un plano de deslizamiento que imita el líquido cefalorraquídeo de baja fricción del propio cerebro, que constituye la defensa natural del cuerpo frente a los impactos oblicuos"},
            { especificacion: "Sistema de liberación de la visera: el sistema patentado de liberación de la visera garantiza que esta se suelte con la fuerza predeterminada adecuada, lo que reduce de forma eficaz las fuerzas que se ejercen sobre el cuello del piloto en caso de impacto"},
            { especificacion: "Las superficies interior y exterior están diseñadas para minimizar los efectos de los impactos oblicuos"}, 
            { especificacion: "5 piezas internas de EPS con 4 densidades para gestionar eficazmente el volumen y el rendimiento frente a los impactos"},
            { especificacion: "Los conductos para el tubo de hidratación están integrados en las almohadillas laterales del casco para mayor comodidad y rendimiento"},
            { especificacion: "El revestimiento Comfort está fabricado con materiales reciclados para reducir la huella de carbono"},
            { especificacion: "El ajuste se puede adaptar a la cabeza del ciclista gracias a la parte superior del casco y a las almohadillas laterales, que se pueden adquirir como recambios originales en diferentes grosores"},
            { especificacion: "Alpinestars ha introducido una nueva norma interna para el casco SM3 con el fin de someter la mentonera a pruebas más exigentes que las de la norma de homologación; para cumplir con las nuevas normas de Alpinestars, se han optimizado tanto el grosor de la carcasa como la estructura del diseño del casco en la zona de la mentonera, con el fin de lograr un rendimiento superior ante impactos"},
            { especificacion: "Las superficies interior y exterior están diseñadas para minimizar los efectos de los impactos oblicuos"},
            { especificacion: "Equipado con un sistema de liberación de emergencia y almohadillas laterales extraíbles que permiten retirarlas de forma segura y sencilla sin quitarse el casco, mientras que la espuma moldeada en 3D garantiza la comodidad del ciclista"},
            { especificacion: "La correa de barbilla de tejido suave mide 25 mm para garantizar una seguridad óptima y la comodidad del motorista"},
            { especificacion: "Las anillas en D de acero inoxidable garantizan un ajuste firme y seguro"},
            { especificacion: "El casco SM3 cumple tanto con la certificación DOT como con la homologación ECE 2206, lo que permite su uso en todo el mundo"}
            
          ],
      },
      imagenes: {
        create: [
          // Negro Mate
          { url: "SM3SolidHelmet1.webp", id_color: 9}, { url: "SM3SolidHelmet2.webp", id_color: 9}, { url: "SM3SolidHelmet3.webp", id_color: 9}, { url: "SM3SolidHelmet4.webp", id_color: 9},
          // Negro Brillante
          { url: "SM3SolidHelmet5.webp", id_color: 8}, { url: "SM3SolidHelmet6.webp", id_color: 8}, { url: "SM3SolidHelmet7.webp", id_color: 8}, { url: "SM3SolidHelmet8.webp", id_color: 8},
          // Blanco
          { url: "SM3SolidHelmet9.webp", id_color: 1}, { url: "SM3SolidHelmet10.webp", id_color: 1}, { url: "SM3SolidHelmet11.webp", id_color: 1}, { url: "SM3SolidHelmet12.webp", id_color: 1}
        ],
      },
      cotizar: true
    },
    
  });

   //Casco Alpinestars 2
  await prisma.productos.create({
    data: {
      nombre: "SM3 Jettson Helmet",
      tituloDescripcion: "SM3 Jettson Helmet ECE06/DOT",
      descripcion: "Diseñado para la conducción de motocross, enduro y todoterreno, el casco SM3 incorpora tecnologías avanzadas e innovaciones pensadas para mejorar la facilidad de uso, la comodidad y la protección contra impactos",
      precio: 115000,
      stock: 50,
      id_subcategoria: 3, // Casco Alpinestars
      id_care: 4,
      especificaciones: {
        connect: [
            //84
            { id_especificacion: 84 },
            { id_especificacion: 85 },
            { id_especificacion: 86 },
            { id_especificacion: 87 },
            { id_especificacion: 88 },
            { id_especificacion: 89 },
            { id_especificacion: 90 },
            { id_especificacion: 91 },
            { id_especificacion: 92 },
            { id_especificacion: 93 },
            { id_especificacion: 94 },
            { id_especificacion: 95 },
            { id_especificacion: 96 },
            { id_especificacion: 97 },
            { id_especificacion: 98 }
          ],
      },
      imagenes: {
        create: [
          // Negro Mate
          { url: "SM3JettsonHelmet4.webp", id_color: 11}, { url: "SM3JettsonHelmet1.webp", id_color: 11}, { url: "SM3JettsonHelmet3.webp", id_color:11}, { url: "SM3JettsonHelmet.webp", id_color: 11}
        ],
      },
      cotizar: true
    },
    
  });

  //Casco Alpinestars 3
    await prisma.productos.create({
    data: {
      nombre: "SM3 Radium Helmet",
      tituloDescripcion: "SM3 Radium Helmet ECE06/DOT",
      descripcion: "Diseñado para la conducción de motocross, enduro y todoterreno, el casco SM3 incorpora tecnologías avanzadas e innovaciones pensadas para mejorar la facilidad de uso, la comodidad y la protección contra impactos",
      precio: 115000,
      stock: 50,
      id_subcategoria: 3, // Casco Alpinestars
      id_care: 4,
      especificaciones: {
        connect: [
            //84
            { id_especificacion: 84 },
            { id_especificacion: 85 },
            { id_especificacion: 86 },
            { id_especificacion: 87 },
            { id_especificacion: 88 },
            { id_especificacion: 89 },
            { id_especificacion: 90 },
            { id_especificacion: 91 },
            { id_especificacion: 92 },
            { id_especificacion: 93 },
            { id_especificacion: 94 },
            { id_especificacion: 95 },
            { id_especificacion: 96 },
            { id_especificacion: 97 },
            { id_especificacion: 98 }
          ],
      },
      imagenes: {
        create: [
          // Negro
          { url: "SM3Radium1.webp", id_color: 2}, { url: "SM3Radium2.webp", id_color: 2}, { url: "SM3Radium3.webp", id_color: 2}, { url: "SM3Radium4.webp", id_color: 2},
          // Rojo
          { url: "SM3Radium5.webp", id_color: 4}, { url: "SM3Radium6.webp", id_color: 4}, { url: "SM3Radium7.webp", id_color: 4}, { url: "SM3Radium8.webp", id_color: 4}
        ],
      },
      cotizar: true
    },
  });

    //Guantes 1
  await prisma.productos.create({
    data: {
      nombre: "Dirtpaw Gloves",
      tituloDescripcion: "Unos guantes para moto de cross que se convierten en un éxito de ventas año tras año",
      descripcion: "Los guantes Dirtpaw cuentan con nudillos reforzados para hacer frente a las ramas y cualquier otro obstáculo que te encuentres en el camino, una palma acolchada y una comodidad superior en los puntos de flexión, lo que los convierte en la opción ideal para los ciclistas principiantes. El cierre de velcro garantiza un ajuste seguro y cómodo, el tejido elástico integrado te ofrece la máxima destreza, mientras que los tejidos resistentes aportan fiabilidad y rendimiento",
      precio: 30000,
      stock: 50,
      id_subcategoria: 7, // Guantes Fox
      id_care: 6,
      especificaciones: {
      create: [
        //99
        { especificacion: "Puño de neopreno moldeado por compresión para un ajuste seguro" },
        //100
        { especificacion: "La palma de Clarino® conductiva, acolchada y de una sola capa, es compatible con pantallas táctiles" },
        //101
        { especificacion: "Material de nailon resistente en la parte superior de la mano con protección de nudillos de TPR moldeada por inyección directa" },
        //102
        { especificacion: "Los refuerzos de malla elástica en los dedos mejoran la ventilación y la destreza" },
        //103
        { especificacion: "Impresión de silicona en la punta de los dedos para un mejor agarre de la palanca" },
      ]
    },
      imagenes: {
        create: [
          //Azul
          { url: "DirtpawGlovesblue.webp", id_color: 3}, 
          //Verde
          { url: "DirtpawGlovesyellow.webp", id_color: 5}, 
          //Anaranjado
          { url: "DirtpawGlovesorange.webp", id_color: 6},
          //Rojo
          { url: "DirtpawGlovesred.webp", id_color: 4},
          //Rojo
          { url: "DirtpawGlovespink.webp", id_color: 7}
        ]
      }
    }
  });
     //Guantes 2
  await prisma.productos.create({
    data: {
      nombre: "Bomber LT Gloves",
      tituloDescripcion: "Guantes cómodos y resistentes que protegen contra los golpes",
      descripcion: "El protector de nudillos D3O® de alta calidad, situado en la parte superior de nailon elástico de los guantes Bomber LT, ofrece resistencia y protección contra los impactos ante los imprevistos que puedan surgir en la pista. Combinados con un diseño aerodinámico y ajustado para maximizar la comodidad, proporcionan un ajuste y un tacto excelentes, con una palma de Clarino™ que garantiza un control seguro del manillar. Los refuerzos de nailon elástico entre los dedos aumentan la ventilación y la destreza, mientras que cada yema cuenta con un estampado de silicona para mejorar el agarre de las palancas",
      precio: 30000,
      stock: 50,
      id_subcategoria: 7, // Guantes Fox
      id_care: 5,
      especificaciones: {
      create: [
        //104
        { especificacion: "Palma de Clarino™ perforada de una sola capa" },
        //105
        { especificacion: "Parte superior de la mano de nailon elástico con protector de nudillos D3O® de alta calidad" },
        //106
        { especificacion: "Los refuerzos elásticos de nailon en los dedos mejoran la ventilación y la destreza" },
      ],
      connect: [
        { id_especificacion: 99 },  // Compression-molded neoprene cuff
        { id_especificacion: 103 }  // Silicone print at fingertips
      ]
    },
      imagenes: {
        create: [
          //Negro
          { url: "BomberLTGlovesblack.webp", id_color: 2}, 
          //Gris
          { url: "BomberLTGlovesgray.webp", id_color: 13}, 
          //Café
          { url: "BomberLTGlovesbrow.webp", id_color: 10}
        ]
      }
    }
  });

     //Guantes 3
  await prisma.productos.create({
    data: {
      nombre: "180 Collect Gloves",
      tituloDescripcion: "Guantes imprescindibles para moto de cross",
      descripcion: "Cuando se trata de guantes, el ajuste y la sensación lo son todo. Los guantes 180 Collect ofrecen un ajuste seguro y firme gracias a un puño de compresión con cierre de velcro. Confeccionados con tejidos resistentes para garantizar un rendimiento fiable, cuentan con una palma de Clarino™ que proporciona una excelente sensación sobre el manillar al recorrer los senderos, al tiempo que mantiene las manos cómodas. Los refuerzos de malla elástica entre los dedos (el tejido que se encuentra entre ellos) canalizan el aire a través del guante para mantener las manos frescas y aumentar la flexibilidad y la destreza, mientras que la palma acolchada y la capa superpuesta en el pulgar proporcionan mayor comodidad y durabilidad",
      precio: 30000,
      stock: 50,
      id_subcategoria: 7, // Guantes Fox
      id_care: 5,
      especificaciones: {
      create: [
        //107
        { especificacion: "Puño de neopreno moldeado por compresión con cierre de velcro para un ajuste seguro" },
        //108
        { especificacion: "Material de nailon resistente en la parte superior de la mano" },
      ],
      connect: [
        { id_especificacion: 100 }, // Padded Clarino palm
        { id_especificacion: 102 }, // Stretch mesh finger gussets
        { id_especificacion: 103 }  // Silicone print at fingertips
      ]
    },
      imagenes: {
        create: [
          //Turquesa
          { url: "180CollectGlovesgrapepurple.webp", id_color: 15}, 
          //Verde
          { url: "180CollectGlovesgrayellow.webp", id_color: 13}, 
          //Celeste
          { url: "180CollectGlovesbluepink.webp", id_color: 16},
          //Azul
          { url: "180CollectGlovesblue.webp", id_color: 3}
        ]
      }
    }
  });

     //Guantes 4
  await prisma.productos.create({
    data: {
      nombre: "360 Gloves",
      tituloDescripcion: "Alcanzando un equilibrio entre ligereza y protección",
      descripcion: "El guante 360 ofrece una protección de nivel superior en la motocicleta de tierra, con cobertura completa de la parte superior de la mano y nudillos. Los refuerzos de nailon elástico en los dedos (el tejido entre tus dedos) aseguran el flujo de aire a través del guante, manteniendo las manos frescas mientras proporcionan mayor destreza para un mejor manejo. Protección, ajuste seguro, sensación excelente y control del manillar: todo lo que necesitas en un guante de motocross",
      precio: 30000,
      stock: 50,
      id_subcategoria: 7, // Guantes Fox
      id_care: 5,
      especificaciones: {
      create: [
        //109
        { especificacion: "Cubierta de TPR con inyección directa y totalmente articulada para el dorso de la mano y los nudillos" },
      ],
      connect: [
        { id_especificacion: 104 }, // Single layer perforated Clarino palm
        { id_especificacion: 107 }, // Compression-molded neoprene cuff with hook and loop closure
        { id_especificacion: 106 }, // Stretch mesh finger gussets
        { id_especificacion: 103 }  // Silicone print at fingertips
      ]
    },
      imagenes: {
        create: [
          //Negro
          { url: "360glovesgray.webp", id_color: 2}, 
          //Rojo
          { url: "360glovesred.webp", id_color: 4}, 
          //Verde
          { url: "360glovesyellow.webp", id_color: 5},
          //Anaranjado
          { url: "360glovesorange.webp", id_color: 6}
        ]
      }
    }
  });

     //Guantes 4
  await prisma.productos.create({
    data: {
      nombre: "360 Gloves",
      tituloDescripcion: "Alcanzando un equilibrio entre ligereza y protección",
      descripcion: "El guante 360 ofrece una protección de nivel superior en la motocicleta de tierra, con cobertura completa de la parte superior de la mano y nudillos. Los refuerzos de nailon elástico en los dedos (el tejido entre tus dedos) aseguran el flujo de aire a través del guante, manteniendo las manos frescas mientras proporcionan mayor destreza para un mejor manejo. Protección, ajuste seguro, sensación excelente y control del manillar: todo lo que necesitas en un guante de motocross",
      precio: 30000,
      stock: 50,
      id_subcategoria: 7, // Guantes Fox
      id_care: 5,
      especificaciones: {
      create: [
        //109
        { especificacion: "Cubierta de TPR con inyección directa y totalmente articulada para el dorso de la mano y los nudillos" },
      ],
      connect: [
        { id_especificacion: 104 }, // Single layer perforated Clarino palm
        { id_especificacion: 107 }, // Compression-molded neoprene cuff with hook and loop closure
        { id_especificacion: 106 }, // Stretch mesh finger gussets
        { id_especificacion: 103 }  // Silicone print at fingertips
      ]
    },
      imagenes: {
        create: [
          //Negro
          { url: "360glovesgray.webp", id_color: 2}, 
          //Rojo
          { url: "360glovesred.webp", id_color: 4}, 
          //Verde
          { url: "360glovesyellow.webp", id_color: 5},
          //Anaranjado
          { url: "360glovesorange.webp", id_color: 6}
        ]
      }
    }
  });

  //Botas 1
  await prisma.productos.create({
    data: {
      nombre: "Comp Boots",
      tituloDescripcion: "Alcanzando un equilibrio entre ligereza y protección",
      descripcion: "El guante 360 ofrece una protección de nivel superior en la motocicleta de tierra, con cobertura completa de la parte superior de la mano y nudillos. Los refuerzos de nailon elástico en los dedos (el tejido entre tus dedos) aseguran el flujo de aire a través del guante, manteniendo las manos frescas mientras proporcionan mayor destreza para un mejor manejo. Protección, ajuste seguro, sensación excelente y control del manillar: todo lo que necesitas en un guante de motocross",
      precio: 30000,
      stock: 50,
      id_subcategoria: 7, // Guantes Fox
      id_care: 5,
      especificaciones: {
      create: [
        //109
        { especificacion: "Cubierta de TPR con inyección directa y totalmente articulada para el dorso de la mano y los nudillos" },
      ],
      connect: [
        { id_especificacion: 104 }, // Single layer perforated Clarino palm
        { id_especificacion: 107 }, // Compression-molded neoprene cuff with hook and loop closure
        { id_especificacion: 106 }, // Stretch mesh finger gussets
        { id_especificacion: 103 }  // Silicone print at fingertips
      ]
    },
      imagenes: {
        create: [
          //Negro
          { url: "360glovesgray.webp", id_color: 2}, 
          //Rojo
          { url: "360glovesred.webp", id_color: 4}, 
          //Verde
          { url: "360glovesyellow.webp", id_color: 5},
          //Anaranjado
          { url: "360glovesorange.webp", id_color: 6}
        ]
      }
    }
  });



  } catch (error) {
    throw error;
  }
};
main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
  })
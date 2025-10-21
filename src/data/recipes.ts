export interface Recipe {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  slug: string;
  difficulty: 'fácil' | 'intermedio' | 'avanzado';
  duration: string;
  category: string;
  videoUrl: string;
  ingredients: string[];
  instructions: string[];
  tips: string[];
  servings: number;
  prepTime: string;
  cookTime: string;
}

export const recipes: Recipe[] = [
  {
    id: "1",
    title: "Galletas de Chocolate Chip Clásicas",
    description: "Las galletas de chocolate más suaves y deliciosas que hayas probado. Con chispas de chocolate que se derriten en tu boca y una textura perfecta.",
    thumbnail: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=500&h=300&fit=crop",
    slug: "galletas-chocolate-chip",
    difficulty: "fácil",
    duration: "45 min",
    category: "Galletas",
    videoUrl: "https://www.youtube.com/embed/NFX0jQLpdQg",
    prepTime: "15 min",
    cookTime: "30 min",
    servings: 24,
    ingredients: [
      "2 tazas de harina común",
      "1 taza de mantequilla sin sal, temperatura ambiente",
      "3/4 taza de azúcar morena",
      "1/2 taza de azúcar blanca",
      "2 huevos grandes",
      "2 cucharaditas de extracto de vainilla",
      "1 cucharadita de bicarbonato de sodio",
      "1 cucharadita de sal",
      "2 tazas de chispas de chocolate"
    ],
    instructions: [
      "Precalienta el horno a 375°F (190°C). Forra las bandejas para hornear con papel pergamino.",
      "En un tazón grande, bate la mantequilla con ambos azúcares hasta que esté cremosa y esponjosa (3-4 minutos).",
      "Agrega los huevos uno a la vez, luego la vainilla, mezclando bien después de cada adición.",
      "En otro tazón, mezcla la harina, bicarbonato y sal. Incorpora gradualmente a la mezcla cremosa.",
      "Añade las chispas de chocolate y mezcla hasta que se distribuyan uniformemente.",
      "Forma bolitas de masa del tamaño de una nuez y colócalas en las bandejas, dejando espacio entre ellas.",
      "Hornea por 9-11 minutos hasta que los bordes estén dorados pero el centro aún se vea un poco crudo.",
      "Deja enfriar en la bandeja por 5 minutos antes de transferir a una rejilla."
    ],
    tips: [
      "No mezcles demasiado la masa para evitar galletas duras",
      "Usa mantequilla a temperatura ambiente para mejor textura",
      "Las galletas seguirán cocinándose un poco después de sacarlas del horno",
      "Guarda en un contenedor hermético hasta por 1 semana"
    ]
  },
  {
    id: "2",
    title: "Torta de Vainilla Esponjosa",
    description: "Una torta de vainilla clásica, húmeda y esponjosa. Perfecta para cumpleaños o cualquier celebración especial. Se puede decorar como más te guste.",
    thumbnail: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500&h=300&fit=crop",
    slug: "torta-vainilla-esponjosa",
    difficulty: "intermedio",
    duration: "1h 30min",
    category: "Tortas",
    videoUrl: "https://www.youtube.com/embed/xPDAkYSUVtg",
    prepTime: "20 min",
    cookTime: "70 min",
    servings: 12,
    ingredients: [
      "3 tazas de harina común",
      "1 taza de mantequilla sin sal",
      "1 3/4 tazas de azúcar",
      "4 huevos grandes",
      "1 taza de leche",
      "2 cucharaditas de extracto de vainilla",
      "2 1/2 cucharaditas de polvo de hornear",
      "1/2 cucharadita de sal",
      "1/2 taza de crema agria"
    ],
    instructions: [
      "Precalienta el horno a 350°F (175°C). Engrasa y enharina dos moldes redondos de 9 pulgadas.",
      "En un tazón, mezcla harina, polvo de hornear y sal. Reserva.",
      "Bate la mantequilla hasta que esté cremosa, agrega el azúcar gradualmente hasta que esté esponjosa.",
      "Incorpora los huevos uno a la vez, luego la vainilla y crema agria.",
      "Alterna entre agregar la mezcla de harina y la leche, comenzando y terminando con harina.",
      "Divide la masa entre los moldes preparados y nivela la superficie.",
      "Hornea 25-30 minutos o hasta que un palillo salga limpio.",
      "Enfría en los moldes 10 minutos, luego desmolda y enfría completamente antes de decorar."
    ],
    tips: [
      "Todos los ingredientes deben estar a temperatura ambiente",
      "No abras el horno durante los primeros 20 minutos de cocción",
      "La crema agria hace la torta extra húmeda",
      "Se puede congelar hasta por 3 meses"
    ]
  },
  {
    id: "3",
    title: "Muffins de Arándanos Jugosos",
    description: "Muffins súper esponjosos repletos de arándanos frescos. Perfectos para el desayuno o la merienda, con un toque de limón que los hace irresistibles.",
    thumbnail: "https://images.unsplash.com/photo-1607958996333-41aef7caefaa?w=500&h=300&fit=crop",
    slug: "muffins-arandanos",
    difficulty: "fácil",
    duration: "35 min",
    category: "Muffins",
    videoUrl: "https://www.youtube.com/embed/TD_70Ez98l0",
    prepTime: "15 min",
    cookTime: "20 min",
    servings: 12,
    ingredients: [
      "2 tazas de harina común",
      "3/4 taza de azúcar",
      "2 cucharaditas de polvo de hornear",
      "1/2 cucharadita de sal",
      "1/3 taza de aceite vegetal",
      "1 huevo",
      "1 taza de leche",
      "1 taza de arándanos frescos",
      "1 cucharadita de ralladura de limón",
      "2 cucharadas de azúcar para espolvorear"
    ],
    instructions: [
      "Precalienta el horno a 400°F (200°C). Coloca moldes de papel en una bandeja para muffins.",
      "En un tazón grande, mezcla harina, azúcar, polvo de hornear y sal.",
      "En otro tazón, bate aceite, huevo, leche y ralladura de limón.",
      "Vierte los ingredientes húmedos sobre los secos y mezcla suavemente hasta apenas combinar.",
      "Enharina los arándanos ligeramente y incorpóralos con cuidado a la masa.",
      "Llena los moldes 2/3 con masa y espolvorea con azúcar adicional.",
      "Hornea 20-25 minutos hasta que estén dorados y un palillo salga limpio.",
      "Enfría en la bandeja 5 minutos antes de transferir a una rejilla."
    ],
    tips: [
      "No mezcles demasiado la masa para evitar muffins duros",
      "Enharinar los arándanos evita que se hundan",
      "Se pueden usar arándanos congelados sin descongelar",
      "Guarda en contenedor hermético hasta por 3 días"
    ]
  },
  {
    id: "4",
    title: "Cupcakes Red Velvet Elegantes",
    description: "Los famosos cupcakes de terciopelo rojo con su característico color y sabor único. Coronados con un cremoso frosting de queso crema que los hace irresistibles.",
    thumbnail: "https://images.unsplash.com/photo-1576618148400-f54bed99fcfd?w=500&h=300&fit=crop",
    slug: "cupcakes-red-velvet",
    difficulty: "intermedio",
    duration: "1h 15min",
    category: "Cupcakes",
    videoUrl: "https://www.youtube.com/embed/DICkcS9n4ZU",
    prepTime: "30 min",
    cookTime: "45 min",
    servings: 18,
    ingredients: [
      "2 1/2 tazas de harina común",
      "1 1/2 tazas de azúcar",
      "3 cucharadas de cacao en polvo",
      "1 cucharadita de sal",
      "1 cucharadita de bicarbonato",
      "1 1/2 tazas de aceite vegetal",
      "1 taza de suero de leche",
      "2 huevos grandes",
      "2 cucharadas de colorante rojo",
      "1 cucharadita de extracto de vainilla",
      "1 cucharada de vinagre blanco"
    ],
    instructions: [
      "Precalienta el horno a 350°F (175°C). Coloca moldes de papel en bandejas para cupcakes.",
      "En un tazón grande, tamiza harina, azúcar, cacao, sal y bicarbonato.",
      "En otro tazón, mezcla aceite, suero de leche, huevos, colorante, vainilla y vinagre.",
      "Vierte los ingredientes húmedos sobre los secos y mezcla hasta que esté suave.",
      "Llena los moldes 2/3 con masa, distribuyendo uniformemente.",
      "Hornea 18-20 minutos o hasta que un palillo salga con pocas migas húmedas.",
      "Enfría completamente antes de decorar con frosting de queso crema.",
      "Para el frosting: bate 8 oz de queso crema, 1/2 taza mantequilla, 4 tazas azúcar glass y 1 cucharadita vainilla."
    ],
    tips: [
      "El suero de leche es clave para la textura perfecta",
      "No escatimes en colorante para el color característico",
      "El vinagre reacciona con el bicarbonato para mayor esponjosidad",
      "Refrigera los cupcakes decorados para mejor conservación"
    ]
  },
  {
    id: "5",
    title: "Brownies Fudgy Súper Chocolatosos",
    description: "Los brownies más intensos y chocolatosos que puedas imaginar. Con una textura fudgy perfecta y un sabor a chocolate que te conquistará desde el primer bocado.",
    thumbnail: "https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?w=500&h=300&fit=crop",
    slug: "brownies-fudgy-chocolate",
    difficulty: "fácil",
    duration: "1h",
    category: "Brownies",
    videoUrl: "https://www.youtube.com/embed/EcEm0hV3uJA",
    prepTime: "15 min",
    cookTime: "45 min",
    servings: 16,
    ingredients: [
      "1 taza de mantequilla",
      "2 tazas de azúcar",
      "4 huevos grandes",
      "3/4 taza de cacao en polvo",
      "1 taza de harina común",
      "1/2 cucharadita de sal",
      "1/2 cucharadita de polvo de hornear",
      "1 taza de chispas de chocolate",
      "2 cucharaditas de extracto de vainilla"
    ],
    instructions: [
      "Precalienta el horno a 350°F (175°C). Forra un molde cuadrado de 9x9 con papel pergamino.",
      "Derrite la mantequilla y deja enfriar ligeramente.",
      "En un tazón grande, mezcla mantequilla derretida con azúcar hasta combinar.",
      "Agrega huevos uno a la vez, luego vainilla, mezclando bien.",
      "Tamiza cacao, harina, sal y polvo de hornear. Incorpora a la mezcla húmeda.",
      "Añade las chispas de chocolate y mezcla hasta apenas combinar.",
      "Vierte en el molde preparado y nivela la superficie.",
      "Hornea 25-30 minutos. El centro debe verse ligeramente húmedo."
    ],
    tips: [
      "No hornees demasiado para mantener la textura fudgy",
      "Usa cacao de buena calidad para mejor sabor",
      "Los brownies están listos cuando los bordes se separan del molde",
      "Corta solo cuando estén completamente fríos"
    ]
  },
  {
    id: "6",
    title: "Cheesecake de Frutillas Cremoso",
    description: "Un cheesecake suave y cremoso con base de galletas y cobertura de frutillas frescas. El postre perfecto para impresionar en cualquier ocasión especial.",
    thumbnail: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=500&h=300&fit=crop",
    slug: "cheesecake-frutillas",
    difficulty: "avanzado",
    duration: "4h",
    category: "Cheesecakes",
    videoUrl: "https://www.youtube.com/embed/tspdJ6hxqnc",
    prepTime: "30 min",
    cookTime: "3h 30min",
    servings: 10,
    ingredients: [
      "2 tazas de galletas Graham trituradas",
      "1/3 taza de mantequilla derretida",
      "4 paquetes (8 oz c/u) queso crema",
      "1 taza de azúcar",
      "1 cucharadita de extracto de vainilla",
      "4 huevos grandes",
      "1/3 taza de crema agria",
      "2 tazas de frutillas frescas",
      "1/4 taza de mermelada de frutilla",
      "1 cucharada de agua"
    ],
    instructions: [
      "Precalienta horno a 325°F (160°C). Engrasa un molde desmontable de 9 pulgadas.",
      "Mezcla galletas trituradas con mantequilla. Presiona en el fondo del molde.",
      "Bate queso crema hasta suave. Agrega azúcar y vainilla gradualmente.",
      "Incorpora huevos uno a la vez, luego crema agria. No batas demasiado.",
      "Vierte sobre la base y hornea 50-60 minutos hasta que el centro esté casi firme.",
      "Enfría gradualmente: apaga horno, entreabre puerta 1 hora, luego refrigera 4 horas.",
      "Para la cobertura: calienta mermelada con agua, deja enfriar y mezcla con frutillas.",
      "Decora con frutillas antes de servir."
    ],
    tips: [
      "Todos los ingredientes deben estar a temperatura ambiente",
      "Usa baño maría para evitar grietas en la superficie",
      "El enfriado gradual es crucial para la textura perfecta",
      "Se conserva en refrigerador hasta por 5 días"
    ]
  }
];

export function getRecipeBySlug(slug: string): Recipe | undefined {
  return recipes.find(recipe => recipe.slug === slug);
}

export function getRecipesByCategory(category: string): Recipe[] {
  return recipes.filter(recipe => recipe.category.toLowerCase() === category.toLowerCase());
}

export function getFeaturedRecipes(): Recipe[] {
  return recipes.slice(0, 3);
}
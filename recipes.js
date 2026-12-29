// =============================================================
//  LETTUCE EAT — the recipe file
// =============================================================
//  Every recipe is written in METRIC. The app converts to imperial.
//
//  Each ingredient is:   { qty: number, unit: "g", item: "name" }
//    units you can use:  g, kg, ml, l, tsp, tbsp, tin, bunch, pinch
//    no unit = a count:  { qty: 2, item: "onion", plural: "onions" }
//    no qty = to taste:  { item: "salt and pepper" }
//    whole: true         = can't be halved (eggs, tortillas) — rounds up
//    cupboard: true      = something most kitchens already have
//                          (the shopping list will treat these separately)
//
//  In the steps, write {oven} where the oven temperature should appear.
//  course: "starter", "main" or "dessert"
//  main:   "chicken", "beef", "pork", "lamb", "fish" (or leave out)
//  veg:    true if vegetarian
//  bake:   true for baking — made in whole batches, not scaled down
// =============================================================

const RECIPES = [

  // ---------------- STARTERS ----------------
  {
    id: "bruschetta", name: "Tomato bruschetta", emoji: "🍅",
    course: "starter", veg: true, serves: 4, prep: 10, cook: 5,
    ingredients: [
      { qty: 1, item: "ciabatta loaf", plural: "ciabatta loaves" },
      { qty: 400, unit: "g", item: "ripe tomatoes" },
      { qty: 0.5, item: "red onion", plural: "red onions" },
      { qty: 1, item: "garlic clove", whole: true, plural: "garlic cloves" },
      { qty: 1, unit: "bunch", item: "basil" },
      { qty: 3, unit: "tbsp", item: "olive oil", cupboard: true },
      { qty: 1, unit: "tbsp", item: "balsamic vinegar", cupboard: true },
      { item: "salt and pepper", cupboard: true }
    ],
    steps: [
      "Finely chop the tomatoes and red onion. Tear the basil leaves.",
      "Mix the tomatoes, onion and basil with most of the oil and the balsamic vinegar. Season with salt and pepper.",
      "Slice the ciabatta into thick slices and toast or griddle for 2–3 minutes each side until golden.",
      "Cut the garlic clove in half and rub the cut side over the warm toast. Drizzle with the rest of the oil.",
      "Spoon the tomato mix on top and serve straight away."
    ]
  },
  {
    id: "leek-potato-soup", name: "Leek and potato soup", emoji: "🥣",
    course: "starter", veg: true, serves: 4, prep: 15, cook: 30,
    ingredients: [
      { qty: 3, item: "leek", plural: "leeks" },
      { qty: 500, unit: "g", item: "potatoes" },
      { qty: 1, item: "onion", plural: "onions" },
      { qty: 25, unit: "g", item: "butter" },
      { qty: 1, unit: "l", item: "vegetable stock" },
      { qty: 100, unit: "ml", item: "double cream" },
      { item: "salt and pepper", cupboard: true }
    ],
    steps: [
      "Slice the leeks and onion. Peel the potatoes and cut into small chunks.",
      "Melt the butter in a large pan. Add the leeks and onion and cook gently for 10 minutes until soft, not brown.",
      "Add the potatoes and stock. Bring to the boil, then simmer for 20 minutes until the potatoes are soft.",
      "Blend until smooth (or leave chunky if you prefer). Stir in the cream and season to taste."
    ]
  },
  {
    id: "prawn-cocktail", name: "Prawn cocktail", emoji: "🦐",
    course: "starter", main: "fish", serves: 4, prep: 10, cook: 0,
    ingredients: [
      { qty: 300, unit: "g", item: "cooked peeled prawns" },
      { qty: 2, item: "little gem lettuce", plural: "little gem lettuces" },
      { qty: 0.5, item: "cucumber", plural: "cucumbers" },
      { qty: 4, unit: "tbsp", item: "mayonnaise", cupboard: true },
      { qty: 2, unit: "tbsp", item: "tomato ketchup", cupboard: true },
      { qty: 1, item: "lemon", plural: "lemons" },
      { qty: 1, unit: "pinch", item: "paprika", cupboard: true }
    ],
    steps: [
      "Shred the lettuce and dice the cucumber. Divide between four glasses or small bowls.",
      "Mix the mayonnaise and ketchup with a squeeze of lemon juice to make the sauce.",
      "Stir the prawns into the sauce and spoon on top of the lettuce.",
      "Sprinkle with paprika and serve with a lemon wedge."
    ]
  },
  {
    id: "garlic-mushrooms", name: "Garlic mushrooms on toast", emoji: "🍄",
    course: "starter", veg: true, serves: 4, prep: 5, cook: 10,
    ingredients: [
      { qty: 400, unit: "g", item: "chestnut mushrooms" },
      { qty: 3, item: "garlic clove", whole: true, plural: "garlic cloves" },
      { qty: 30, unit: "g", item: "butter" },
      { qty: 1, unit: "tbsp", item: "olive oil", cupboard: true },
      { qty: 3, unit: "tbsp", item: "crème fraîche" },
      { qty: 4, item: "slice of sourdough", whole: true, plural: "slices of sourdough" },
      { qty: 1, unit: "bunch", item: "parsley" },
      { item: "salt and pepper", cupboard: true }
    ],
    steps: [
      "Slice the mushrooms. Crush the garlic. Chop the parsley.",
      "Heat the butter and oil in a large frying pan. Fry the mushrooms on a high heat for 5 minutes until golden.",
      "Add the garlic and cook for 1 more minute. Stir in the crème fraîche and most of the parsley. Season.",
      "Toast the sourdough, pile the mushrooms on top and scatter over the rest of the parsley."
    ]
  },
  {
    id: "satay-skewers", name: "Chicken satay skewers", emoji: "🍢",
    course: "starter", main: "chicken", serves: 4, prep: 45, cook: 10,
    ingredients: [
      { qty: 2, item: "chicken breast", plural: "chicken breasts" },
      { qty: 2, unit: "tbsp", item: "soy sauce", cupboard: true },
      { qty: 1, unit: "tsp", item: "curry powder", cupboard: true },
      { qty: 1, unit: "tbsp", item: "honey", cupboard: true },
      { qty: 4, unit: "tbsp", item: "smooth peanut butter" },
      { qty: 200, unit: "ml", item: "coconut milk" },
      { qty: 1, item: "lime", plural: "limes" },
      { qty: 8, item: "wooden skewer", whole: true, plural: "wooden skewers" }
    ],
    steps: [
      "Soak the skewers in water for 30 minutes so they don't burn.",
      "Cut the chicken into long thin strips. Mix with half the soy sauce, the curry powder and honey. Leave for 30 minutes.",
      "Thread the chicken onto the skewers. Grill or griddle for 8–10 minutes, turning, until cooked through.",
      "For the sauce, warm the peanut butter, coconut milk, the rest of the soy sauce and the juice of the lime in a small pan. Stir until smooth.",
      "Serve the skewers with the sauce for dipping."
    ]
  },

  // ---- More starters ----
  {
    id: "tomato-basil-soup", name: "Tomato and basil soup", emoji: "🍅",
    course: "starter", veg: true, serves: 4, prep: 10, cook: 30,
    ingredients: [
      { qty: 1, item: "onion", plural: "onions" },
      { qty: 2, item: "garlic clove", whole: true, plural: "garlic cloves" },
      { qty: 1, item: "carrot", plural: "carrots" },
      { qty: 2, unit: "tin", item: "chopped tomatoes (400 g)" },
      { qty: 500, unit: "ml", item: "vegetable stock" },
      { qty: 1, unit: "tsp", item: "caster sugar", cupboard: true },
      { qty: 1, unit: "bunch", item: "basil" },
      { qty: 50, unit: "ml", item: "double cream" },
      { qty: 1, unit: "tbsp", item: "olive oil", cupboard: true },
      { item: "salt and pepper", cupboard: true }
    ],
    steps: [
      "Chop the onion, garlic and carrot and cook in the oil for 8 minutes until soft.",
      "Add the tomatoes, stock and sugar and simmer for 20 minutes.",
      "Add most of the basil and blend until smooth. Season to taste.",
      "Serve with a swirl of cream and the rest of the basil."
    ]
  },
  {
    id: "minestrone", name: "Minestrone soup", emoji: "🥣",
    course: "starter", veg: true, serves: 4, prep: 15, cook: 35,
    ingredients: [
      { qty: 1, item: "onion", plural: "onions" },
      { qty: 1, item: "carrot", plural: "carrots" },
      { qty: 1, item: "celery stick", plural: "celery sticks" },
      { qty: 2, item: "garlic clove", whole: true, plural: "garlic cloves" },
      { qty: 1, item: "courgette", plural: "courgettes" },
      { qty: 1, unit: "tin", item: "chopped tomatoes (400 g)" },
      { qty: 1, unit: "l", item: "vegetable stock" },
      { qty: 75, unit: "g", item: "small pasta shapes" },
      { qty: 1, unit: "tin", item: "cannellini beans (400 g)" },
      { qty: 50, unit: "g", item: "baby spinach" },
      { qty: 30, unit: "g", item: "vegetarian Italian-style hard cheese" },
      { qty: 1, unit: "tbsp", item: "olive oil", cupboard: true }
    ],
    steps: [
      "Dice the onion, carrot, celery, garlic and courgette and cook in the oil for 10 minutes.",
      "Add the tomatoes and stock and simmer for 10 minutes.",
      "Add the pasta and drained beans and simmer for 10 minutes until the pasta is cooked.",
      "Stir in the spinach and serve with grated cheese."
    ]
  },
  {
    id: "pea-mint-soup", name: "Pea and mint soup", emoji: "🥣",
    course: "starter", veg: true, serves: 4, prep: 5, cook: 20,
    ingredients: [
      { qty: 1, item: "onion", plural: "onions" },
      { qty: 25, unit: "g", item: "butter" },
      { qty: 500, unit: "g", item: "frozen peas" },
      { qty: 700, unit: "ml", item: "vegetable stock" },
      { qty: 1, unit: "bunch", item: "mint" },
      { qty: 4, unit: "tbsp", item: "crème fraîche" },
      { item: "salt and pepper", cupboard: true }
    ],
    steps: [
      "Chop the onion and cook in the butter for 6 minutes.",
      "Add the peas and stock, bring to the boil and simmer for 5 minutes.",
      "Add most of the mint leaves and blend until smooth. Season.",
      "Serve with a spoonful of crème fraîche and the rest of the mint."
    ]
  },
  {
    id: "french-onion-soup", name: "French onion soup", emoji: "🧅",
    course: "starter", serves: 4, prep: 15, cook: 60,
    ingredients: [
      { qty: 4, item: "onion", plural: "onions" },
      { qty: 40, unit: "g", item: "butter" },
      { qty: 1, unit: "tsp", item: "caster sugar", cupboard: true },
      { qty: 1, unit: "tbsp", item: "plain flour", cupboard: true },
      { qty: 150, unit: "ml", item: "white wine" },
      { qty: 1, unit: "l", item: "beef stock" },
      { qty: 2, item: "thyme sprig", plural: "thyme sprigs" },
      { qty: 0.5, item: "baguette", plural: "baguettes" },
      { qty: 100, unit: "g", item: "Gruyère" }
    ],
    steps: [
      "Thinly slice the onions. Cook slowly in the butter with the sugar for 35–40 minutes until deep golden.",
      "Stir in the flour, then the wine, stock and thyme. Simmer for 20 minutes.",
      "Slice and toast the baguette, then top with grated Gruyère.",
      "Ladle the soup into bowls, float the cheese toasts on top and grill until bubbling."
    ]
  },
  {
    id: "caprese-salad", name: "Tomato and mozzarella salad", emoji: "🍅",
    course: "starter", veg: true, serves: 4, prep: 10, cook: 0,
    ingredients: [
      { qty: 4, item: "ripe tomato", plural: "ripe tomatoes" },
      { qty: 2, item: "mozzarella ball", whole: true, plural: "mozzarella balls" },
      { qty: 1, unit: "bunch", item: "basil" },
      { qty: 3, unit: "tbsp", item: "olive oil", cupboard: true },
      { qty: 1, unit: "tbsp", item: "balsamic vinegar", cupboard: true },
      { item: "salt and pepper", cupboard: true }
    ],
    steps: [
      "Slice the tomatoes and mozzarella.",
      "Arrange them on a plate, overlapping, with basil leaves in between.",
      "Drizzle with the oil and balsamic vinegar and season with salt and pepper."
    ]
  },
  {
    id: "garlic-bread", name: "Cheesy garlic bread", emoji: "🥖",
    course: "starter", veg: true, serves: 4, prep: 10, cook: 12, oven: 200,
    ingredients: [
      { qty: 1, item: "baguette", plural: "baguettes" },
      { qty: 75, unit: "g", item: "butter" },
      { qty: 3, item: "garlic clove", whole: true, plural: "garlic cloves" },
      { qty: 1, unit: "bunch", item: "parsley" },
      { qty: 1, item: "mozzarella ball", whole: true, plural: "mozzarella balls" }
    ],
    steps: [
      "Heat the oven to {oven}. Mix the soft butter with the crushed garlic and chopped parsley.",
      "Cut the baguette into thick slices without cutting all the way through.",
      "Spread the garlic butter between the slices and tuck in torn mozzarella.",
      "Wrap in foil and bake for 10 minutes, then open the foil for 2–3 minutes to crisp."
    ]
  },
  {
    id: "halloumi-skewers", name: "Halloumi and vegetable skewers", emoji: "🍢",
    course: "starter", veg: true, serves: 4, prep: 15, cook: 10,
    ingredients: [
      { qty: 250, unit: "g", item: "halloumi" },
      { qty: 1, item: "red pepper", plural: "red peppers" },
      { qty: 1, item: "courgette", plural: "courgettes" },
      { qty: 1, item: "red onion", plural: "red onions" },
      { qty: 1, item: "lemon", plural: "lemons" },
      { qty: 2, unit: "tbsp", item: "olive oil", cupboard: true },
      { qty: 1, unit: "tsp", item: "dried oregano", cupboard: true },
      { qty: 100, unit: "g", item: "Greek yoghurt" },
      { qty: 8, item: "wooden skewer", whole: true, plural: "wooden skewers" }
    ],
    steps: [
      "Soak the skewers in water for 20 minutes. Cut the halloumi, pepper, courgette and onion into chunks.",
      "Toss with the oil, oregano and lemon zest, then thread onto skewers.",
      "Griddle or grill for 8–10 minutes, turning, until charred.",
      "Serve with the yoghurt mixed with a squeeze of lemon."
    ]
  },
  {
    id: "hummus-pitta", name: "Hummus with warm pitta and crudités", emoji: "🫓",
    course: "starter", veg: true, serves: 4, prep: 10, cook: 5,
    ingredients: [
      { qty: 1, unit: "tin", item: "chickpeas (400 g)" },
      { qty: 1, item: "garlic clove", whole: true, plural: "garlic cloves" },
      { qty: 1, item: "lemon", plural: "lemons" },
      { qty: 3, unit: "tbsp", item: "olive oil", cupboard: true },
      { qty: 1, unit: "tsp", item: "ground cumin", cupboard: true },
      { qty: 1, unit: "tsp", item: "smoked paprika", cupboard: true },
      { qty: 4, item: "pitta bread", whole: true, plural: "pitta breads" },
      { qty: 2, item: "carrot", plural: "carrots" },
      { qty: 0.5, item: "cucumber", plural: "cucumbers" },
      { qty: 1, item: "red pepper", plural: "red peppers" }
    ],
    steps: [
      "Drain the chickpeas, keeping a little of the liquid.",
      "Blend with the garlic, lemon juice, most of the oil, cumin and a splash of the liquid until smooth.",
      "Spoon into a bowl, drizzle with the rest of the oil and sprinkle with paprika.",
      "Warm and slice the pittas, cut the veg into sticks and serve for dipping."
    ]
  },
  {
    id: "onion-bhajis", name: "Onion bhajis", emoji: "🧅",
    course: "starter", veg: true, serves: 4, prep: 15, cook: 15,
    ingredients: [
      { qty: 2, item: "onion", plural: "onions" },
      { qty: 100, unit: "g", item: "gram flour" },
      { qty: 1, unit: "tsp", item: "ground cumin", cupboard: true },
      { qty: 1, unit: "tsp", item: "ground turmeric", cupboard: true },
      { qty: 1, unit: "tsp", item: "chilli powder", cupboard: true },
      { qty: 1, unit: "bunch", item: "coriander" },
      { qty: 200, unit: "ml", item: "vegetable oil", cupboard: true },
      { qty: 4, unit: "tbsp", item: "mango chutney" },
      { qty: 100, unit: "g", item: "natural yoghurt" },
      { item: "salt and pepper", cupboard: true }
    ],
    steps: [
      "Thinly slice the onions. Mix with the gram flour, spices, chopped coriander and a pinch of salt.",
      "Add cold water a little at a time to make a thick batter that coats the onions.",
      "Heat the oil in a deep pan. Fry tablespoons of the mix for 3–4 minutes each side until crisp and golden.",
      "Drain on kitchen paper and serve with mango chutney and yoghurt."
    ]
  },
  {
    id: "sticky-chicken-wings", name: "Sticky honey chicken wings", emoji: "🍗",
    course: "starter", main: "chicken", serves: 4, prep: 10, cook: 40, oven: 200,
    ingredients: [
      { qty: 1, unit: "kg", item: "chicken wings" },
      { qty: 3, unit: "tbsp", item: "honey", cupboard: true },
      { qty: 3, unit: "tbsp", item: "soy sauce", cupboard: true },
      { qty: 2, item: "garlic clove", whole: true, plural: "garlic cloves" },
      { qty: 1, unit: "tsp", item: "smoked paprika", cupboard: true },
      { qty: 2, item: "spring onion", plural: "spring onions" },
      { qty: 1, unit: "tbsp", item: "vegetable oil", cupboard: true }
    ],
    steps: [
      "Heat the oven to {oven}. Toss the wings in the oil and paprika and spread on a lined tray.",
      "Roast for 25 minutes.",
      "Mix the honey, soy sauce and crushed garlic. Toss the wings in it and roast for 15 minutes more until sticky and cooked through.",
      "Scatter with sliced spring onions."
    ]
  },
  {
    id: "loaded-potato-skins", name: "Loaded potato skins", emoji: "🥔",
    course: "starter", main: "pork", serves: 4, prep: 15, cook: 75, oven: 200,
    ingredients: [
      { qty: 4, item: "baking potato", whole: true, plural: "baking potatoes" },
      { qty: 100, unit: "g", item: "smoked bacon lardons" },
      { qty: 100, unit: "g", item: "cheddar" },
      { qty: 100, unit: "ml", item: "soured cream" },
      { qty: 2, item: "spring onion", plural: "spring onions" },
      { qty: 1, unit: "tbsp", item: "olive oil", cupboard: true }
    ],
    steps: [
      "Heat the oven to {oven}. Rub the potatoes with oil and bake for 1 hour until soft.",
      "Fry the lardons until crisp.",
      "Halve the potatoes, scoop out most of the middle (save it for mash), and fill the skins with bacon and grated cheese.",
      "Bake for 12–15 minutes until crisp and bubbling. Top with soured cream and spring onions."
    ]
  },
  {
    id: "nachos", name: "Loaded nachos", emoji: "🧀",
    course: "starter", veg: true, serves: 4, prep: 10, cook: 10, oven: 200,
    ingredients: [
      { qty: 200, unit: "g", item: "tortilla chips" },
      { qty: 150, unit: "g", item: "cheddar" },
      { qty: 1, unit: "tin", item: "black beans (400 g)" },
      { qty: 150, unit: "g", item: "salsa" },
      { qty: 1, item: "avocado", plural: "avocados" },
      { qty: 1, item: "lime", plural: "limes" },
      { qty: 100, unit: "ml", item: "soured cream" },
      { qty: 2, unit: "tbsp", item: "pickled jalapeños" },
      { qty: 1, unit: "bunch", item: "coriander" }
    ],
    steps: [
      "Heat the oven to {oven}.",
      "Spread the chips in an ovenproof dish. Scatter with the drained beans and grated cheese.",
      "Bake for 8–10 minutes until the cheese melts.",
      "Mash the avocado with lime juice. Top the nachos with salsa, avocado, soured cream, jalapeños and coriander."
    ]
  },
  {
    id: "smoked-salmon-crostini", name: "Smoked salmon crostini", emoji: "🐟",
    course: "starter", main: "fish", serves: 4, prep: 10, cook: 5,
    ingredients: [
      { qty: 1, item: "baguette", plural: "baguettes" },
      { qty: 150, unit: "g", item: "smoked salmon" },
      { qty: 150, unit: "g", item: "cream cheese" },
      { qty: 1, item: "lemon", plural: "lemons" },
      { qty: 1, unit: "bunch", item: "dill" },
      { qty: 1, unit: "tbsp", item: "olive oil", cupboard: true },
      { item: "salt and pepper", cupboard: true }
    ],
    steps: [
      "Slice the baguette thinly, brush with oil and toast until golden.",
      "Mix the cream cheese with lemon zest and some chopped dill.",
      "Spread on the toasts and top with smoked salmon.",
      "Finish with a squeeze of lemon, black pepper and the rest of the dill."
    ]
  },
  {
    id: "melon-parma-ham", name: "Melon and Parma ham", emoji: "🍈",
    course: "starter", main: "pork", serves: 4, prep: 10, cook: 0,
    ingredients: [
      { qty: 1, item: "cantaloupe melon", plural: "cantaloupe melons" },
      { qty: 120, unit: "g", item: "Parma ham" },
      { qty: 50, unit: "g", item: "mixed salad leaves" },
      { qty: 1, unit: "tbsp", item: "olive oil", cupboard: true },
      { qty: 1, unit: "tbsp", item: "balsamic vinegar", cupboard: true },
      { item: "salt and pepper", cupboard: true }
    ],
    steps: [
      "Halve the melon, scoop out the seeds and cut into thin wedges, removing the skin.",
      "Arrange the melon and ham on plates with a few salad leaves.",
      "Drizzle with the oil and balsamic and add a twist of black pepper."
    ]
  },
  {
    id: "stuffed-mushrooms", name: "Garlic and cheese stuffed mushrooms", emoji: "🍄",
    course: "starter", veg: true, serves: 4, prep: 10, cook: 20, oven: 200,
    ingredients: [
      { qty: 400, unit: "g", item: "chestnut mushrooms" },
      { qty: 100, unit: "g", item: "cream cheese" },
      { qty: 2, item: "garlic clove", whole: true, plural: "garlic cloves" },
      { qty: 30, unit: "g", item: "panko breadcrumbs" },
      { qty: 30, unit: "g", item: "vegetarian Italian-style hard cheese" },
      { qty: 1, unit: "bunch", item: "parsley" },
      { qty: 1, unit: "tbsp", item: "olive oil", cupboard: true },
      { qty: 50, unit: "g", item: "mixed salad leaves" }
    ],
    steps: [
      "Heat the oven to {oven}. Pull the stalks out of the mushrooms and chop the stalks finely.",
      "Mix the stalks with the cream cheese, crushed garlic and chopped parsley. Fill the mushrooms.",
      "Mix the breadcrumbs and grated cheese, sprinkle on top and drizzle with oil.",
      "Bake for 18–20 minutes until golden. Serve with salad leaves."
    ]
  },

  // ---------------- MAINS ----------------
  {
    id: "chicken-fajitas", name: "Chicken fajitas", emoji: "🌯",
    course: "main", main: "chicken", serves: 4, prep: 15, cook: 15,
    ingredients: [
      { qty: 3, item: "chicken breast", plural: "chicken breasts" },
      { qty: 2, item: "red pepper", plural: "red peppers" },
      { qty: 1, item: "red onion", plural: "red onions" },
      { qty: 2, unit: "tsp", item: "smoked paprika", cupboard: true },
      { qty: 1, unit: "tsp", item: "ground cumin", cupboard: true },
      { qty: 1, unit: "tsp", item: "chilli powder", cupboard: true },
      { qty: 1, unit: "tbsp", item: "olive oil", cupboard: true },
      { qty: 1, item: "lime", plural: "limes" },
      { qty: 8, item: "flour tortilla", whole: true, plural: "flour tortillas" },
      { qty: 150, unit: "ml", item: "soured cream" },
      { qty: 100, unit: "g", item: "cheddar" }
    ],
    steps: [
      "Slice the chicken, peppers and onion into thin strips.",
      "Mix the chicken with the paprika, cumin, chilli powder and half the oil.",
      "Heat the rest of the oil in a large frying pan on a high heat. Cook the chicken for 5–6 minutes until browned.",
      "Add the peppers and onion and cook for another 5 minutes until softened and the chicken is cooked through. Squeeze over the lime juice.",
      "Warm the tortillas. Grate the cheese. Fill the tortillas with the chicken, soured cream and cheese, then roll up."
    ]
  },
  {
    id: "spaghetti-bolognese", name: "Spaghetti bolognese", emoji: "🍝",
    course: "main", main: "beef", serves: 4, prep: 10, cook: 45,
    ingredients: [
      { qty: 500, unit: "g", item: "beef mince" },
      { qty: 1, item: "onion", plural: "onions" },
      { qty: 1, item: "carrot", plural: "carrots" },
      { qty: 1, item: "celery stick", plural: "celery sticks" },
      { qty: 2, item: "garlic clove", whole: true, plural: "garlic cloves" },
      { qty: 2, unit: "tin", item: "chopped tomatoes (400 g)" },
      { qty: 2, unit: "tbsp", item: "tomato purée", cupboard: true },
      { qty: 1, unit: "tsp", item: "dried oregano", cupboard: true },
      { qty: 1, item: "beef stock cube", whole: true, plural: "beef stock cubes", cupboard: true },
      { qty: 1, unit: "tbsp", item: "olive oil", cupboard: true },
      { qty: 400, unit: "g", item: "spaghetti" },
      { qty: 40, unit: "g", item: "parmesan" }
    ],
    steps: [
      "Finely chop the onion, carrot, celery and garlic.",
      "Heat the oil in a large pan and cook the vegetables for 8 minutes until soft.",
      "Add the mince and cook, breaking it up, until browned all over.",
      "Stir in the tomatoes, tomato purée, oregano and crumbled stock cube. Simmer gently for 30 minutes, stirring now and then.",
      "Meanwhile, cook the spaghetti following the pack instructions. Drain.",
      "Serve the sauce on the spaghetti with grated parmesan."
    ]
  },
  {
    id: "cottage-pie", name: "Cottage pie", emoji: "🥧",
    course: "main", main: "beef", serves: 4, prep: 20, cook: 60, oven: 200,
    ingredients: [
      { qty: 500, unit: "g", item: "beef mince" },
      { qty: 1, item: "onion", plural: "onions" },
      { qty: 2, item: "carrot", plural: "carrots" },
      { qty: 1, unit: "tbsp", item: "plain flour", cupboard: true },
      { qty: 2, unit: "tbsp", item: "tomato purée", cupboard: true },
      { qty: 1, unit: "tbsp", item: "Worcestershire sauce", cupboard: true },
      { qty: 400, unit: "ml", item: "beef stock" },
      { qty: 900, unit: "g", item: "potatoes" },
      { qty: 50, unit: "g", item: "butter" },
      { qty: 75, unit: "ml", item: "milk" },
      { qty: 50, unit: "g", item: "cheddar" },
      { qty: 1, unit: "tbsp", item: "olive oil", cupboard: true }
    ],
    steps: [
      "Finely chop the onion and carrots. Heat the oil in a large pan and cook them for 8 minutes.",
      "Add the mince and brown it. Stir in the flour, tomato purée and Worcestershire sauce, then the stock. Simmer for 20 minutes until thick.",
      "Meanwhile, peel the potatoes, cut into chunks and boil for 15–20 minutes until soft. Drain and mash with the butter and milk.",
      "Heat the oven to {oven}.",
      "Spoon the mince into an ovenproof dish. Spread the mash on top and grate over the cheese.",
      "Bake for 25–30 minutes until golden and bubbling."
    ]
  },
  {
    id: "chilli-con-carne", name: "Chilli con carne", emoji: "🌶️",
    course: "main", main: "beef", serves: 4, prep: 10, cook: 40,
    ingredients: [
      { qty: 500, unit: "g", item: "beef mince" },
      { qty: 1, item: "onion", plural: "onions" },
      { qty: 1, item: "red pepper", plural: "red peppers" },
      { qty: 2, item: "garlic clove", whole: true, plural: "garlic cloves" },
      { qty: 1, unit: "tsp", item: "chilli powder", cupboard: true },
      { qty: 1, unit: "tsp", item: "ground cumin", cupboard: true },
      { qty: 1, unit: "tsp", item: "smoked paprika", cupboard: true },
      { qty: 1, unit: "tin", item: "chopped tomatoes (400 g)" },
      { qty: 1, unit: "tin", item: "kidney beans (400 g)" },
      { qty: 2, unit: "tbsp", item: "tomato purée", cupboard: true },
      { qty: 1, item: "beef stock cube", whole: true, plural: "beef stock cubes", cupboard: true },
      { qty: 1, unit: "tbsp", item: "olive oil", cupboard: true },
      { qty: 300, unit: "g", item: "long-grain rice" }
    ],
    steps: [
      "Chop the onion, pepper and garlic. Heat the oil in a large pan and cook them for 5 minutes.",
      "Add the mince and brown it. Stir in the chilli powder, cumin and paprika and cook for 1 minute.",
      "Add the tomatoes, tomato purée, crumbled stock cube and a splash of water. Simmer for 20 minutes.",
      "Drain and rinse the kidney beans, add them to the pan and simmer for 10 more minutes.",
      "Meanwhile, cook the rice following the pack instructions. Serve the chilli on the rice."
    ]
  },
  {
    id: "thai-green-curry", name: "Thai green chicken curry", emoji: "🍛",
    course: "main", main: "chicken", serves: 4, prep: 10, cook: 25,
    ingredients: [
      { qty: 500, unit: "g", item: "boneless chicken thighs" },
      { qty: 3, unit: "tbsp", item: "Thai green curry paste" },
      { qty: 400, unit: "ml", item: "coconut milk" },
      { qty: 200, unit: "g", item: "green beans" },
      { qty: 1, unit: "tbsp", item: "fish sauce", cupboard: true },
      { qty: 1, item: "lime", plural: "limes" },
      { qty: 1, unit: "bunch", item: "coriander" },
      { qty: 1, unit: "tbsp", item: "vegetable oil", cupboard: true },
      { qty: 300, unit: "g", item: "jasmine rice" }
    ],
    steps: [
      "Cut the chicken into bite-sized pieces. Trim the green beans and cut in half.",
      "Heat the oil in a large pan. Fry the curry paste for 1 minute, then add the chicken and cook for 5 minutes.",
      "Pour in the coconut milk and simmer for 10 minutes.",
      "Add the green beans and simmer for 5 more minutes until the chicken is cooked through. Stir in the fish sauce and lime juice.",
      "Meanwhile, cook the rice following the pack instructions. Serve the curry on the rice, scattered with chopped coriander."
    ]
  },
  {
    id: "salmon-traybake", name: "Lemon salmon traybake", emoji: "🐟",
    course: "main", main: "fish", serves: 4, prep: 10, cook: 35, oven: 200,
    ingredients: [
      { qty: 4, item: "salmon fillet", whole: true, plural: "salmon fillets" },
      { qty: 750, unit: "g", item: "new potatoes" },
      { qty: 250, unit: "g", item: "cherry tomatoes" },
      { qty: 200, unit: "g", item: "tenderstem broccoli" },
      { qty: 2, item: "garlic clove", whole: true, plural: "garlic cloves" },
      { qty: 1, item: "lemon", plural: "lemons" },
      { qty: 2, unit: "tbsp", item: "olive oil", cupboard: true },
      { item: "salt and pepper", cupboard: true }
    ],
    steps: [
      "Heat the oven to {oven}.",
      "Halve the potatoes, toss with half the oil and some salt and pepper in a large roasting tin. Roast for 20 minutes.",
      "Add the broccoli, tomatoes and sliced garlic to the tin and drizzle with the rest of the oil.",
      "Sit the salmon on top and lay thin lemon slices over each fillet.",
      "Roast for 12–15 minutes until the salmon flakes easily."
    ]
  },
  {
    id: "sausage-casserole", name: "Sausage and bean casserole", emoji: "🌭",
    course: "main", main: "pork", serves: 4, prep: 10, cook: 40,
    ingredients: [
      { qty: 8, item: "pork sausage", whole: true, plural: "pork sausages" },
      { qty: 1, item: "onion", plural: "onions" },
      { qty: 2, item: "garlic clove", whole: true, plural: "garlic cloves" },
      { qty: 1, unit: "tsp", item: "smoked paprika", cupboard: true },
      { qty: 1, unit: "tin", item: "chopped tomatoes (400 g)" },
      { qty: 1, unit: "tin", item: "butter beans (400 g)" },
      { qty: 1, unit: "tin", item: "cannellini beans (400 g)" },
      { qty: 200, unit: "ml", item: "chicken stock" },
      { qty: 1, unit: "tbsp", item: "olive oil", cupboard: true },
      { qty: 1, item: "crusty loaf", plural: "crusty loaves" }
    ],
    steps: [
      "Heat the oil in a large pan or casserole dish and brown the sausages all over. Take them out.",
      "Slice the onion and garlic, add to the pan and cook for 5 minutes until soft. Stir in the paprika.",
      "Add the tomatoes and stock. Drain the beans and add them too.",
      "Put the sausages back in, cover and simmer for 25 minutes until the sausages are cooked through.",
      "Serve with crusty bread."
    ]
  },
  {
    id: "pork-stir-fry", name: "Pork noodle stir-fry", emoji: "🥢",
    course: "main", main: "pork", serves: 4, prep: 15, cook: 10,
    ingredients: [
      { qty: 400, unit: "g", item: "pork fillet" },
      { qty: 300, unit: "g", item: "medium egg noodles" },
      { qty: 1, item: "red pepper", plural: "red peppers" },
      { qty: 300, unit: "g", item: "broccoli" },
      { qty: 4, item: "spring onion", plural: "spring onions" },
      { qty: 2, item: "garlic clove", whole: true, plural: "garlic cloves" },
      { qty: 1, item: "thumb-sized piece of ginger", plural: "thumb-sized pieces of ginger" },
      { qty: 3, unit: "tbsp", item: "soy sauce", cupboard: true },
      { qty: 2, unit: "tbsp", item: "sweet chilli sauce" },
      { qty: 1, unit: "tbsp", item: "vegetable oil", cupboard: true }
    ],
    steps: [
      "Slice the pork into thin strips. Slice the pepper and spring onions, cut the broccoli into small florets, and grate the garlic and ginger.",
      "Cook the noodles following the pack instructions. Drain.",
      "Heat the oil in a wok or large frying pan on a high heat. Stir-fry the pork for 3–4 minutes until browned.",
      "Add the vegetables, garlic and ginger and stir-fry for 3 minutes.",
      "Add the noodles, soy sauce and sweet chilli sauce. Toss together for 1–2 minutes until hot."
    ]
  },
  {
    id: "mushroom-risotto", name: "Mushroom risotto", emoji: "🍚",
    course: "main", veg: true, serves: 4, prep: 10, cook: 30,
    ingredients: [
      { qty: 300, unit: "g", item: "risotto rice" },
      { qty: 300, unit: "g", item: "chestnut mushrooms" },
      { qty: 1, item: "onion", plural: "onions" },
      { qty: 2, item: "garlic clove", whole: true, plural: "garlic cloves" },
      { qty: 1.2, unit: "l", item: "vegetable stock" },
      { qty: 125, unit: "ml", item: "white wine" },
      { qty: 40, unit: "g", item: "butter" },
      { qty: 50, unit: "g", item: "vegetarian Italian-style hard cheese" },
      { qty: 1, unit: "tbsp", item: "olive oil", cupboard: true },
      { qty: 1, unit: "bunch", item: "parsley" }
    ],
    steps: [
      "Keep the stock hot in a pan on a low heat. Chop the onion and garlic, and slice the mushrooms.",
      "Heat the oil and half the butter in a large pan. Cook the onion for 5 minutes, then add the mushrooms and garlic for 5 more.",
      "Stir in the rice for 1 minute. Add the wine (if using) and let it bubble away.",
      "Add the stock a ladle at a time, stirring, waiting until each ladle is soaked up before adding the next. This takes about 20 minutes.",
      "When the rice is soft but still has a slight bite, stir in the rest of the butter, the grated cheese and chopped parsley. Rest for 2 minutes, then serve."
    ]
  },
  {
    id: "chickpea-curry", name: "Chickpea and spinach curry", emoji: "🥘",
    course: "main", veg: true, serves: 4, prep: 10, cook: 25,
    ingredients: [
      { qty: 2, unit: "tin", item: "chickpeas (400 g)" },
      { qty: 1, unit: "tin", item: "chopped tomatoes (400 g)" },
      { qty: 400, unit: "ml", item: "coconut milk" },
      { qty: 200, unit: "g", item: "baby spinach" },
      { qty: 1, item: "onion", plural: "onions" },
      { qty: 3, item: "garlic clove", whole: true, plural: "garlic cloves" },
      { qty: 1, item: "thumb-sized piece of ginger", plural: "thumb-sized pieces of ginger" },
      { qty: 2, unit: "tbsp", item: "medium curry paste" },
      { qty: 1, unit: "tbsp", item: "vegetable oil", cupboard: true },
      { qty: 300, unit: "g", item: "basmati rice" },
      { qty: 1, unit: "bunch", item: "coriander" }
    ],
    steps: [
      "Chop the onion. Grate the garlic and ginger.",
      "Heat the oil in a large pan and cook the onion for 5 minutes. Add the garlic, ginger and curry paste and cook for 1 minute.",
      "Drain the chickpeas. Add them with the tomatoes and coconut milk. Simmer for 15 minutes.",
      "Stir in the spinach a handful at a time until it wilts.",
      "Meanwhile, cook the rice following the pack instructions. Serve the curry on the rice with chopped coriander."
    ]
  },

  // ---- More mains: chicken ----
  {
    id: "chicken-tikka-masala", name: "Chicken tikka masala", emoji: "🍛",
    course: "main", main: "chicken", serves: 4, prep: 15, cook: 35,
    ingredients: [
      { qty: 600, unit: "g", item: "chicken breast" },
      { qty: 150, unit: "g", item: "natural yoghurt" },
      { qty: 3, unit: "tbsp", item: "tikka curry paste" },
      { qty: 1, item: "onion", plural: "onions" },
      { qty: 2, item: "garlic clove", whole: true, plural: "garlic cloves" },
      { qty: 1, item: "thumb-sized piece of ginger", plural: "thumb-sized pieces of ginger" },
      { qty: 1, unit: "tin", item: "chopped tomatoes (400 g)" },
      { qty: 150, unit: "ml", item: "double cream" },
      { qty: 1, unit: "tsp", item: "garam masala", cupboard: true },
      { qty: 1, unit: "tbsp", item: "vegetable oil", cupboard: true },
      { qty: 300, unit: "g", item: "basmati rice" },
      { qty: 1, unit: "bunch", item: "coriander" }
    ],
    steps: [
      "Cut the chicken into chunks and mix with the yoghurt and a third of the curry paste.",
      "Fry the chicken in half the oil for 6–8 minutes until browned. Lift out.",
      "Add the rest of the oil, the chopped onion, garlic and grated ginger and cook for 5 minutes. Stir in the rest of the curry paste for 1 minute.",
      "Add the tomatoes and simmer for 10 minutes. Return the chicken, add the cream and garam masala and simmer for 10 minutes until the chicken is cooked through.",
      "Meanwhile, cook the rice following the pack instructions. Serve with chopped coriander."
    ]
  },
  {
    id: "chicken-korma", name: "Chicken korma", emoji: "🍛",
    course: "main", main: "chicken", serves: 4, prep: 10, cook: 30,
    ingredients: [
      { qty: 600, unit: "g", item: "boneless chicken thighs" },
      { qty: 1, item: "onion", plural: "onions" },
      { qty: 2, item: "garlic clove", whole: true, plural: "garlic cloves" },
      { qty: 3, unit: "tbsp", item: "korma curry paste" },
      { qty: 400, unit: "ml", item: "coconut milk" },
      { qty: 150, unit: "g", item: "natural yoghurt" },
      { qty: 2, unit: "tbsp", item: "mango chutney" },
      { qty: 1, unit: "tbsp", item: "vegetable oil", cupboard: true },
      { qty: 300, unit: "g", item: "basmati rice" },
      { qty: 4, item: "naan bread", whole: true, plural: "naan breads" }
    ],
    steps: [
      "Chop the onion and garlic. Cut the chicken into bite-sized pieces.",
      "Heat the oil and cook the onion and garlic for 5 minutes. Stir in the curry paste for 1 minute.",
      "Add the chicken and cook for 5 minutes, then pour in the coconut milk and simmer for 15 minutes.",
      "Take off the heat and stir in the yoghurt and mango chutney.",
      "Cook the rice following the pack instructions and warm the naan. Serve together."
    ]
  },
  {
    id: "butter-chicken", name: "Butter chicken", emoji: "🍛",
    course: "main", main: "chicken", serves: 4, prep: 15, cook: 30,
    ingredients: [
      { qty: 600, unit: "g", item: "boneless chicken thighs" },
      { qty: 40, unit: "g", item: "butter" },
      { qty: 1, item: "onion", plural: "onions" },
      { qty: 3, item: "garlic clove", whole: true, plural: "garlic cloves" },
      { qty: 1, item: "thumb-sized piece of ginger", plural: "thumb-sized pieces of ginger" },
      { qty: 2, unit: "tsp", item: "garam masala", cupboard: true },
      { qty: 1, unit: "tsp", item: "ground cumin", cupboard: true },
      { qty: 1, unit: "tsp", item: "chilli powder", cupboard: true },
      { qty: 500, unit: "g", item: "passata" },
      { qty: 150, unit: "ml", item: "double cream" },
      { qty: 1, unit: "tsp", item: "light brown sugar", cupboard: true },
      { qty: 300, unit: "g", item: "basmati rice" }
    ],
    steps: [
      "Cut the chicken into chunks. Finely chop the onion and grate the garlic and ginger.",
      "Melt half the butter and brown the chicken for 5 minutes. Lift out.",
      "Melt the rest of the butter, cook the onion for 5 minutes, then add the garlic, ginger and spices for 1 minute.",
      "Add the passata and sugar and simmer for 10 minutes. Return the chicken, stir in the cream and simmer for 10 minutes more.",
      "Serve with rice cooked following the pack instructions."
    ]
  },
  {
    id: "chicken-traybake", name: "Roast chicken and veg traybake", emoji: "🍗",
    course: "main", main: "chicken", serves: 4, prep: 15, cook: 50, oven: 200,
    ingredients: [
      { qty: 8, item: "chicken thigh (bone-in)", whole: true, plural: "chicken thighs (bone-in)" },
      { qty: 800, unit: "g", item: "new potatoes" },
      { qty: 2, item: "red onion", plural: "red onions" },
      { qty: 2, item: "red pepper", plural: "red peppers" },
      { qty: 1, item: "courgette", plural: "courgettes" },
      { qty: 4, item: "garlic clove", whole: true, plural: "garlic cloves" },
      { qty: 1, item: "lemon", plural: "lemons" },
      { qty: 2, unit: "tsp", item: "dried oregano", cupboard: true },
      { qty: 3, unit: "tbsp", item: "olive oil", cupboard: true },
      { item: "salt and pepper", cupboard: true }
    ],
    steps: [
      "Heat the oven to {oven}.",
      "Halve the potatoes, cut the onions into wedges and chop the peppers and courgette.",
      "Toss the veg and whole garlic cloves in a large roasting tin with most of the oil, the oregano, salt and pepper.",
      "Sit the chicken on top skin-side up, rub with the rest of the oil and add lemon wedges.",
      "Roast for 45–50 minutes until the chicken is golden and cooked through."
    ]
  },
  {
    id: "chicken-cashew-stir-fry", name: "Chicken and cashew stir-fry", emoji: "🥢",
    course: "main", main: "chicken", serves: 4, prep: 15, cook: 10,
    ingredients: [
      { qty: 3, item: "chicken breast", plural: "chicken breasts" },
      { qty: 1, item: "red pepper", plural: "red peppers" },
      { qty: 1, item: "green pepper", plural: "green peppers" },
      { qty: 4, item: "spring onion", plural: "spring onions" },
      { qty: 2, item: "garlic clove", whole: true, plural: "garlic cloves" },
      { qty: 75, unit: "g", item: "cashew nuts" },
      { qty: 3, unit: "tbsp", item: "soy sauce", cupboard: true },
      { qty: 2, unit: "tbsp", item: "hoisin sauce" },
      { qty: 1, unit: "tsp", item: "cornflour", cupboard: true },
      { qty: 1, unit: "tbsp", item: "vegetable oil", cupboard: true },
      { qty: 300, unit: "g", item: "jasmine rice" }
    ],
    steps: [
      "Cook the rice following the pack instructions.",
      "Slice the chicken, peppers and spring onions. Crush the garlic. Mix the soy sauce, hoisin, cornflour and a splash of water.",
      "Toast the cashews in a dry wok for 2 minutes, then tip out.",
      "Heat the oil and stir-fry the chicken for 5 minutes. Add the peppers and garlic for 3 minutes.",
      "Pour in the sauce and bubble for 1 minute. Stir in the cashews and spring onions and serve on the rice."
    ]
  },
  {
    id: "chicken-leek-pie", name: "Chicken and leek pie", emoji: "🥧",
    course: "main", main: "chicken", serves: 4, prep: 20, cook: 45, oven: 200,
    ingredients: [
      { qty: 600, unit: "g", item: "boneless chicken thighs" },
      { qty: 2, item: "leek", plural: "leeks" },
      { qty: 25, unit: "g", item: "butter" },
      { qty: 2, unit: "tbsp", item: "plain flour", cupboard: true },
      { qty: 300, unit: "ml", item: "chicken stock" },
      { qty: 150, unit: "ml", item: "double cream" },
      { qty: 1, unit: "tsp", item: "wholegrain mustard", cupboard: true },
      { qty: 1, unit: "pack", item: "ready-rolled puff pastry (320 g)" },
      { qty: 1, item: "large egg", whole: true, plural: "large eggs" },
      { qty: 500, unit: "g", item: "tenderstem broccoli" }
    ],
    steps: [
      "Heat the oven to {oven}. Cut the chicken into chunks and slice the leeks.",
      "Melt the butter and brown the chicken for 5 minutes. Add the leeks and cook for 5 minutes.",
      "Stir in the flour, then gradually add the stock and cream. Simmer for 5 minutes until thick, then stir in the mustard.",
      "Spoon into a pie dish, lay the pastry over and trim. Brush with beaten egg and cut a small hole in the top.",
      "Bake for 25–30 minutes until golden. Serve with steamed broccoli."
    ]
  },
  {
    id: "chicken-caesar-salad", name: "Chicken Caesar salad", emoji: "🥗",
    course: "main", main: "chicken", serves: 4, prep: 15, cook: 20, oven: 200,
    ingredients: [
      { qty: 3, item: "chicken breast", plural: "chicken breasts" },
      { qty: 2, item: "romaine lettuce", plural: "romaine lettuces" },
      { qty: 0.5, item: "ciabatta loaf", plural: "ciabatta loaves" },
      { qty: 40, unit: "g", item: "parmesan" },
      { qty: 4, unit: "tbsp", item: "mayonnaise", cupboard: true },
      { qty: 1, item: "lemon", plural: "lemons" },
      { qty: 1, item: "garlic clove", whole: true, plural: "garlic cloves" },
      { qty: 1, unit: "tsp", item: "Dijon mustard", cupboard: true },
      { qty: 2, unit: "tbsp", item: "olive oil", cupboard: true },
      { item: "salt and pepper", cupboard: true }
    ],
    steps: [
      "Heat the oven to {oven}. Rub the chicken with half the oil and season. Roast for 20 minutes until cooked through.",
      "Tear the ciabatta into chunks, toss with the rest of the oil and bake for the last 10 minutes to make croutons.",
      "For the dressing, mix the mayonnaise, crushed garlic, mustard, lemon juice and half the grated parmesan.",
      "Chop the lettuce and toss with the dressing. Slice the chicken.",
      "Top the salad with the chicken, croutons and the rest of the parmesan."
    ]
  },
  {
    id: "lemon-herb-chicken-couscous", name: "Lemon and herb chicken with couscous", emoji: "🍋",
    course: "main", main: "chicken", serves: 4, prep: 15, cook: 20,
    ingredients: [
      { qty: 4, item: "chicken breast", plural: "chicken breasts" },
      { qty: 2, item: "lemon", plural: "lemons" },
      { qty: 2, item: "garlic clove", whole: true, plural: "garlic cloves" },
      { qty: 2, unit: "tsp", item: "dried oregano", cupboard: true },
      { qty: 250, unit: "g", item: "couscous" },
      { qty: 300, unit: "ml", item: "chicken stock" },
      { qty: 250, unit: "g", item: "cherry tomatoes" },
      { qty: 0.5, item: "cucumber", plural: "cucumbers" },
      { qty: 1, unit: "bunch", item: "parsley" },
      { qty: 3, unit: "tbsp", item: "olive oil", cupboard: true },
      { qty: 100, unit: "g", item: "feta" }
    ],
    steps: [
      "Mix the zest and juice of one lemon with the crushed garlic, oregano and half the oil. Coat the chicken.",
      "Griddle or fry the chicken for 6–7 minutes each side until cooked through.",
      "Pour the hot stock over the couscous, cover and leave for 5 minutes, then fluff with a fork.",
      "Chop the tomatoes, cucumber and parsley and stir into the couscous with the rest of the oil and the juice of the other lemon.",
      "Slice the chicken and serve on the couscous with crumbled feta."
    ]
  },
  {
    id: "chicken-enchiladas", name: "Chicken enchiladas", emoji: "🌯",
    course: "main", main: "chicken", serves: 4, prep: 20, cook: 25, oven: 200,
    ingredients: [
      { qty: 3, item: "chicken breast", plural: "chicken breasts" },
      { qty: 1, item: "onion", plural: "onions" },
      { qty: 1, item: "red pepper", plural: "red peppers" },
      { qty: 1, unit: "tin", item: "kidney beans (400 g)" },
      { qty: 2, unit: "tsp", item: "smoked paprika", cupboard: true },
      { qty: 1, unit: "tsp", item: "ground cumin", cupboard: true },
      { qty: 500, unit: "g", item: "passata" },
      { qty: 8, item: "flour tortilla", whole: true, plural: "flour tortillas" },
      { qty: 150, unit: "g", item: "cheddar" },
      { qty: 150, unit: "ml", item: "soured cream" },
      { qty: 1, unit: "tbsp", item: "olive oil", cupboard: true }
    ],
    steps: [
      "Heat the oven to {oven}. Slice the chicken, onion and pepper.",
      "Fry the chicken in the oil for 5 minutes, add the onion, pepper and spices and cook for 5 minutes more.",
      "Stir in the drained beans and a third of the passata.",
      "Fill each tortilla, roll up and lay in a baking dish. Pour over the rest of the passata and scatter with grated cheese.",
      "Bake for 20 minutes until bubbling. Serve with soured cream."
    ]
  },
  {
    id: "chicken-chow-mein", name: "Chicken chow mein", emoji: "🍜",
    course: "main", main: "chicken", serves: 4, prep: 15, cook: 10,
    ingredients: [
      { qty: 2, item: "chicken breast", plural: "chicken breasts" },
      { qty: 300, unit: "g", item: "medium egg noodles" },
      { qty: 1, item: "red pepper", plural: "red peppers" },
      { qty: 150, unit: "g", item: "beansprouts" },
      { qty: 100, unit: "g", item: "mangetout" },
      { qty: 4, item: "spring onion", plural: "spring onions" },
      { qty: 2, item: "garlic clove", whole: true, plural: "garlic cloves" },
      { qty: 3, unit: "tbsp", item: "soy sauce", cupboard: true },
      { qty: 1, unit: "tbsp", item: "sesame oil", cupboard: true },
      { qty: 1, unit: "tbsp", item: "vegetable oil", cupboard: true }
    ],
    steps: [
      "Cook the noodles following the pack instructions, drain and toss with the sesame oil.",
      "Slice the chicken, pepper and spring onions. Crush the garlic.",
      "Stir-fry the chicken in the vegetable oil for 5 minutes.",
      "Add the pepper, mangetout and garlic for 2 minutes, then the beansprouts for 1 minute.",
      "Add the noodles, soy sauce and spring onions and toss until hot."
    ]
  },
  {
    id: "teriyaki-chicken-bowls", name: "Teriyaki chicken rice bowls", emoji: "🍚",
    course: "main", main: "chicken", serves: 4, prep: 10, cook: 20,
    ingredients: [
      { qty: 600, unit: "g", item: "boneless chicken thighs" },
      { qty: 5, unit: "tbsp", item: "teriyaki sauce" },
      { qty: 300, unit: "g", item: "jasmine rice" },
      { qty: 200, unit: "g", item: "tenderstem broccoli" },
      { qty: 1, item: "carrot", plural: "carrots" },
      { qty: 0.5, item: "cucumber", plural: "cucumbers" },
      { qty: 2, item: "spring onion", plural: "spring onions" },
      { qty: 1, unit: "tbsp", item: "vegetable oil", cupboard: true }
    ],
    steps: [
      "Cook the rice following the pack instructions.",
      "Cut the chicken into strips and fry in the oil for 8 minutes until golden.",
      "Add the teriyaki sauce and bubble for 2 minutes until sticky and the chicken is cooked through.",
      "Steam the broccoli for 4 minutes. Cut the carrot and cucumber into thin strips.",
      "Fill bowls with rice, chicken and veg and scatter with sliced spring onion."
    ]
  },
  {
    id: "chicken-cacciatore", name: "Chicken cacciatore", emoji: "🍗",
    course: "main", main: "chicken", serves: 4, prep: 15, cook: 45,
    ingredients: [
      { qty: 8, item: "chicken thigh (bone-in)", whole: true, plural: "chicken thighs (bone-in)" },
      { qty: 1, item: "onion", plural: "onions" },
      { qty: 1, item: "red pepper", plural: "red peppers" },
      { qty: 200, unit: "g", item: "mushrooms" },
      { qty: 2, item: "garlic clove", whole: true, plural: "garlic cloves" },
      { qty: 150, unit: "ml", item: "red wine" },
      { qty: 2, unit: "tin", item: "chopped tomatoes (400 g)" },
      { qty: 1, unit: "tsp", item: "dried oregano", cupboard: true },
      { qty: 50, unit: "g", item: "black olives" },
      { qty: 2, unit: "tbsp", item: "olive oil", cupboard: true },
      { qty: 1, item: "crusty loaf", plural: "crusty loaves" }
    ],
    steps: [
      "Brown the chicken in the oil for 8 minutes, skin-side down first. Lift out.",
      "Slice the onion, pepper, mushrooms and garlic and cook in the same pan for 6 minutes.",
      "Add the wine and bubble for 2 minutes, then the tomatoes and oregano.",
      "Return the chicken, cover and simmer for 30 minutes until cooked through. Stir in the olives.",
      "Serve with crusty bread."
    ]
  },
  {
    id: "chicken-pesto-pasta", name: "Chicken pesto pasta", emoji: "🍝",
    course: "main", main: "chicken", serves: 4, prep: 10, cook: 15,
    ingredients: [
      { qty: 2, item: "chicken breast", plural: "chicken breasts" },
      { qty: 400, unit: "g", item: "penne" },
      { qty: 4, unit: "tbsp", item: "green pesto" },
      { qty: 250, unit: "g", item: "cherry tomatoes" },
      { qty: 100, unit: "g", item: "baby spinach" },
      { qty: 30, unit: "g", item: "parmesan" },
      { qty: 1, unit: "tbsp", item: "olive oil", cupboard: true }
    ],
    steps: [
      "Cook the pasta following the pack instructions. Save a mug of the cooking water, then drain.",
      "Slice the chicken and fry in the oil for 6–8 minutes until cooked through.",
      "Add the halved tomatoes for 2 minutes, then the spinach until it wilts.",
      "Stir in the pasta, pesto and a splash of the cooking water.",
      "Serve with grated parmesan."
    ]
  },
  {
    id: "jerk-chicken-rice-peas", name: "Jerk chicken with rice and peas", emoji: "🍗",
    course: "main", main: "chicken", serves: 4, prep: 15, cook: 40, oven: 200,
    ingredients: [
      { qty: 8, item: "chicken thigh (bone-in)", whole: true, plural: "chicken thighs (bone-in)" },
      { qty: 2, unit: "tsp", item: "ground allspice", cupboard: true },
      { qty: 1, unit: "tsp", item: "dried thyme", cupboard: true },
      { qty: 1, unit: "tsp", item: "chilli flakes", cupboard: true },
      { qty: 2, unit: "tbsp", item: "light brown sugar", cupboard: true },
      { qty: 2, unit: "tbsp", item: "soy sauce", cupboard: true },
      { qty: 2, item: "lime", plural: "limes" },
      { qty: 3, item: "garlic clove", whole: true, plural: "garlic cloves" },
      { qty: 300, unit: "g", item: "long-grain rice" },
      { qty: 400, unit: "ml", item: "coconut milk" },
      { qty: 1, unit: "tin", item: "kidney beans (400 g)" },
      { qty: 4, item: "spring onion", plural: "spring onions" },
      { qty: 1, unit: "tbsp", item: "vegetable oil", cupboard: true }
    ],
    steps: [
      "Heat the oven to {oven}. Mix the allspice, thyme, chilli, sugar, soy sauce, crushed garlic, oil and the juice of one lime. Coat the chicken.",
      "Roast the chicken for 35–40 minutes until charred and cooked through.",
      "Meanwhile, put the rice, coconut milk, drained beans and enough water to cover by 1 cm in a pan. Bring to the boil.",
      "Cover and cook on a low heat for 15 minutes until the rice is tender. Stir in the sliced spring onions.",
      "Serve the chicken on the rice and peas with lime wedges."
    ]
  },
  {
    id: "chicken-noodle-soup", name: "Chicken noodle soup", emoji: "🍲",
    course: "main", main: "chicken", serves: 4, prep: 10, cook: 25,
    ingredients: [
      { qty: 2, item: "chicken breast", plural: "chicken breasts" },
      { qty: 1.5, unit: "l", item: "chicken stock" },
      { qty: 1, item: "carrot", plural: "carrots" },
      { qty: 1, item: "celery stick", plural: "celery sticks" },
      { qty: 1, item: "onion", plural: "onions" },
      { qty: 2, item: "garlic clove", whole: true, plural: "garlic cloves" },
      { qty: 150, unit: "g", item: "medium egg noodles" },
      { qty: 100, unit: "g", item: "frozen peas" },
      { qty: 1, unit: "bunch", item: "parsley" },
      { qty: 1, unit: "tbsp", item: "olive oil", cupboard: true }
    ],
    steps: [
      "Chop the onion, carrot, celery and garlic. Cook in the oil for 8 minutes.",
      "Add the stock and whole chicken breasts. Simmer for 15 minutes until the chicken is cooked.",
      "Lift out the chicken and shred with two forks.",
      "Add the noodles and peas to the pan and cook for 4 minutes.",
      "Return the chicken, stir in chopped parsley and season."
    ]
  },
  {
    id: "honey-mustard-chicken", name: "Honey mustard chicken", emoji: "🍯",
    course: "main", main: "chicken", serves: 4, prep: 10, cook: 30, oven: 200,
    ingredients: [
      { qty: 8, item: "chicken thigh (bone-in)", whole: true, plural: "chicken thighs (bone-in)" },
      { qty: 3, unit: "tbsp", item: "honey", cupboard: true },
      { qty: 2, unit: "tbsp", item: "wholegrain mustard", cupboard: true },
      { qty: 1, unit: "tbsp", item: "Dijon mustard", cupboard: true },
      { qty: 2, item: "garlic clove", whole: true, plural: "garlic cloves" },
      { qty: 800, unit: "g", item: "new potatoes" },
      { qty: 200, unit: "g", item: "green beans" },
      { qty: 1, unit: "tbsp", item: "olive oil", cupboard: true }
    ],
    steps: [
      "Heat the oven to {oven}. Mix the honey, both mustards and crushed garlic.",
      "Toss the halved potatoes in the oil in a roasting tin. Sit the chicken on top and brush with the honey mustard.",
      "Roast for 30–35 minutes until the chicken is sticky and cooked through.",
      "Steam the green beans for 5 minutes.",
      "Serve the chicken and potatoes with the beans."
    ]
  },
  {
    id: "chicken-katsu-curry", name: "Chicken katsu curry", emoji: "🍛",
    course: "main", main: "chicken", serves: 4, prep: 20, cook: 25, oven: 200,
    ingredients: [
      { qty: 4, item: "chicken breast", plural: "chicken breasts" },
      { qty: 3, unit: "tbsp", item: "plain flour", cupboard: true },
      { qty: 2, item: "large egg", whole: true, plural: "large eggs" },
      { qty: 100, unit: "g", item: "panko breadcrumbs" },
      { qty: 1, unit: "pack", item: "katsu curry sauce mix" },
      { qty: 300, unit: "g", item: "jasmine rice" },
      { qty: 1, item: "carrot", plural: "carrots" },
      { qty: 0.5, item: "cucumber", plural: "cucumbers" },
      { qty: 3, unit: "tbsp", item: "vegetable oil", cupboard: true }
    ],
    steps: [
      "Heat the oven to {oven}. Flatten the chicken slightly. Dip in flour, then beaten egg, then breadcrumbs.",
      "Put on a lined tray, drizzle with the oil and bake for 20–25 minutes until golden and cooked through.",
      "Make up the katsu sauce following the pack instructions.",
      "Cook the rice following the pack instructions. Cut the carrot and cucumber into thin strips.",
      "Slice the chicken, serve on rice with the sauce poured over and the veg on the side."
    ]
  },
  {
    id: "chicken-chorizo-paella", name: "Chicken and chorizo paella", emoji: "🥘",
    course: "main", main: "chicken", serves: 4, prep: 15, cook: 35,
    ingredients: [
      { qty: 500, unit: "g", item: "boneless chicken thighs" },
      { qty: 100, unit: "g", item: "cooking chorizo" },
      { qty: 1, item: "onion", plural: "onions" },
      { qty: 1, item: "red pepper", plural: "red peppers" },
      { qty: 2, item: "garlic clove", whole: true, plural: "garlic cloves" },
      { qty: 300, unit: "g", item: "paella rice" },
      { qty: 2, unit: "tsp", item: "smoked paprika", cupboard: true },
      { qty: 900, unit: "ml", item: "chicken stock" },
      { qty: 150, unit: "g", item: "frozen peas" },
      { qty: 1, item: "lemon", plural: "lemons" },
      { qty: 1, unit: "bunch", item: "parsley" },
      { qty: 1, unit: "tbsp", item: "olive oil", cupboard: true }
    ],
    steps: [
      "Chop the chicken, chorizo, onion, pepper and garlic.",
      "Fry the chorizo in the oil for 2 minutes, then add the chicken and brown for 5 minutes.",
      "Add the onion, pepper and garlic for 5 minutes, then stir in the rice and paprika.",
      "Pour in the stock and simmer, without stirring, for 20 minutes until the rice is tender. Add the peas for the last 5 minutes.",
      "Scatter with parsley and serve with lemon wedges."
    ]
  },
  {
    id: "chicken-shawarma-wraps", name: "Chicken shawarma wraps", emoji: "🥙",
    course: "main", main: "chicken", serves: 4, prep: 15, cook: 20,
    ingredients: [
      { qty: 600, unit: "g", item: "boneless chicken thighs" },
      { qty: 2, unit: "tsp", item: "ground cumin", cupboard: true },
      { qty: 2, unit: "tsp", item: "smoked paprika", cupboard: true },
      { qty: 1, unit: "tsp", item: "ground turmeric", cupboard: true },
      { qty: 1, unit: "tsp", item: "ground cinnamon", cupboard: true },
      { qty: 2, item: "garlic clove", whole: true, plural: "garlic cloves" },
      { qty: 1, item: "lemon", plural: "lemons" },
      { qty: 2, unit: "tbsp", item: "olive oil", cupboard: true },
      { qty: 8, item: "flour tortilla", whole: true, plural: "flour tortillas" },
      { qty: 200, unit: "g", item: "tzatziki" },
      { qty: 1, item: "little gem lettuce", plural: "little gem lettuces" },
      { qty: 2, item: "ripe tomato", plural: "ripe tomatoes" },
      { qty: 0.5, item: "red onion", plural: "red onions" }
    ],
    steps: [
      "Mix the spices, crushed garlic, lemon juice and oil. Coat the chicken.",
      "Griddle or fry for 8–10 minutes each side until charred and cooked through. Slice.",
      "Shred the lettuce and slice the tomatoes and red onion.",
      "Warm the tortillas.",
      "Fill with chicken, salad and tzatziki, then roll up."
    ]
  },
  {
    id: "creamy-chicken-mushroom-tagliatelle", name: "Creamy chicken and mushroom tagliatelle", emoji: "🍝",
    course: "main", main: "chicken", serves: 4, prep: 10, cook: 20,
    ingredients: [
      { qty: 2, item: "chicken breast", plural: "chicken breasts" },
      { qty: 250, unit: "g", item: "chestnut mushrooms" },
      { qty: 2, item: "garlic clove", whole: true, plural: "garlic cloves" },
      { qty: 400, unit: "g", item: "tagliatelle" },
      { qty: 200, unit: "ml", item: "crème fraîche" },
      { qty: 100, unit: "ml", item: "chicken stock" },
      { qty: 30, unit: "g", item: "parmesan" },
      { qty: 1, unit: "bunch", item: "parsley" },
      { qty: 1, unit: "tbsp", item: "olive oil", cupboard: true }
    ],
    steps: [
      "Cook the pasta following the pack instructions.",
      "Slice the chicken and fry in the oil for 6 minutes. Add the sliced mushrooms and garlic for 5 minutes.",
      "Stir in the crème fraîche and stock and simmer for 3 minutes until the chicken is cooked through.",
      "Toss with the drained pasta and most of the parmesan.",
      "Serve with chopped parsley and the rest of the parmesan."
    ]
  },
  // ---- More mains: beef ----
  {
    id: "beef-ale-stew", name: "Beef and ale stew", emoji: "🍲",
    course: "main", main: "beef", serves: 4, prep: 20, cook: 150, oven: 160,
    ingredients: [
      { qty: 800, unit: "g", item: "braising steak" },
      { qty: 2, unit: "tbsp", item: "plain flour", cupboard: true },
      { qty: 2, item: "onion", plural: "onions" },
      { qty: 3, item: "carrot", plural: "carrots" },
      { qty: 2, item: "celery stick", plural: "celery sticks" },
      { qty: 500, unit: "ml", item: "ale" },
      { qty: 300, unit: "ml", item: "beef stock" },
      { qty: 2, unit: "tbsp", item: "tomato purée", cupboard: true },
      { qty: 2, item: "bay leaf", plural: "bay leaves", cupboard: true },
      { qty: 2, unit: "tbsp", item: "vegetable oil", cupboard: true },
      { qty: 1, unit: "kg", item: "potatoes" },
      { qty: 50, unit: "g", item: "butter" }
    ],
    steps: [
      "Heat the oven to {oven}. Toss the beef in the flour and brown in batches in the oil. Lift out.",
      "Chop the onions, carrots and celery and cook in the same pan for 8 minutes.",
      "Add the ale, stock, tomato purée, bay leaves and beef. Bring to a simmer, cover and cook in the oven for 2–2½ hours until tender.",
      "Near the end, boil the peeled potatoes for 15–20 minutes and mash with the butter.",
      "Serve the stew on the mash."
    ]
  },
  {
    id: "beef-burgers", name: "Homemade beef burgers", emoji: "🍔",
    course: "main", main: "beef", serves: 4, prep: 15, cook: 15,
    ingredients: [
      { qty: 500, unit: "g", item: "beef mince" },
      { qty: 0.5, item: "red onion", plural: "red onions" },
      { qty: 1, unit: "tsp", item: "Worcestershire sauce", cupboard: true },
      { qty: 4, item: "brioche bun", whole: true, plural: "brioche buns" },
      { qty: 80, unit: "g", item: "cheddar" },
      { qty: 1, item: "little gem lettuce", plural: "little gem lettuces" },
      { qty: 2, item: "ripe tomato", plural: "ripe tomatoes" },
      { qty: 2, unit: "tbsp", item: "tomato ketchup", cupboard: true },
      { qty: 500, unit: "g", item: "frozen oven chips" },
      { item: "salt and pepper", cupboard: true }
    ],
    steps: [
      "Cook the chips following the pack instructions.",
      "Mix the mince with the finely chopped onion, Worcestershire sauce, salt and pepper. Shape into 4 burgers.",
      "Griddle or fry for 4–5 minutes each side until cooked through. Top with sliced cheese for the last minute.",
      "Toast the buns and slice the tomatoes and lettuce.",
      "Build the burgers with ketchup and salad. Serve with the chips."
    ]
  },
  {
    id: "lasagne", name: "Beef lasagne", emoji: "🍝",
    course: "main", main: "beef", serves: 4, prep: 25, cook: 75, oven: 190,
    ingredients: [
      { qty: 500, unit: "g", item: "beef mince" },
      { qty: 1, item: "onion", plural: "onions" },
      { qty: 1, item: "carrot", plural: "carrots" },
      { qty: 2, item: "garlic clove", whole: true, plural: "garlic cloves" },
      { qty: 2, unit: "tin", item: "chopped tomatoes (400 g)" },
      { qty: 2, unit: "tbsp", item: "tomato purée", cupboard: true },
      { qty: 1, unit: "tsp", item: "dried oregano", cupboard: true },
      { qty: 50, unit: "g", item: "butter" },
      { qty: 50, unit: "g", item: "plain flour", cupboard: true },
      { qty: 600, unit: "ml", item: "milk" },
      { qty: 250, unit: "g", item: "lasagne sheets" },
      { qty: 100, unit: "g", item: "cheddar" },
      { qty: 1, unit: "tbsp", item: "olive oil", cupboard: true },
      { qty: 100, unit: "g", item: "mixed salad leaves" }
    ],
    steps: [
      "Cook the chopped onion, carrot and garlic in the oil for 8 minutes. Add the mince and brown.",
      "Stir in the tomatoes, tomato purée and oregano and simmer for 25 minutes.",
      "For the white sauce, melt the butter, stir in the flour, then whisk in the milk a little at a time until thick. Heat the oven to {oven}.",
      "Layer meat sauce, lasagne sheets and white sauce in a dish, three times, ending with white sauce. Top with grated cheese.",
      "Bake for 40 minutes until golden. Rest for 10 minutes and serve with salad."
    ]
  },
  {
    id: "beef-stroganoff", name: "Beef stroganoff", emoji: "🍲",
    course: "main", main: "beef", serves: 4, prep: 10, cook: 20,
    ingredients: [
      { qty: 2, item: "sirloin steak", whole: true, plural: "sirloin steaks" },
      { qty: 250, unit: "g", item: "chestnut mushrooms" },
      { qty: 1, item: "onion", plural: "onions" },
      { qty: 2, item: "garlic clove", whole: true, plural: "garlic cloves" },
      { qty: 1, unit: "tsp", item: "sweet paprika", cupboard: true },
      { qty: 200, unit: "ml", item: "soured cream" },
      { qty: 150, unit: "ml", item: "beef stock" },
      { qty: 1, unit: "tsp", item: "Dijon mustard", cupboard: true },
      { qty: 300, unit: "g", item: "long-grain rice" },
      { qty: 1, unit: "bunch", item: "parsley" },
      { qty: 1, unit: "tbsp", item: "vegetable oil", cupboard: true },
      { qty: 15, unit: "g", item: "butter" }
    ],
    steps: [
      "Cook the rice following the pack instructions.",
      "Slice the steak into thin strips. Fry quickly in the oil on a high heat for 2 minutes. Lift out.",
      "Melt the butter and cook the sliced onion, mushrooms and garlic for 8 minutes. Stir in the paprika.",
      "Add the stock, mustard and soured cream and simmer for 3 minutes. Return the beef to warm through.",
      "Serve on the rice with chopped parsley."
    ]
  },
  {
    id: "beef-tacos", name: "Beef tacos", emoji: "🌮",
    course: "main", main: "beef", serves: 4, prep: 15, cook: 15,
    ingredients: [
      { qty: 500, unit: "g", item: "beef mince" },
      { qty: 1, item: "onion", plural: "onions" },
      { qty: 2, unit: "tsp", item: "ground cumin", cupboard: true },
      { qty: 2, unit: "tsp", item: "smoked paprika", cupboard: true },
      { qty: 1, unit: "tsp", item: "chilli powder", cupboard: true },
      { qty: 2, unit: "tbsp", item: "tomato purée", cupboard: true },
      { qty: 12, item: "corn tortilla", whole: true, plural: "corn tortillas" },
      { qty: 1, item: "little gem lettuce", plural: "little gem lettuces" },
      { qty: 2, item: "ripe tomato", plural: "ripe tomatoes" },
      { qty: 100, unit: "g", item: "cheddar" },
      { qty: 150, unit: "ml", item: "soured cream" },
      { qty: 1, item: "lime", plural: "limes" },
      { qty: 1, unit: "tbsp", item: "olive oil", cupboard: true }
    ],
    steps: [
      "Cook the chopped onion in the oil for 5 minutes. Add the mince and brown.",
      "Stir in the spices and tomato purée with a splash of water and simmer for 5 minutes.",
      "Shred the lettuce, chop the tomatoes and grate the cheese.",
      "Warm the tortillas in a dry pan.",
      "Fill with beef, salad, cheese and soured cream. Squeeze over lime."
    ]
  },
  {
    id: "beef-broccoli-stir-fry", name: "Beef and broccoli stir-fry", emoji: "🥢",
    course: "main", main: "beef", serves: 4, prep: 15, cook: 10,
    ingredients: [
      { qty: 2, item: "sirloin steak", whole: true, plural: "sirloin steaks" },
      { qty: 300, unit: "g", item: "broccoli" },
      { qty: 2, item: "garlic clove", whole: true, plural: "garlic cloves" },
      { qty: 1, item: "thumb-sized piece of ginger", plural: "thumb-sized pieces of ginger" },
      { qty: 3, unit: "tbsp", item: "soy sauce", cupboard: true },
      { qty: 2, unit: "tbsp", item: "hoisin sauce" },
      { qty: 1, unit: "tsp", item: "cornflour", cupboard: true },
      { qty: 1, unit: "tbsp", item: "vegetable oil", cupboard: true },
      { qty: 300, unit: "g", item: "jasmine rice" },
      { qty: 2, item: "spring onion", plural: "spring onions" }
    ],
    steps: [
      "Cook the rice following the pack instructions.",
      "Slice the steak thinly. Cut the broccoli into small florets. Grate the garlic and ginger.",
      "Mix the soy sauce, hoisin, cornflour and a splash of water.",
      "Stir-fry the beef in the oil on a high heat for 2 minutes, then add the broccoli, garlic and ginger for 3 minutes.",
      "Add the sauce and bubble for 1 minute. Serve on the rice with sliced spring onions."
    ]
  },
  {
    id: "meatballs-tomato-sauce", name: "Meatballs in tomato sauce", emoji: "🍝",
    course: "main", main: "beef", serves: 4, prep: 20, cook: 25,
    ingredients: [
      { qty: 500, unit: "g", item: "beef mince" },
      { qty: 40, unit: "g", item: "panko breadcrumbs" },
      { qty: 1, item: "large egg", whole: true, plural: "large eggs" },
      { qty: 1, unit: "tsp", item: "dried oregano", cupboard: true },
      { qty: 1, item: "onion", plural: "onions" },
      { qty: 2, item: "garlic clove", whole: true, plural: "garlic cloves" },
      { qty: 500, unit: "g", item: "passata" },
      { qty: 400, unit: "g", item: "spaghetti" },
      { qty: 30, unit: "g", item: "parmesan" },
      { qty: 1, unit: "bunch", item: "basil" },
      { qty: 1, unit: "tbsp", item: "olive oil", cupboard: true }
    ],
    steps: [
      "Mix the mince, breadcrumbs, egg and oregano. Roll into about 20 balls.",
      "Brown the meatballs in the oil for 6 minutes. Lift out.",
      "Cook the chopped onion and garlic for 5 minutes. Add the passata and simmer for 5 minutes.",
      "Return the meatballs and simmer for 12 minutes until cooked through. Cook the spaghetti following the pack instructions.",
      "Serve the meatballs on the spaghetti with parmesan and torn basil."
    ]
  },
  {
    id: "steak-chips-peppercorn", name: "Steak and chips with peppercorn sauce", emoji: "🥩",
    course: "main", main: "beef", serves: 4, prep: 10, cook: 25,
    ingredients: [
      { qty: 4, item: "sirloin steak", whole: true, plural: "sirloin steaks" },
      { qty: 800, unit: "g", item: "frozen oven chips" },
      { qty: 1, unit: "tbsp", item: "black peppercorns", cupboard: true },
      { qty: 1, item: "shallot", plural: "shallots" },
      { qty: 150, unit: "ml", item: "beef stock" },
      { qty: 150, unit: "ml", item: "double cream" },
      { qty: 15, unit: "g", item: "butter" },
      { qty: 100, unit: "g", item: "mixed salad leaves" },
      { qty: 1, unit: "tbsp", item: "vegetable oil", cupboard: true },
      { item: "salt and pepper", cupboard: true }
    ],
    steps: [
      "Cook the chips following the pack instructions.",
      "Take the steaks out of the fridge 20 minutes before cooking. Rub with oil and season.",
      "Fry in a very hot pan for 2–3 minutes each side for medium-rare. Rest on a plate.",
      "Lower the heat, melt the butter and cook the chopped shallot and crushed peppercorns for 2 minutes. Add the stock and bubble for 2 minutes, then the cream for 2 more.",
      "Serve the steaks with the chips, salad and sauce."
    ]
  },
  {
    id: "beef-massaman-curry", name: "Beef massaman curry", emoji: "🍛",
    course: "main", main: "beef", serves: 4, prep: 15, cook: 120,
    ingredients: [
      { qty: 700, unit: "g", item: "braising steak" },
      { qty: 3, unit: "tbsp", item: "massaman curry paste" },
      { qty: 400, unit: "ml", item: "coconut milk" },
      { qty: 200, unit: "ml", item: "beef stock" },
      { qty: 500, unit: "g", item: "potatoes" },
      { qty: 1, item: "onion", plural: "onions" },
      { qty: 50, unit: "g", item: "peanuts" },
      { qty: 1, unit: "tbsp", item: "fish sauce", cupboard: true },
      { qty: 1, unit: "tbsp", item: "light brown sugar", cupboard: true },
      { qty: 1, item: "lime", plural: "limes" },
      { qty: 300, unit: "g", item: "jasmine rice" },
      { qty: 1, unit: "tbsp", item: "vegetable oil", cupboard: true }
    ],
    steps: [
      "Cut the beef into chunks and brown in the oil. Lift out.",
      "Cook the onion wedges for 3 minutes, then fry the curry paste for 1 minute.",
      "Add the coconut milk, stock and beef. Cover and simmer for 1½ hours.",
      "Add the potato chunks, fish sauce and sugar and simmer uncovered for 30 minutes until tender. Squeeze in the lime.",
      "Serve on rice cooked following the pack instructions, scattered with peanuts."
    ]
  },
  {
    id: "beef-bean-burritos", name: "Beef and bean burritos", emoji: "🌯",
    course: "main", main: "beef", serves: 4, prep: 15, cook: 20,
    ingredients: [
      { qty: 400, unit: "g", item: "beef mince" },
      { qty: 1, item: "onion", plural: "onions" },
      { qty: 1, item: "red pepper", plural: "red peppers" },
      { qty: 1, unit: "tin", item: "black beans (400 g)" },
      { qty: 2, unit: "tsp", item: "ground cumin", cupboard: true },
      { qty: 2, unit: "tsp", item: "smoked paprika", cupboard: true },
      { qty: 200, unit: "g", item: "long-grain rice" },
      { qty: 8, item: "flour tortilla", whole: true, plural: "flour tortillas" },
      { qty: 100, unit: "g", item: "cheddar" },
      { qty: 150, unit: "g", item: "salsa" },
      { qty: 1, item: "avocado", plural: "avocados" },
      { qty: 1, unit: "tbsp", item: "olive oil", cupboard: true }
    ],
    steps: [
      "Cook the rice following the pack instructions.",
      "Cook the chopped onion and pepper in the oil for 5 minutes. Add the mince and brown.",
      "Stir in the spices, drained beans and a splash of water and simmer for 5 minutes.",
      "Warm the tortillas. Slice the avocado and grate the cheese.",
      "Fill each tortilla with rice, beef, cheese, salsa and avocado, fold in the sides and roll up."
    ]
  },
  {
    id: "korean-beef-bowls", name: "Korean beef bowls", emoji: "🍚",
    course: "main", main: "beef", serves: 4, prep: 10, cook: 15,
    ingredients: [
      { qty: 500, unit: "g", item: "beef mince" },
      { qty: 2, unit: "tbsp", item: "gochujang paste" },
      { qty: 2, unit: "tbsp", item: "soy sauce", cupboard: true },
      { qty: 1, unit: "tbsp", item: "honey", cupboard: true },
      { qty: 2, item: "garlic clove", whole: true, plural: "garlic cloves" },
      { qty: 1, item: "thumb-sized piece of ginger", plural: "thumb-sized pieces of ginger" },
      { qty: 300, unit: "g", item: "jasmine rice" },
      { qty: 1, item: "carrot", plural: "carrots" },
      { qty: 0.5, item: "cucumber", plural: "cucumbers" },
      { qty: 4, item: "spring onion", plural: "spring onions" },
      { qty: 1, unit: "tbsp", item: "sesame oil", cupboard: true }
    ],
    steps: [
      "Cook the rice following the pack instructions.",
      "Fry the mince in the sesame oil until browned. Add the grated garlic and ginger for 1 minute.",
      "Stir in the gochujang, soy sauce and honey and cook for 3 minutes until sticky.",
      "Cut the carrot and cucumber into thin strips and slice the spring onions.",
      "Fill bowls with rice, beef and veg."
    ]
  },
  {
    id: "beef-goulash", name: "Beef goulash", emoji: "🍲",
    course: "main", main: "beef", serves: 4, prep: 15, cook: 135,
    ingredients: [
      { qty: 800, unit: "g", item: "braising steak" },
      { qty: 2, item: "onion", plural: "onions" },
      { qty: 2, item: "red pepper", plural: "red peppers" },
      { qty: 3, item: "garlic clove", whole: true, plural: "garlic cloves" },
      { qty: 2, unit: "tbsp", item: "sweet paprika", cupboard: true },
      { qty: 1, unit: "tsp", item: "smoked paprika", cupboard: true },
      { qty: 1, unit: "tin", item: "chopped tomatoes (400 g)" },
      { qty: 400, unit: "ml", item: "beef stock" },
      { qty: 2, unit: "tbsp", item: "tomato purée", cupboard: true },
      { qty: 150, unit: "ml", item: "soured cream" },
      { qty: 2, unit: "tbsp", item: "vegetable oil", cupboard: true },
      { qty: 1, item: "crusty loaf", plural: "crusty loaves" }
    ],
    steps: [
      "Brown the beef chunks in the oil in batches. Lift out.",
      "Cook the sliced onions, peppers and garlic for 8 minutes. Stir in both paprikas and the tomato purée.",
      "Add the tomatoes, stock and beef. Cover and simmer gently for 2 hours until tender.",
      "Season to taste.",
      "Serve with a dollop of soured cream and crusty bread."
    ]
  },
  {
    id: "beef-keema-peas", name: "Beef keema with peas", emoji: "🍛",
    course: "main", main: "beef", serves: 4, prep: 10, cook: 25,
    ingredients: [
      { qty: 500, unit: "g", item: "beef mince" },
      { qty: 1, item: "onion", plural: "onions" },
      { qty: 2, item: "garlic clove", whole: true, plural: "garlic cloves" },
      { qty: 1, item: "thumb-sized piece of ginger", plural: "thumb-sized pieces of ginger" },
      { qty: 2, unit: "tbsp", item: "medium curry paste" },
      { qty: 1, unit: "tin", item: "chopped tomatoes (400 g)" },
      { qty: 200, unit: "g", item: "frozen peas" },
      { qty: 1, unit: "tsp", item: "garam masala", cupboard: true },
      { qty: 300, unit: "g", item: "basmati rice" },
      { qty: 1, unit: "bunch", item: "coriander" },
      { qty: 1, unit: "tbsp", item: "vegetable oil", cupboard: true }
    ],
    steps: [
      "Cook the chopped onion, garlic and ginger in the oil for 5 minutes.",
      "Add the mince and brown, then stir in the curry paste for 1 minute.",
      "Add the tomatoes and simmer for 15 minutes.",
      "Stir in the peas and garam masala and cook for 3 minutes. Cook the rice following the pack instructions.",
      "Serve with the rice and chopped coriander."
    ]
  },
  {
    id: "roast-beef-yorkshires", name: "Roast beef with Yorkshire puddings", emoji: "🥩",
    course: "main", main: "beef", serves: 4, prep: 25, cook: 90, oven: 190,
    ingredients: [
      { qty: 1.2, unit: "kg", item: "beef roasting joint" },
      { qty: 1, unit: "kg", item: "potatoes" },
      { qty: 4, item: "carrot", plural: "carrots" },
      { qty: 200, unit: "g", item: "frozen peas" },
      { qty: 140, unit: "g", item: "plain flour", cupboard: true },
      { qty: 4, item: "large egg", whole: true, plural: "large eggs" },
      { qty: 200, unit: "ml", item: "milk" },
      { qty: 4, unit: "tbsp", item: "vegetable oil", cupboard: true },
      { qty: 1, item: "beef stock cube", whole: true, plural: "beef stock cubes", cupboard: true },
      { qty: 1, unit: "tbsp", item: "cornflour", cupboard: true },
      { item: "salt and pepper", cupboard: true }
    ],
    steps: [
      "Heat the oven to {oven}. Season the beef and roast for about 1 hour for medium (20 minutes per 500 g plus 20 minutes). Rest under foil.",
      "Peel and chunk the potatoes, boil for 8 minutes, drain and roast in half the oil for 50 minutes, turning once.",
      "Whisk the flour, eggs and milk into a batter. When the beef comes out, turn the oven up to 220°C, heat the rest of the oil in a muffin tin, pour in the batter and bake for 20 minutes without opening the door.",
      "Boil the sliced carrots and peas. Make gravy with the stock cube, the beef juices, cornflour and 500 ml of hot water.",
      "Carve the beef and serve with everything."
    ]
  },
  {
    id: "beef-ragu-pappardelle", name: "Slow-cooked beef ragù with pappardelle", emoji: "🍝",
    course: "main", main: "beef", serves: 4, prep: 15, cook: 180, oven: 150,
    ingredients: [
      { qty: 700, unit: "g", item: "braising steak" },
      { qty: 1, item: "onion", plural: "onions" },
      { qty: 1, item: "carrot", plural: "carrots" },
      { qty: 1, item: "celery stick", plural: "celery sticks" },
      { qty: 3, item: "garlic clove", whole: true, plural: "garlic cloves" },
      { qty: 200, unit: "ml", item: "red wine" },
      { qty: 2, unit: "tin", item: "chopped tomatoes (400 g)" },
      { qty: 2, unit: "tbsp", item: "tomato purée", cupboard: true },
      { qty: 2, item: "bay leaf", plural: "bay leaves", cupboard: true },
      { qty: 400, unit: "g", item: "pappardelle" },
      { qty: 40, unit: "g", item: "parmesan" },
      { qty: 2, unit: "tbsp", item: "olive oil", cupboard: true }
    ],
    steps: [
      "Heat the oven to {oven}. Brown the beef in the oil in a casserole dish. Lift out.",
      "Cook the finely chopped onion, carrot, celery and garlic for 10 minutes.",
      "Add the wine and bubble for 2 minutes, then the tomatoes, tomato purée, bay leaves and beef.",
      "Cover and cook in the oven for 3 hours, then shred the beef with two forks.",
      "Cook the pappardelle following the pack instructions, toss with the ragù and serve with parmesan."
    ]
  },
  // ---- More mains: pork ----
  {
    id: "toad-in-the-hole", name: "Toad in the hole", emoji: "🌭",
    course: "main", main: "pork", serves: 4, prep: 15, cook: 40, oven: 220,
    ingredients: [
      { qty: 8, item: "pork sausage", whole: true, plural: "pork sausages" },
      { qty: 140, unit: "g", item: "plain flour", cupboard: true },
      { qty: 4, item: "large egg", whole: true, plural: "large eggs" },
      { qty: 200, unit: "ml", item: "milk" },
      { qty: 3, unit: "tbsp", item: "vegetable oil", cupboard: true },
      { qty: 2, item: "onion", plural: "onions" },
      { qty: 1, item: "beef stock cube", whole: true, plural: "beef stock cubes", cupboard: true },
      { qty: 1, unit: "tbsp", item: "cornflour", cupboard: true },
      { qty: 200, unit: "g", item: "frozen peas" }
    ],
    steps: [
      "Heat the oven to {oven}. Whisk the flour, eggs and milk into a smooth batter and leave to rest.",
      "Put the sausages and oil in a roasting tin and cook for 15 minutes.",
      "Quickly pour the batter around the sausages and bake for 25 minutes without opening the door, until risen and golden.",
      "Meanwhile, slowly cook the sliced onions in a little oil for 15 minutes. Add the stock cube, 400 ml of hot water and the cornflour mixed with a little water, and simmer until thick.",
      "Serve with the onion gravy and peas."
    ]
  },
  {
    id: "sweet-sour-pork", name: "Sweet and sour pork", emoji: "🍍",
    course: "main", main: "pork", serves: 4, prep: 15, cook: 15,
    ingredients: [
      { qty: 500, unit: "g", item: "pork fillet" },
      { qty: 2, unit: "tbsp", item: "cornflour", cupboard: true },
      { qty: 1, item: "red pepper", plural: "red peppers" },
      { qty: 1, item: "green pepper", plural: "green peppers" },
      { qty: 1, item: "onion", plural: "onions" },
      { qty: 1, unit: "tin", item: "pineapple chunks (432 g tin)" },
      { qty: 3, unit: "tbsp", item: "tomato ketchup", cupboard: true },
      { qty: 2, unit: "tbsp", item: "rice vinegar", cupboard: true },
      { qty: 2, unit: "tbsp", item: "soy sauce", cupboard: true },
      { qty: 2, unit: "tbsp", item: "light brown sugar", cupboard: true },
      { qty: 2, unit: "tbsp", item: "vegetable oil", cupboard: true },
      { qty: 300, unit: "g", item: "long-grain rice" }
    ],
    steps: [
      "Cook the rice following the pack instructions.",
      "Cut the pork into chunks and toss in most of the cornflour. Chop the peppers and onion.",
      "Mix the ketchup, vinegar, soy sauce, sugar, the juice from the pineapple and the rest of the cornflour.",
      "Fry the pork in the oil for 6 minutes until golden and cooked through. Add the veg for 3 minutes.",
      "Pour in the sauce and pineapple and bubble for 2 minutes until glossy. Serve on the rice."
    ]
  },
  {
    id: "pork-chops-apple-mash", name: "Pork chops with apple and mash", emoji: "🍏",
    course: "main", main: "pork", serves: 4, prep: 15, cook: 25,
    ingredients: [
      { qty: 4, item: "pork chop", whole: true, plural: "pork chops" },
      { qty: 2, item: "eating apple", plural: "eating apples" },
      { qty: 1, item: "onion", plural: "onions" },
      { qty: 150, unit: "ml", item: "chicken stock" },
      { qty: 2, unit: "tbsp", item: "crème fraîche" },
      { qty: 1, unit: "tsp", item: "wholegrain mustard", cupboard: true },
      { qty: 1, unit: "kg", item: "potatoes" },
      { qty: 50, unit: "g", item: "butter" },
      { qty: 300, unit: "g", item: "green beans" },
      { qty: 1, unit: "tbsp", item: "vegetable oil", cupboard: true }
    ],
    steps: [
      "Boil the peeled potatoes for 15–20 minutes, then mash with most of the butter.",
      "Season the chops and fry in the oil for 4–5 minutes each side until cooked through. Rest on a plate.",
      "Add the rest of the butter, the sliced onion and apple wedges to the pan and cook for 6 minutes until golden.",
      "Add the stock, mustard and crème fraîche and bubble for 2 minutes.",
      "Serve the chops with the mash, apples and sauce, and steamed green beans."
    ]
  },
  {
    id: "sausage-mash-onion-gravy", name: "Sausage and mash with onion gravy", emoji: "🌭",
    course: "main", main: "pork", serves: 4, prep: 10, cook: 30,
    ingredients: [
      { qty: 8, item: "pork sausage", whole: true, plural: "pork sausages" },
      { qty: 1, unit: "kg", item: "potatoes" },
      { qty: 50, unit: "g", item: "butter" },
      { qty: 50, unit: "ml", item: "milk" },
      { qty: 2, item: "onion", plural: "onions" },
      { qty: 1, item: "beef stock cube", whole: true, plural: "beef stock cubes", cupboard: true },
      { qty: 1, unit: "tbsp", item: "cornflour", cupboard: true },
      { qty: 1, unit: "tsp", item: "Worcestershire sauce", cupboard: true },
      { qty: 300, unit: "g", item: "frozen peas" },
      { qty: 1, unit: "tbsp", item: "vegetable oil", cupboard: true }
    ],
    steps: [
      "Grill or fry the sausages for 15–20 minutes, turning, until cooked through.",
      "Boil the peeled potatoes for 15–20 minutes, then mash with the butter and milk.",
      "Slowly cook the sliced onions in the oil for 15 minutes until soft and golden.",
      "Add the stock cube, 400 ml of hot water, Worcestershire sauce and the cornflour mixed with a little water. Simmer until thick.",
      "Serve the sausages on the mash with gravy and peas."
    ]
  },
  {
    id: "pulled-pork-baps", name: "Pulled pork baps", emoji: "🍔",
    course: "main", main: "pork", serves: 6, prep: 15, cook: 240, oven: 150,
    ingredients: [
      { qty: 1.2, unit: "kg", item: "pork shoulder" },
      { qty: 2, unit: "tsp", item: "smoked paprika", cupboard: true },
      { qty: 1, unit: "tsp", item: "ground cumin", cupboard: true },
      { qty: 2, unit: "tbsp", item: "light brown sugar", cupboard: true },
      { qty: 150, unit: "ml", item: "BBQ sauce" },
      { qty: 2, unit: "tbsp", item: "white wine vinegar", cupboard: true },
      { qty: 6, item: "brioche bun", whole: true, plural: "brioche buns" },
      { qty: 0.25, item: "savoy cabbage", plural: "savoy cabbages" },
      { qty: 2, item: "carrot", plural: "carrots" },
      { qty: 3, unit: "tbsp", item: "mayonnaise", cupboard: true }
    ],
    steps: [
      "Heat the oven to {oven}. Rub the pork with the paprika, cumin and sugar.",
      "Put in a roasting tin with 200 ml of water, cover tightly with foil and roast for 4 hours until very tender.",
      "Shred the pork with two forks and stir in the BBQ sauce and half the vinegar.",
      "For the coleslaw, finely shred the cabbage, grate the carrots and mix with the mayonnaise and the rest of the vinegar.",
      "Fill the buns with pork and coleslaw."
    ]
  },
  {
    id: "spaghetti-carbonara", name: "Spaghetti carbonara", emoji: "🍝",
    course: "main", main: "pork", serves: 4, prep: 10, cook: 15,
    ingredients: [
      { qty: 400, unit: "g", item: "spaghetti" },
      { qty: 200, unit: "g", item: "smoked bacon lardons" },
      { qty: 3, item: "large egg", whole: true, plural: "large eggs" },
      { qty: 60, unit: "g", item: "parmesan" },
      { qty: 2, item: "garlic clove", whole: true, plural: "garlic cloves" },
      { qty: 1, unit: "tbsp", item: "olive oil", cupboard: true },
      { item: "salt and pepper", cupboard: true }
    ],
    steps: [
      "Cook the spaghetti following the pack instructions. Save a mug of the cooking water.",
      "Fry the lardons in the oil until crisp. Add the crushed garlic for 1 minute, then take off the heat.",
      "Whisk the eggs with most of the grated parmesan and plenty of black pepper.",
      "Toss the drained pasta into the bacon pan off the heat, then quickly stir in the egg mix and a splash of cooking water until silky (don't let it scramble).",
      "Serve with the rest of the parmesan."
    ]
  },
  {
    id: "chorizo-bean-stew", name: "Chorizo and butter bean stew", emoji: "🥘",
    course: "main", main: "pork", serves: 4, prep: 10, cook: 25,
    ingredients: [
      { qty: 150, unit: "g", item: "cooking chorizo" },
      { qty: 1, item: "onion", plural: "onions" },
      { qty: 1, item: "red pepper", plural: "red peppers" },
      { qty: 2, item: "garlic clove", whole: true, plural: "garlic cloves" },
      { qty: 1, unit: "tsp", item: "smoked paprika", cupboard: true },
      { qty: 2, unit: "tin", item: "chopped tomatoes (400 g)" },
      { qty: 2, unit: "tin", item: "butter beans (400 g)" },
      { qty: 100, unit: "g", item: "baby spinach" },
      { qty: 1, item: "crusty loaf", plural: "crusty loaves" },
      { qty: 1, unit: "tbsp", item: "olive oil", cupboard: true }
    ],
    steps: [
      "Slice the chorizo and fry in the oil for 3 minutes until it releases its oil.",
      "Add the chopped onion, pepper and garlic and cook for 6 minutes. Stir in the paprika.",
      "Add the tomatoes and drained beans and simmer for 15 minutes.",
      "Stir in the spinach until it wilts.",
      "Serve with crusty bread."
    ]
  },
  {
    id: "pork-souvlaki", name: "Pork souvlaki with pitta", emoji: "🥙",
    course: "main", main: "pork", serves: 4, prep: 20, cook: 15,
    ingredients: [
      { qty: 600, unit: "g", item: "pork fillet" },
      { qty: 1, item: "lemon", plural: "lemons" },
      { qty: 2, item: "garlic clove", whole: true, plural: "garlic cloves" },
      { qty: 2, unit: "tsp", item: "dried oregano", cupboard: true },
      { qty: 2, unit: "tbsp", item: "olive oil", cupboard: true },
      { qty: 4, item: "pitta bread", whole: true, plural: "pitta breads" },
      { qty: 200, unit: "g", item: "tzatziki" },
      { qty: 2, item: "ripe tomato", plural: "ripe tomatoes" },
      { qty: 0.5, item: "cucumber", plural: "cucumbers" },
      { qty: 0.5, item: "red onion", plural: "red onions" }
    ],
    steps: [
      "Cut the pork into chunks. Mix with the lemon juice, crushed garlic, oregano and oil. Leave for 15 minutes.",
      "Thread onto skewers and grill or griddle for 10–12 minutes, turning, until cooked through.",
      "Chop the tomatoes and cucumber and slice the red onion.",
      "Warm the pittas.",
      "Fill the pittas with pork, salad and tzatziki."
    ]
  },
  {
    id: "gammon-egg-chips", name: "Gammon, egg and chips", emoji: "🍳",
    course: "main", main: "pork", serves: 4, prep: 5, cook: 25,
    ingredients: [
      { qty: 4, item: "gammon steak", whole: true, plural: "gammon steaks" },
      { qty: 4, item: "large egg", whole: true, plural: "large eggs" },
      { qty: 800, unit: "g", item: "frozen oven chips" },
      { qty: 300, unit: "g", item: "frozen peas" },
      { qty: 1, unit: "tin", item: "pineapple chunks (432 g tin)" },
      { qty: 1, unit: "tbsp", item: "vegetable oil", cupboard: true }
    ],
    steps: [
      "Cook the chips following the pack instructions.",
      "Snip the fat on the gammon every few centimetres so it doesn't curl. Grill or fry for 4–5 minutes each side.",
      "Fry the eggs in the oil.",
      "Cook the peas and warm a few pineapple chunks if you like them.",
      "Serve the gammon topped with an egg, with chips and peas."
    ]
  },
  {
    id: "bacon-pea-risotto", name: "Bacon and pea risotto", emoji: "🍚",
    course: "main", main: "pork", serves: 4, prep: 10, cook: 30,
    ingredients: [
      { qty: 200, unit: "g", item: "smoked bacon lardons" },
      { qty: 1, item: "onion", plural: "onions" },
      { qty: 2, item: "garlic clove", whole: true, plural: "garlic cloves" },
      { qty: 300, unit: "g", item: "risotto rice" },
      { qty: 1.2, unit: "l", item: "chicken stock" },
      { qty: 200, unit: "g", item: "frozen peas" },
      { qty: 40, unit: "g", item: "parmesan" },
      { qty: 25, unit: "g", item: "butter" },
      { qty: 1, unit: "tbsp", item: "olive oil", cupboard: true }
    ],
    steps: [
      "Keep the stock hot. Fry the lardons in the oil until golden, then add the chopped onion and garlic for 5 minutes.",
      "Stir in the rice for 1 minute.",
      "Add the stock a ladle at a time, stirring, until each is soaked up. This takes about 20 minutes.",
      "Stir in the peas for the last 3 minutes.",
      "Take off the heat and stir in the butter and grated parmesan."
    ]
  },
  {
    id: "sausage-pasta-bake", name: "Sausage pasta bake", emoji: "🍝",
    course: "main", main: "pork", serves: 4, prep: 15, cook: 35, oven: 200,
    ingredients: [
      { qty: 6, item: "pork sausage", whole: true, plural: "pork sausages" },
      { qty: 1, item: "onion", plural: "onions" },
      { qty: 2, item: "garlic clove", whole: true, plural: "garlic cloves" },
      { qty: 1, item: "red pepper", plural: "red peppers" },
      { qty: 2, unit: "tin", item: "chopped tomatoes (400 g)" },
      { qty: 1, unit: "tsp", item: "dried oregano", cupboard: true },
      { qty: 350, unit: "g", item: "penne" },
      { qty: 1, item: "mozzarella ball", whole: true, plural: "mozzarella balls" },
      { qty: 50, unit: "g", item: "cheddar" },
      { qty: 1, unit: "tbsp", item: "olive oil", cupboard: true }
    ],
    steps: [
      "Heat the oven to {oven}. Cook the pasta for 2 minutes less than the pack says, then drain.",
      "Squeeze the sausages out of their skins and fry in the oil in small chunks until browned.",
      "Add the chopped onion, garlic and pepper for 5 minutes, then the tomatoes and oregano. Simmer for 10 minutes.",
      "Mix in the pasta and tip into a baking dish. Top with torn mozzarella and grated cheddar.",
      "Bake for 20 minutes until golden and bubbling."
    ]
  },
  {
    id: "pork-ramen", name: "Pork ramen", emoji: "🍜",
    course: "main", main: "pork", serves: 4, prep: 15, cook: 20,
    ingredients: [
      { qty: 400, unit: "g", item: "pork fillet" },
      { qty: 1.2, unit: "l", item: "chicken stock" },
      { qty: 3, unit: "tbsp", item: "soy sauce", cupboard: true },
      { qty: 1, unit: "tbsp", item: "honey", cupboard: true },
      { qty: 2, item: "garlic clove", whole: true, plural: "garlic cloves" },
      { qty: 1, item: "thumb-sized piece of ginger", plural: "thumb-sized pieces of ginger" },
      { qty: 300, unit: "g", item: "ramen noodles" },
      { qty: 2, item: "pak choi", plural: "pak choi" },
      { qty: 4, item: "large egg", whole: true, plural: "large eggs" },
      { qty: 4, item: "spring onion", plural: "spring onions" },
      { qty: 1, unit: "tbsp", item: "sesame oil", cupboard: true }
    ],
    steps: [
      "Boil the eggs for 7 minutes, cool in cold water and peel.",
      "Simmer the stock with the soy sauce, sliced garlic and ginger for 10 minutes.",
      "Slice the pork thinly and fry in the sesame oil with the honey for 4–5 minutes until cooked through and sticky.",
      "Cook the noodles following the pack instructions. Add the halved pak choi to the stock for 2 minutes.",
      "Divide the noodles, pak choi and broth between bowls. Top with pork, halved eggs and spring onions."
    ]
  },
  {
    id: "pork-fried-rice", name: "Pork fried rice", emoji: "🍚",
    course: "main", main: "pork", serves: 4, prep: 10, cook: 15,
    ingredients: [
      { qty: 300, unit: "g", item: "long-grain rice" },
      { qty: 300, unit: "g", item: "pork mince" },
      { qty: 2, item: "large egg", whole: true, plural: "large eggs" },
      { qty: 150, unit: "g", item: "frozen peas" },
      { qty: 1, item: "carrot", plural: "carrots" },
      { qty: 4, item: "spring onion", plural: "spring onions" },
      { qty: 2, item: "garlic clove", whole: true, plural: "garlic cloves" },
      { qty: 3, unit: "tbsp", item: "soy sauce", cupboard: true },
      { qty: 1, unit: "tbsp", item: "sesame oil", cupboard: true },
      { qty: 1, unit: "tbsp", item: "vegetable oil", cupboard: true }
    ],
    steps: [
      "Cook the rice following the pack instructions, spread out on a tray and leave to cool (or use cold leftover rice).",
      "Fry the pork in the vegetable oil until browned. Add the diced carrot and garlic for 3 minutes.",
      "Push to one side, add the beaten eggs and scramble, then mix in.",
      "Add the rice and peas and stir-fry for 4 minutes until piping hot.",
      "Stir in the soy sauce, sesame oil and sliced spring onions."
    ]
  },
  // ---- More mains: lamb ----
  {
    id: "lamb-rogan-josh", name: "Lamb rogan josh", emoji: "🍛",
    course: "main", main: "lamb", serves: 4, prep: 15, cook: 90,
    ingredients: [
      { qty: 700, unit: "g", item: "diced lamb" },
      { qty: 2, item: "onion", plural: "onions" },
      { qty: 3, item: "garlic clove", whole: true, plural: "garlic cloves" },
      { qty: 1, item: "thumb-sized piece of ginger", plural: "thumb-sized pieces of ginger" },
      { qty: 3, unit: "tbsp", item: "rogan josh curry paste" },
      { qty: 1, unit: "tin", item: "chopped tomatoes (400 g)" },
      { qty: 150, unit: "g", item: "natural yoghurt" },
      { qty: 300, unit: "g", item: "basmati rice" },
      { qty: 1, unit: "bunch", item: "coriander" },
      { qty: 2, unit: "tbsp", item: "vegetable oil", cupboard: true }
    ],
    steps: [
      "Brown the lamb in half the oil. Lift out.",
      "Cook the sliced onions, garlic and ginger in the rest of the oil for 8 minutes. Stir in the curry paste for 1 minute.",
      "Add the tomatoes, lamb and 200 ml of water. Cover and simmer for 1¼ hours until tender.",
      "Take off the heat and stir in the yoghurt.",
      "Serve with rice cooked following the pack instructions, and chopped coriander."
    ]
  },
  {
    id: "shepherds-pie", name: "Shepherd's pie", emoji: "🥧",
    course: "main", main: "lamb", serves: 4, prep: 20, cook: 60, oven: 200,
    ingredients: [
      { qty: 500, unit: "g", item: "lamb mince" },
      { qty: 1, item: "onion", plural: "onions" },
      { qty: 2, item: "carrot", plural: "carrots" },
      { qty: 1, unit: "tbsp", item: "plain flour", cupboard: true },
      { qty: 2, unit: "tbsp", item: "tomato purée", cupboard: true },
      { qty: 1, unit: "tbsp", item: "Worcestershire sauce", cupboard: true },
      { qty: 400, unit: "ml", item: "lamb stock" },
      { qty: 1, unit: "tsp", item: "dried thyme", cupboard: true },
      { qty: 900, unit: "g", item: "potatoes" },
      { qty: 50, unit: "g", item: "butter" },
      { qty: 75, unit: "ml", item: "milk" },
      { qty: 1, unit: "tbsp", item: "olive oil", cupboard: true }
    ],
    steps: [
      "Cook the chopped onion and carrots in the oil for 8 minutes. Add the mince and brown.",
      "Stir in the flour, tomato purée, Worcestershire sauce, thyme and stock. Simmer for 20 minutes until thick.",
      "Boil the peeled potatoes for 15–20 minutes and mash with the butter and milk. Heat the oven to {oven}.",
      "Spoon the mince into a dish and spread the mash on top. Rough it up with a fork.",
      "Bake for 25–30 minutes until golden."
    ]
  },
  {
    id: "lamb-kofta", name: "Lamb kofta with tzatziki", emoji: "🥙",
    course: "main", main: "lamb", serves: 4, prep: 20, cook: 15,
    ingredients: [
      { qty: 500, unit: "g", item: "lamb mince" },
      { qty: 1, item: "red onion", plural: "red onions" },
      { qty: 2, item: "garlic clove", whole: true, plural: "garlic cloves" },
      { qty: 2, unit: "tsp", item: "ground cumin", cupboard: true },
      { qty: 1, unit: "tsp", item: "ground coriander", cupboard: true },
      { qty: 1, unit: "bunch", item: "mint" },
      { qty: 200, unit: "g", item: "tzatziki" },
      { qty: 4, item: "pitta bread", whole: true, plural: "pitta breads" },
      { qty: 2, item: "ripe tomato", plural: "ripe tomatoes" },
      { qty: 0.5, item: "cucumber", plural: "cucumbers" },
      { qty: 1, unit: "tbsp", item: "olive oil", cupboard: true }
    ],
    steps: [
      "Mix the mince with half the finely chopped onion, crushed garlic, spices and half the chopped mint.",
      "Shape into 8 long sausages around skewers.",
      "Grill or griddle in the oil for 10–12 minutes, turning, until cooked through.",
      "Chop the tomatoes, cucumber and the rest of the onion and mix with the rest of the mint.",
      "Serve the kofta in warm pittas with the salad and tzatziki."
    ]
  },
  {
    id: "lamb-chops-minted-potatoes", name: "Lamb chops with minted potatoes", emoji: "🍖",
    course: "main", main: "lamb", serves: 4, prep: 10, cook: 20,
    ingredients: [
      { qty: 8, item: "lamb chop", whole: true, plural: "lamb chops" },
      { qty: 800, unit: "g", item: "new potatoes" },
      { qty: 25, unit: "g", item: "butter" },
      { qty: 1, unit: "bunch", item: "mint" },
      { qty: 200, unit: "g", item: "frozen peas" },
      { qty: 2, item: "garlic clove", whole: true, plural: "garlic cloves" },
      { qty: 1, item: "rosemary sprig", plural: "rosemary sprigs" },
      { qty: 1, unit: "tbsp", item: "olive oil", cupboard: true },
      { item: "salt and pepper", cupboard: true }
    ],
    steps: [
      "Boil the potatoes for 15–20 minutes until tender. Drain and toss with the butter and chopped mint.",
      "Rub the chops with the oil, crushed garlic, chopped rosemary, salt and pepper.",
      "Fry or griddle for 3–4 minutes each side. Rest for 3 minutes.",
      "Cook the peas.",
      "Serve the chops with the potatoes and peas."
    ]
  },
  {
    id: "lamb-tagine", name: "Moroccan lamb tagine", emoji: "🥘",
    course: "main", main: "lamb", serves: 4, prep: 15, cook: 105,
    ingredients: [
      { qty: 700, unit: "g", item: "diced lamb" },
      { qty: 2, item: "onion", plural: "onions" },
      { qty: 3, item: "garlic clove", whole: true, plural: "garlic cloves" },
      { qty: 2, unit: "tbsp", item: "ras el hanout", cupboard: true },
      { qty: 1, unit: "tsp", item: "ground cinnamon", cupboard: true },
      { qty: 1, unit: "tin", item: "chopped tomatoes (400 g)" },
      { qty: 1, unit: "tin", item: "chickpeas (400 g)" },
      { qty: 100, unit: "g", item: "dried apricots" },
      { qty: 400, unit: "ml", item: "lamb stock" },
      { qty: 250, unit: "g", item: "couscous" },
      { qty: 1, unit: "bunch", item: "coriander" },
      { qty: 2, unit: "tbsp", item: "olive oil", cupboard: true }
    ],
    steps: [
      "Brown the lamb in the oil in a casserole dish. Lift out.",
      "Cook the chopped onions and garlic for 8 minutes. Stir in the ras el hanout and cinnamon.",
      "Add the tomatoes, stock and lamb. Cover and simmer for 1 hour.",
      "Add the drained chickpeas and halved apricots and simmer for 30 minutes more.",
      "Pour boiling water over the couscous to just cover, leave for 5 minutes and fluff up. Serve with the tagine and coriander."
    ]
  },
  {
    id: "lancashire-hotpot", name: "Lancashire hotpot", emoji: "🍲",
    course: "main", main: "lamb", serves: 4, prep: 20, cook: 120, oven: 170,
    ingredients: [
      { qty: 700, unit: "g", item: "diced lamb" },
      { qty: 2, item: "onion", plural: "onions" },
      { qty: 2, item: "carrot", plural: "carrots" },
      { qty: 2, unit: "tbsp", item: "plain flour", cupboard: true },
      { qty: 500, unit: "ml", item: "lamb stock" },
      { qty: 1, unit: "tbsp", item: "Worcestershire sauce", cupboard: true },
      { qty: 2, item: "bay leaf", plural: "bay leaves", cupboard: true },
      { qty: 800, unit: "g", item: "potatoes" },
      { qty: 25, unit: "g", item: "butter" },
      { qty: 1, unit: "tbsp", item: "vegetable oil", cupboard: true },
      { qty: 300, unit: "g", item: "savoy cabbage" }
    ],
    steps: [
      "Heat the oven to {oven}. Brown the lamb in the oil. Add the sliced onions and carrots for 5 minutes.",
      "Stir in the flour, then the stock, Worcestershire sauce and bay leaves. Tip into a deep ovenproof dish.",
      "Thinly slice the potatoes and layer them over the top, overlapping. Dot with butter.",
      "Cover and bake for 1½ hours, then uncover and bake for 30 minutes more until the potatoes are golden.",
      "Serve with steamed shredded cabbage."
    ]
  },
  {
    id: "lamb-moussaka", name: "Lamb moussaka", emoji: "🍆",
    course: "main", main: "lamb", serves: 4, prep: 30, cook: 75, oven: 200,
    ingredients: [
      { qty: 500, unit: "g", item: "lamb mince" },
      { qty: 2, item: "aubergine", plural: "aubergines" },
      { qty: 1, item: "onion", plural: "onions" },
      { qty: 2, item: "garlic clove", whole: true, plural: "garlic cloves" },
      { qty: 1, unit: "tsp", item: "ground cinnamon", cupboard: true },
      { qty: 1, unit: "tsp", item: "dried oregano", cupboard: true },
      { qty: 1, unit: "tin", item: "chopped tomatoes (400 g)" },
      { qty: 2, unit: "tbsp", item: "tomato purée", cupboard: true },
      { qty: 40, unit: "g", item: "butter" },
      { qty: 40, unit: "g", item: "plain flour", cupboard: true },
      { qty: 500, unit: "ml", item: "milk" },
      { qty: 1, item: "large egg", whole: true, plural: "large eggs" },
      { qty: 50, unit: "g", item: "parmesan" },
      { qty: 3, unit: "tbsp", item: "olive oil", cupboard: true }
    ],
    steps: [
      "Heat the oven to {oven}. Slice the aubergines, brush with most of the oil and roast for 20 minutes.",
      "Cook the chopped onion and garlic in the rest of the oil, add the mince and brown. Add the spices, tomatoes and purée and simmer for 20 minutes.",
      "Melt the butter, stir in the flour, then whisk in the milk until thick. Off the heat, beat in the egg and half the parmesan.",
      "Layer aubergine and mince in a dish, twice. Pour over the white sauce and scatter with the rest of the parmesan.",
      "Bake for 35–40 minutes until golden. Rest for 10 minutes before serving."
    ]
  },
  {
    id: "lamb-feta-burgers", name: "Lamb and feta burgers", emoji: "🍔",
    course: "main", main: "lamb", serves: 4, prep: 15, cook: 15,
    ingredients: [
      { qty: 500, unit: "g", item: "lamb mince" },
      { qty: 100, unit: "g", item: "feta" },
      { qty: 1, unit: "tsp", item: "ground cumin", cupboard: true },
      { qty: 1, unit: "bunch", item: "mint" },
      { qty: 4, item: "brioche bun", whole: true, plural: "brioche buns" },
      { qty: 100, unit: "g", item: "tzatziki" },
      { qty: 1, item: "little gem lettuce", plural: "little gem lettuces" },
      { qty: 1, item: "red onion", plural: "red onions" },
      { qty: 500, unit: "g", item: "frozen oven chips" }
    ],
    steps: [
      "Cook the chips following the pack instructions.",
      "Mix the mince with the crumbled feta, cumin and half the chopped mint. Shape into 4 burgers.",
      "Griddle or fry for 5 minutes each side until cooked through.",
      "Stir the rest of the mint into the tzatziki. Slice the onion and shred the lettuce.",
      "Serve the burgers in toasted buns with the minty tzatziki, salad and chips."
    ]
  },
  {
    id: "lamb-saag", name: "Lamb and spinach curry", emoji: "🍛",
    course: "main", main: "lamb", serves: 4, prep: 15, cook: 90,
    ingredients: [
      { qty: 700, unit: "g", item: "diced lamb" },
      { qty: 2, item: "onion", plural: "onions" },
      { qty: 3, item: "garlic clove", whole: true, plural: "garlic cloves" },
      { qty: 1, item: "thumb-sized piece of ginger", plural: "thumb-sized pieces of ginger" },
      { qty: 3, unit: "tbsp", item: "medium curry paste" },
      { qty: 1, unit: "tin", item: "chopped tomatoes (400 g)" },
      { qty: 200, unit: "g", item: "baby spinach" },
      { qty: 1, unit: "tsp", item: "garam masala", cupboard: true },
      { qty: 300, unit: "g", item: "basmati rice" },
      { qty: 2, unit: "tbsp", item: "vegetable oil", cupboard: true }
    ],
    steps: [
      "Brown the lamb in half the oil. Lift out.",
      "Cook the sliced onions, garlic and ginger in the rest of the oil for 8 minutes. Stir in the curry paste for 1 minute.",
      "Add the tomatoes, lamb and 250 ml of water. Cover and simmer for 1¼ hours until tender.",
      "Stir in the spinach a handful at a time, then the garam masala.",
      "Serve with rice cooked following the pack instructions."
    ]
  },
  {
    id: "irish-stew", name: "Irish stew", emoji: "🍲",
    course: "main", main: "lamb", serves: 4, prep: 15, cook: 120,
    ingredients: [
      { qty: 800, unit: "g", item: "diced lamb" },
      { qty: 2, item: "onion", plural: "onions" },
      { qty: 3, item: "carrot", plural: "carrots" },
      { qty: 800, unit: "g", item: "potatoes" },
      { qty: 750, unit: "ml", item: "lamb stock" },
      { qty: 3, item: "thyme sprig", plural: "thyme sprigs" },
      { qty: 2, item: "bay leaf", plural: "bay leaves", cupboard: true },
      { qty: 1, unit: "bunch", item: "parsley" },
      { qty: 1, unit: "tbsp", item: "vegetable oil", cupboard: true },
      { qty: 1, item: "crusty loaf", plural: "crusty loaves" }
    ],
    steps: [
      "Brown the lamb in the oil in a large pan. Lift out.",
      "Cook the chunky sliced onions and carrots for 5 minutes.",
      "Add the lamb, stock, thyme and bay leaves. Cover and simmer for 1 hour.",
      "Add the potatoes in large chunks and simmer for 45 minutes more until the lamb is tender.",
      "Scatter with chopped parsley and serve with crusty bread."
    ]
  },
  // ---- More mains: fish ----
  {
    id: "fish-pie", name: "Fish pie", emoji: "🥧",
    course: "main", main: "fish", serves: 4, prep: 20, cook: 45, oven: 200,
    ingredients: [
      { qty: 400, unit: "g", item: "fish pie mix" },
      { qty: 150, unit: "g", item: "cooked peeled prawns" },
      { qty: 500, unit: "ml", item: "milk" },
      { qty: 40, unit: "g", item: "butter" },
      { qty: 40, unit: "g", item: "plain flour", cupboard: true },
      { qty: 1, unit: "bunch", item: "parsley" },
      { qty: 100, unit: "g", item: "frozen peas" },
      { qty: 900, unit: "g", item: "potatoes" },
      { qty: 50, unit: "g", item: "cheddar" },
      { qty: 1, item: "lemon", plural: "lemons" }
    ],
    steps: [
      "Heat the oven to {oven}. Boil the peeled potatoes for 15–20 minutes and mash with a little of the butter and milk.",
      "Melt the rest of the butter, stir in the flour, then whisk in the rest of the milk until thick.",
      "Stir in the chopped parsley, lemon zest, peas, fish and prawns.",
      "Tip into a dish, spread the mash on top and scatter with grated cheese.",
      "Bake for 30 minutes until golden and bubbling."
    ]
  },
  {
    id: "oven-fish-chips", name: "Oven fish and chips", emoji: "🐟",
    course: "main", main: "fish", serves: 4, prep: 15, cook: 30, oven: 220,
    ingredients: [
      { qty: 4, item: "skinless cod fillet", whole: true, plural: "skinless cod fillets" },
      { qty: 2, unit: "tbsp", item: "plain flour", cupboard: true },
      { qty: 1, item: "large egg", whole: true, plural: "large eggs" },
      { qty: 80, unit: "g", item: "panko breadcrumbs" },
      { qty: 1, unit: "kg", item: "potatoes" },
      { qty: 3, unit: "tbsp", item: "vegetable oil", cupboard: true },
      { qty: 300, unit: "g", item: "frozen peas" },
      { qty: 1, item: "lemon", plural: "lemons" },
      { qty: 4, unit: "tbsp", item: "mayonnaise", cupboard: true }
    ],
    steps: [
      "Heat the oven to {oven}. Cut the potatoes into chunky chips, toss with most of the oil and bake for 30 minutes, turning once.",
      "Dip the fish in flour, then beaten egg, then breadcrumbs. Lay on a tray and drizzle with the rest of the oil.",
      "Bake the fish for the last 15 minutes of the chips' time until golden and flaking.",
      "Cook the peas and lightly crush them.",
      "Serve with lemon wedges and mayonnaise."
    ]
  },
  {
    id: "fish-tacos", name: "Fish tacos", emoji: "🌮",
    course: "main", main: "fish", serves: 4, prep: 15, cook: 10,
    ingredients: [
      { qty: 500, unit: "g", item: "white fish fillets" },
      { qty: 2, unit: "tsp", item: "smoked paprika", cupboard: true },
      { qty: 1, unit: "tsp", item: "ground cumin", cupboard: true },
      { qty: 12, item: "corn tortilla", whole: true, plural: "corn tortillas" },
      { qty: 0.25, item: "savoy cabbage", plural: "savoy cabbages" },
      { qty: 1, item: "avocado", plural: "avocados" },
      { qty: 2, item: "lime", plural: "limes" },
      { qty: 100, unit: "ml", item: "soured cream" },
      { qty: 1, unit: "bunch", item: "coriander" },
      { qty: 1, unit: "tbsp", item: "vegetable oil", cupboard: true }
    ],
    steps: [
      "Rub the fish with the spices and a squeeze of lime.",
      "Fry in the oil for 3 minutes each side until it flakes. Break into chunks.",
      "Finely shred the cabbage and toss with the juice of a lime. Slice the avocado.",
      "Warm the tortillas.",
      "Fill with cabbage, fish, avocado, soured cream and coriander."
    ]
  },
  {
    id: "cod-tomato-olives", name: "Baked cod with tomatoes and olives", emoji: "🐟",
    course: "main", main: "fish", serves: 4, prep: 10, cook: 25, oven: 200,
    ingredients: [
      { qty: 4, item: "skinless cod fillet", whole: true, plural: "skinless cod fillets" },
      { qty: 400, unit: "g", item: "cherry tomatoes" },
      { qty: 60, unit: "g", item: "black olives" },
      { qty: 2, item: "garlic clove", whole: true, plural: "garlic cloves" },
      { qty: 1, item: "lemon", plural: "lemons" },
      { qty: 1, unit: "bunch", item: "basil" },
      { qty: 750, unit: "g", item: "new potatoes" },
      { qty: 2, unit: "tbsp", item: "olive oil", cupboard: true }
    ],
    steps: [
      "Heat the oven to {oven}. Boil the potatoes for 15 minutes until tender.",
      "Put the tomatoes, olives and sliced garlic in a roasting dish with the oil and roast for 10 minutes.",
      "Sit the cod on top, squeeze over the lemon and roast for 12–15 minutes until the fish flakes.",
      "Scatter with torn basil.",
      "Serve with the potatoes."
    ]
  },
  {
    id: "prawn-stir-fry", name: "Prawn and vegetable stir-fry", emoji: "🍤",
    course: "main", main: "fish", serves: 4, prep: 10, cook: 10,
    ingredients: [
      { qty: 300, unit: "g", item: "raw king prawns" },
      { qty: 300, unit: "g", item: "medium egg noodles" },
      { qty: 1, item: "red pepper", plural: "red peppers" },
      { qty: 100, unit: "g", item: "mangetout" },
      { qty: 150, unit: "g", item: "beansprouts" },
      { qty: 2, item: "garlic clove", whole: true, plural: "garlic cloves" },
      { qty: 1, item: "thumb-sized piece of ginger", plural: "thumb-sized pieces of ginger" },
      { qty: 3, unit: "tbsp", item: "soy sauce", cupboard: true },
      { qty: 2, unit: "tbsp", item: "sweet chilli sauce" },
      { qty: 1, unit: "tbsp", item: "vegetable oil", cupboard: true }
    ],
    steps: [
      "Cook the noodles following the pack instructions.",
      "Slice the pepper and grate the garlic and ginger.",
      "Stir-fry the prawns in the oil for 2 minutes until pink. Lift out.",
      "Stir-fry the pepper, mangetout, garlic and ginger for 3 minutes, then the beansprouts for 1 minute.",
      "Add the noodles, prawns, soy sauce and sweet chilli sauce and toss until hot."
    ]
  },
  {
    id: "tuna-pasta-bake", name: "Tuna pasta bake", emoji: "🍝",
    course: "main", main: "fish", serves: 4, prep: 10, cook: 30, oven: 200,
    ingredients: [
      { qty: 350, unit: "g", item: "fusilli" },
      { qty: 2, unit: "tin", item: "tuna in spring water (145 g)" },
      { qty: 1, unit: "tin", item: "sweetcorn (198 g tin)" },
      { qty: 40, unit: "g", item: "butter" },
      { qty: 40, unit: "g", item: "plain flour", cupboard: true },
      { qty: 600, unit: "ml", item: "milk" },
      { qty: 150, unit: "g", item: "cheddar" },
      { qty: 1, unit: "tsp", item: "English mustard", cupboard: true },
      { qty: 100, unit: "g", item: "mixed salad leaves" }
    ],
    steps: [
      "Heat the oven to {oven}. Cook the pasta for 2 minutes less than the pack says, then drain.",
      "Melt the butter, stir in the flour, then whisk in the milk until thick. Stir in the mustard and most of the cheese.",
      "Mix in the pasta, drained tuna and sweetcorn.",
      "Tip into a dish and scatter with the rest of the cheese.",
      "Bake for 20 minutes until golden. Serve with salad."
    ]
  },
  {
    id: "teriyaki-salmon", name: "Teriyaki salmon with rice", emoji: "🐟",
    course: "main", main: "fish", serves: 4, prep: 10, cook: 20, oven: 200,
    ingredients: [
      { qty: 4, item: "salmon fillet", whole: true, plural: "salmon fillets" },
      { qty: 5, unit: "tbsp", item: "teriyaki sauce" },
      { qty: 300, unit: "g", item: "jasmine rice" },
      { qty: 200, unit: "g", item: "tenderstem broccoli" },
      { qty: 2, item: "pak choi", plural: "pak choi" },
      { qty: 2, item: "spring onion", plural: "spring onions" },
      { qty: 1, unit: "tbsp", item: "sesame oil", cupboard: true }
    ],
    steps: [
      "Heat the oven to {oven}. Cook the rice following the pack instructions.",
      "Put the salmon on a lined tray and brush with half the teriyaki sauce. Bake for 12–15 minutes.",
      "Stir-fry the broccoli and halved pak choi in the sesame oil for 4 minutes.",
      "Brush the salmon with the rest of the sauce.",
      "Serve on the rice with the greens and sliced spring onions."
    ]
  },
  {
    id: "thai-fish-curry", name: "Thai red fish curry", emoji: "🍛",
    course: "main", main: "fish", serves: 4, prep: 10, cook: 20,
    ingredients: [
      { qty: 500, unit: "g", item: "white fish fillets" },
      { qty: 150, unit: "g", item: "raw king prawns" },
      { qty: 3, unit: "tbsp", item: "Thai red curry paste" },
      { qty: 400, unit: "ml", item: "coconut milk" },
      { qty: 1, item: "red pepper", plural: "red peppers" },
      { qty: 150, unit: "g", item: "green beans" },
      { qty: 1, unit: "tbsp", item: "fish sauce", cupboard: true },
      { qty: 1, item: "lime", plural: "limes" },
      { qty: 1, unit: "bunch", item: "coriander" },
      { qty: 300, unit: "g", item: "jasmine rice" },
      { qty: 1, unit: "tbsp", item: "vegetable oil", cupboard: true }
    ],
    steps: [
      "Cook the rice following the pack instructions.",
      "Fry the curry paste in the oil for 1 minute. Add the coconut milk and bring to a simmer.",
      "Add the sliced pepper and green beans and simmer for 5 minutes.",
      "Add the fish in chunks and the prawns and simmer gently for 5 minutes until cooked. Stir in the fish sauce and lime juice.",
      "Serve on the rice with coriander."
    ]
  },
  {
    id: "kedgeree", name: "Kedgeree", emoji: "🍚",
    course: "main", main: "fish", serves: 4, prep: 10, cook: 25,
    ingredients: [
      { qty: 400, unit: "g", item: "smoked haddock" },
      { qty: 300, unit: "g", item: "basmati rice" },
      { qty: 1, item: "onion", plural: "onions" },
      { qty: 2, unit: "tsp", item: "curry powder", cupboard: true },
      { qty: 1, unit: "tsp", item: "ground turmeric", cupboard: true },
      { qty: 4, item: "large egg", whole: true, plural: "large eggs" },
      { qty: 30, unit: "g", item: "butter" },
      { qty: 1, unit: "bunch", item: "parsley" },
      { qty: 1, item: "lemon", plural: "lemons" },
      { qty: 400, unit: "ml", item: "milk" }
    ],
    steps: [
      "Poach the haddock in the milk for 6–8 minutes. Lift out and flake, removing the skin.",
      "Boil the eggs for 8 minutes, cool and quarter.",
      "Melt the butter and cook the chopped onion for 5 minutes. Stir in the curry powder and turmeric.",
      "Add the rice and 600 ml of water, cover and cook on a low heat for 12 minutes until tender.",
      "Fold in the fish and parsley. Top with the eggs and serve with lemon wedges."
    ]
  },
  {
    id: "prawn-linguine", name: "Garlic prawn linguine", emoji: "🍝",
    course: "main", main: "fish", serves: 4, prep: 10, cook: 15,
    ingredients: [
      { qty: 400, unit: "g", item: "linguine" },
      { qty: 300, unit: "g", item: "raw king prawns" },
      { qty: 3, item: "garlic clove", whole: true, plural: "garlic cloves" },
      { qty: 1, item: "red chilli", plural: "red chillies" },
      { qty: 250, unit: "g", item: "cherry tomatoes" },
      { qty: 1, item: "lemon", plural: "lemons" },
      { qty: 1, unit: "bunch", item: "parsley" },
      { qty: 3, unit: "tbsp", item: "olive oil", cupboard: true }
    ],
    steps: [
      "Cook the linguine following the pack instructions. Save a mug of the cooking water.",
      "Gently fry the sliced garlic and chilli in the oil for 1 minute.",
      "Add the halved tomatoes for 3 minutes, then the prawns for 3 minutes until pink.",
      "Toss in the pasta with the lemon zest and juice and a splash of cooking water.",
      "Scatter with chopped parsley."
    ]
  },
  {
    id: "haddock-chowder", name: "Smoked haddock chowder", emoji: "🥣",
    course: "main", main: "fish", serves: 4, prep: 15, cook: 25,
    ingredients: [
      { qty: 400, unit: "g", item: "smoked haddock" },
      { qty: 1, item: "onion", plural: "onions" },
      { qty: 1, item: "leek", plural: "leeks" },
      { qty: 500, unit: "g", item: "potatoes" },
      { qty: 100, unit: "g", item: "smoked bacon lardons" },
      { qty: 500, unit: "ml", item: "milk" },
      { qty: 300, unit: "ml", item: "fish stock" },
      { qty: 1, unit: "tin", item: "sweetcorn (198 g tin)" },
      { qty: 100, unit: "ml", item: "double cream" },
      { qty: 1, unit: "bunch", item: "parsley" },
      { qty: 1, item: "crusty loaf", plural: "crusty loaves" }
    ],
    steps: [
      "Fry the lardons until golden. Add the chopped onion and leek and cook for 6 minutes.",
      "Add the diced potatoes, milk and stock and simmer for 12 minutes until the potatoes are tender.",
      "Add the haddock in chunks and the drained sweetcorn and simmer for 5 minutes.",
      "Stir in the cream and chopped parsley.",
      "Serve with crusty bread."
    ]
  },
  {
    id: "salmon-fishcakes", name: "Salmon fishcakes", emoji: "🐟",
    course: "main", main: "fish", serves: 4, prep: 25, cook: 20,
    ingredients: [
      { qty: 3, item: "salmon fillet", whole: true, plural: "salmon fillets" },
      { qty: 600, unit: "g", item: "potatoes" },
      { qty: 2, item: "spring onion", plural: "spring onions" },
      { qty: 1, item: "lemon", plural: "lemons" },
      { qty: 1, unit: "bunch", item: "dill" },
      { qty: 2, unit: "tbsp", item: "plain flour", cupboard: true },
      { qty: 1, item: "large egg", whole: true, plural: "large eggs" },
      { qty: 80, unit: "g", item: "panko breadcrumbs" },
      { qty: 2, unit: "tbsp", item: "vegetable oil", cupboard: true },
      { qty: 100, unit: "g", item: "mixed salad leaves" },
      { qty: 3, unit: "tbsp", item: "mayonnaise", cupboard: true }
    ],
    steps: [
      "Boil the peeled potatoes until tender, drain and mash. Bake or poach the salmon for 12 minutes and flake.",
      "Mix the mash, salmon, chopped spring onions, lemon zest and dill. Shape into 8 cakes and chill for 15 minutes.",
      "Dip in flour, beaten egg, then breadcrumbs.",
      "Fry in the oil for 4 minutes each side until golden and hot through.",
      "Serve with salad, lemon wedges and mayonnaise."
    ]
  },
  {
    id: "prawn-pea-risotto", name: "Prawn and pea risotto", emoji: "🍚",
    course: "main", main: "fish", serves: 4, prep: 10, cook: 30,
    ingredients: [
      { qty: 300, unit: "g", item: "risotto rice" },
      { qty: 250, unit: "g", item: "raw king prawns" },
      { qty: 200, unit: "g", item: "frozen peas" },
      { qty: 1, item: "onion", plural: "onions" },
      { qty: 2, item: "garlic clove", whole: true, plural: "garlic cloves" },
      { qty: 1.2, unit: "l", item: "fish stock" },
      { qty: 125, unit: "ml", item: "white wine" },
      { qty: 1, item: "lemon", plural: "lemons" },
      { qty: 25, unit: "g", item: "butter" },
      { qty: 1, unit: "tbsp", item: "olive oil", cupboard: true }
    ],
    steps: [
      "Keep the stock hot. Cook the chopped onion and garlic in the oil for 5 minutes.",
      "Stir in the rice for 1 minute, then add the wine and let it bubble away.",
      "Add the stock a ladle at a time, stirring, until each is soaked up. This takes about 20 minutes.",
      "Add the prawns and peas for the last 4 minutes until the prawns are pink.",
      "Stir in the butter and lemon zest and juice."
    ]
  },
  {
    id: "tuna-nicoise", name: "Tuna niçoise salad", emoji: "🥗",
    course: "main", main: "fish", serves: 4, prep: 15, cook: 15,
    ingredients: [
      { qty: 2, unit: "tin", item: "tuna in spring water (145 g)" },
      { qty: 500, unit: "g", item: "new potatoes" },
      { qty: 200, unit: "g", item: "green beans" },
      { qty: 4, item: "large egg", whole: true, plural: "large eggs" },
      { qty: 250, unit: "g", item: "cherry tomatoes" },
      { qty: 60, unit: "g", item: "black olives" },
      { qty: 2, item: "little gem lettuce", plural: "little gem lettuces" },
      { qty: 3, unit: "tbsp", item: "olive oil", cupboard: true },
      { qty: 1, unit: "tbsp", item: "red wine vinegar", cupboard: true },
      { qty: 1, unit: "tsp", item: "Dijon mustard", cupboard: true }
    ],
    steps: [
      "Boil the potatoes for 12 minutes, adding the beans for the last 4 minutes. Drain and cool.",
      "Boil the eggs for 8 minutes, cool and quarter.",
      "Whisk the oil, vinegar and mustard into a dressing.",
      "Arrange the lettuce, potatoes, beans, halved tomatoes and olives on a platter.",
      "Top with the tuna and eggs and drizzle with the dressing."
    ]
  },
  // ---- More mains: vegetarian ----
  {
    id: "vegetable-lasagne", name: "Roasted vegetable lasagne", emoji: "🍝",
    course: "main", veg: true, serves: 4, prep: 25, cook: 70, oven: 200,
    ingredients: [
      { qty: 2, item: "courgette", plural: "courgettes" },
      { qty: 1, item: "aubergine", plural: "aubergines" },
      { qty: 2, item: "red pepper", plural: "red peppers" },
      { qty: 1, item: "red onion", plural: "red onions" },
      { qty: 2, item: "garlic clove", whole: true, plural: "garlic cloves" },
      { qty: 2, unit: "tin", item: "chopped tomatoes (400 g)" },
      { qty: 1, unit: "tsp", item: "dried oregano", cupboard: true },
      { qty: 50, unit: "g", item: "butter" },
      { qty: 50, unit: "g", item: "plain flour", cupboard: true },
      { qty: 600, unit: "ml", item: "milk" },
      { qty: 250, unit: "g", item: "lasagne sheets" },
      { qty: 100, unit: "g", item: "cheddar" },
      { qty: 2, unit: "tbsp", item: "olive oil", cupboard: true }
    ],
    steps: [
      "Heat the oven to {oven}. Chop the veg, toss with the oil and roast for 25 minutes.",
      "Mix the roasted veg with the tomatoes, crushed garlic and oregano.",
      "Melt the butter, stir in the flour, then whisk in the milk until thick.",
      "Layer veg sauce, lasagne sheets and white sauce three times, ending with white sauce. Top with grated cheese.",
      "Bake for 40 minutes until golden. Rest for 10 minutes before serving."
    ]
  },
  {
    id: "margherita-pizza", name: "Margherita pizza", emoji: "🍕",
    course: "main", veg: true, serves: 4, prep: 10, cook: 12, oven: 220,
    ingredients: [
      { qty: 4, item: "pizza base", whole: true, plural: "pizza bases" },
      { qty: 300, unit: "g", item: "passata" },
      { qty: 1, unit: "tsp", item: "dried oregano", cupboard: true },
      { qty: 2, item: "garlic clove", whole: true, plural: "garlic cloves" },
      { qty: 2, item: "mozzarella ball", whole: true, plural: "mozzarella balls" },
      { qty: 250, unit: "g", item: "cherry tomatoes" },
      { qty: 1, unit: "bunch", item: "basil" },
      { qty: 1, unit: "tbsp", item: "olive oil", cupboard: true },
      { qty: 100, unit: "g", item: "mixed salad leaves" }
    ],
    steps: [
      "Heat the oven to {oven}.",
      "Mix the passata with the crushed garlic and oregano.",
      "Spread over the pizza bases, then top with torn mozzarella and halved tomatoes.",
      "Bake for 10–12 minutes until bubbling and crisp.",
      "Drizzle with oil, scatter with basil and serve with salad."
    ]
  },
  {
    id: "mac-and-cheese", name: "Macaroni cheese", emoji: "🧀",
    course: "main", veg: true, serves: 4, prep: 10, cook: 30, oven: 200,
    ingredients: [
      { qty: 350, unit: "g", item: "macaroni" },
      { qty: 50, unit: "g", item: "butter" },
      { qty: 50, unit: "g", item: "plain flour", cupboard: true },
      { qty: 700, unit: "ml", item: "milk" },
      { qty: 200, unit: "g", item: "cheddar" },
      { qty: 1, unit: "tsp", item: "English mustard", cupboard: true },
      { qty: 30, unit: "g", item: "panko breadcrumbs" },
      { qty: 250, unit: "g", item: "cherry tomatoes" },
      { qty: 200, unit: "g", item: "tenderstem broccoli" }
    ],
    steps: [
      "Heat the oven to {oven}. Cook the macaroni for 2 minutes less than the pack says, then drain.",
      "Melt the butter, stir in the flour, then whisk in the milk until thick. Stir in the mustard and most of the cheese.",
      "Mix in the pasta and tip into a dish. Top with halved tomatoes, the breadcrumbs and the rest of the cheese.",
      "Bake for 20 minutes until golden.",
      "Serve with steamed broccoli."
    ]
  },
  {
    id: "veggie-chilli", name: "Vegetable and bean chilli", emoji: "🌶️",
    course: "main", veg: true, serves: 4, prep: 15, cook: 35,
    ingredients: [
      { qty: 1, item: "onion", plural: "onions" },
      { qty: 2, item: "red pepper", plural: "red peppers" },
      { qty: 1, item: "sweet potato", plural: "sweet potatoes" },
      { qty: 3, item: "garlic clove", whole: true, plural: "garlic cloves" },
      { qty: 2, unit: "tsp", item: "ground cumin", cupboard: true },
      { qty: 2, unit: "tsp", item: "smoked paprika", cupboard: true },
      { qty: 1, unit: "tsp", item: "chilli powder", cupboard: true },
      { qty: 2, unit: "tin", item: "chopped tomatoes (400 g)" },
      { qty: 1, unit: "tin", item: "kidney beans (400 g)" },
      { qty: 1, unit: "tin", item: "black beans (400 g)" },
      { qty: 300, unit: "g", item: "long-grain rice" },
      { qty: 150, unit: "ml", item: "soured cream" },
      { qty: 1, unit: "tbsp", item: "olive oil", cupboard: true }
    ],
    steps: [
      "Chop the onion, peppers and garlic, and dice the sweet potato.",
      "Cook in the oil for 8 minutes, then stir in the spices for 1 minute.",
      "Add the tomatoes, drained beans and 200 ml of water. Simmer for 25 minutes until the sweet potato is tender.",
      "Cook the rice following the pack instructions.",
      "Serve the chilli on the rice with soured cream."
    ]
  },
  {
    id: "red-lentil-dahl", name: "Red lentil dahl", emoji: "🍲",
    course: "main", veg: true, serves: 4, prep: 10, cook: 30,
    ingredients: [
      { qty: 300, unit: "g", item: "red lentils" },
      { qty: 1, item: "onion", plural: "onions" },
      { qty: 3, item: "garlic clove", whole: true, plural: "garlic cloves" },
      { qty: 1, item: "thumb-sized piece of ginger", plural: "thumb-sized pieces of ginger" },
      { qty: 1, unit: "tsp", item: "ground turmeric", cupboard: true },
      { qty: 2, unit: "tsp", item: "ground cumin", cupboard: true },
      { qty: 1, unit: "tsp", item: "garam masala", cupboard: true },
      { qty: 1, unit: "tin", item: "chopped tomatoes (400 g)" },
      { qty: 400, unit: "ml", item: "coconut milk" },
      { qty: 100, unit: "g", item: "baby spinach" },
      { qty: 4, item: "naan bread", whole: true, plural: "naan breads" },
      { qty: 1, unit: "tbsp", item: "vegetable oil", cupboard: true }
    ],
    steps: [
      "Cook the chopped onion, garlic and ginger in the oil for 6 minutes. Stir in the spices for 1 minute.",
      "Add the rinsed lentils, tomatoes, coconut milk and 500 ml of water.",
      "Simmer for 25 minutes, stirring now and then, until thick and soft.",
      "Stir in the spinach until it wilts.",
      "Serve with warm naan."
    ]
  },
  {
    id: "halloumi-fajitas", name: "Halloumi fajitas", emoji: "🌯",
    course: "main", veg: true, serves: 4, prep: 15, cook: 15,
    ingredients: [
      { qty: 250, unit: "g", item: "halloumi" },
      { qty: 2, item: "red pepper", plural: "red peppers" },
      { qty: 1, item: "yellow pepper", plural: "yellow peppers" },
      { qty: 1, item: "red onion", plural: "red onions" },
      { qty: 2, unit: "tsp", item: "smoked paprika", cupboard: true },
      { qty: 1, unit: "tsp", item: "ground cumin", cupboard: true },
      { qty: 8, item: "flour tortilla", whole: true, plural: "flour tortillas" },
      { qty: 1, item: "avocado", plural: "avocados" },
      { qty: 150, unit: "ml", item: "soured cream" },
      { qty: 1, item: "lime", plural: "limes" },
      { qty: 1, unit: "tbsp", item: "olive oil", cupboard: true }
    ],
    steps: [
      "Slice the halloumi, peppers and onion.",
      "Fry the veg in the oil with the spices for 8 minutes until softened. Squeeze over the lime.",
      "In another pan, fry the halloumi for 2 minutes each side until golden.",
      "Warm the tortillas and slice the avocado.",
      "Fill with veg, halloumi, avocado and soured cream."
    ]
  },
  {
    id: "spinach-ricotta-cannelloni", name: "Spinach and ricotta cannelloni", emoji: "🍝",
    course: "main", veg: true, serves: 4, prep: 25, cook: 40, oven: 190,
    ingredients: [
      { qty: 250, unit: "g", item: "baby spinach" },
      { qty: 250, unit: "g", item: "ricotta" },
      { qty: 50, unit: "g", item: "vegetarian Italian-style hard cheese" },
      { qty: 200, unit: "g", item: "cannelloni tubes" },
      { qty: 500, unit: "g", item: "passata" },
      { qty: 2, item: "garlic clove", whole: true, plural: "garlic cloves" },
      { qty: 1, item: "mozzarella ball", whole: true, plural: "mozzarella balls" },
      { qty: 1, unit: "tsp", item: "dried oregano", cupboard: true },
      { qty: 100, unit: "g", item: "mixed salad leaves" }
    ],
    steps: [
      "Heat the oven to {oven}. Wilt the spinach in a pan, squeeze out the water and chop.",
      "Mix with the ricotta and half the grated hard cheese.",
      "Fill the cannelloni tubes and lay them in a dish.",
      "Mix the passata with the crushed garlic and oregano and pour over. Top with torn mozzarella and the rest of the hard cheese.",
      "Cover with foil and bake for 25 minutes, then uncover for 15 minutes. Serve with salad."
    ]
  },
  {
    id: "tofu-stir-fry", name: "Crispy tofu stir-fry", emoji: "🥢",
    course: "main", veg: true, serves: 4, prep: 15, cook: 15,
    ingredients: [
      { qty: 400, unit: "g", item: "firm tofu" },
      { qty: 2, unit: "tbsp", item: "cornflour", cupboard: true },
      { qty: 1, item: "red pepper", plural: "red peppers" },
      { qty: 200, unit: "g", item: "tenderstem broccoli" },
      { qty: 100, unit: "g", item: "mangetout" },
      { qty: 2, item: "garlic clove", whole: true, plural: "garlic cloves" },
      { qty: 3, unit: "tbsp", item: "soy sauce", cupboard: true },
      { qty: 2, unit: "tbsp", item: "sweet chilli sauce" },
      { qty: 2, unit: "tbsp", item: "vegetable oil", cupboard: true },
      { qty: 300, unit: "g", item: "jasmine rice" },
      { qty: 2, item: "spring onion", plural: "spring onions" }
    ],
    steps: [
      "Cook the rice following the pack instructions.",
      "Pat the tofu dry, cut into cubes and toss in the cornflour.",
      "Fry in the oil for 8 minutes, turning, until crisp. Lift out.",
      "Stir-fry the pepper, broccoli, mangetout and garlic for 4 minutes.",
      "Add the tofu, soy sauce and sweet chilli sauce and toss. Serve on the rice with spring onions."
    ]
  },
  {
    id: "black-bean-burgers", name: "Black bean burgers", emoji: "🍔",
    course: "main", veg: true, serves: 4, prep: 20, cook: 15,
    ingredients: [
      { qty: 2, unit: "tin", item: "black beans (400 g)" },
      { qty: 1, item: "red onion", plural: "red onions" },
      { qty: 1, item: "garlic clove", whole: true, plural: "garlic cloves" },
      { qty: 1, unit: "tsp", item: "ground cumin", cupboard: true },
      { qty: 1, unit: "tsp", item: "smoked paprika", cupboard: true },
      { qty: 60, unit: "g", item: "panko breadcrumbs" },
      { qty: 1, item: "large egg", whole: true, plural: "large eggs" },
      { qty: 4, item: "brioche bun", whole: true, plural: "brioche buns" },
      { qty: 1, item: "avocado", plural: "avocados" },
      { qty: 1, item: "little gem lettuce", plural: "little gem lettuces" },
      { qty: 2, item: "ripe tomato", plural: "ripe tomatoes" },
      { qty: 2, unit: "tbsp", item: "vegetable oil", cupboard: true }
    ],
    steps: [
      "Drain the beans and mash roughly. Mix with the finely chopped onion, garlic, spices, breadcrumbs and egg.",
      "Shape into 4 burgers and chill for 10 minutes.",
      "Fry in the oil for 5 minutes each side until crisp and hot through.",
      "Slice the avocado and tomatoes and shred the lettuce.",
      "Serve in toasted buns with the salad."
    ]
  },
  {
    id: "squash-risotto", name: "Butternut squash risotto", emoji: "🎃",
    course: "main", veg: true, serves: 4, prep: 15, cook: 40, oven: 200,
    ingredients: [
      { qty: 1, item: "butternut squash", plural: "butternut squashes" },
      { qty: 300, unit: "g", item: "risotto rice" },
      { qty: 1, item: "onion", plural: "onions" },
      { qty: 2, item: "garlic clove", whole: true, plural: "garlic cloves" },
      { qty: 1.2, unit: "l", item: "vegetable stock" },
      { qty: 125, unit: "ml", item: "white wine" },
      { qty: 50, unit: "g", item: "vegetarian Italian-style hard cheese" },
      { qty: 25, unit: "g", item: "butter" },
      { qty: 2, item: "thyme sprig", plural: "thyme sprigs" },
      { qty: 2, unit: "tbsp", item: "olive oil", cupboard: true }
    ],
    steps: [
      "Heat the oven to {oven}. Peel and dice the squash, toss with half the oil and thyme and roast for 25 minutes.",
      "Keep the stock hot. Cook the chopped onion and garlic in the rest of the oil for 5 minutes. Stir in the rice for 1 minute.",
      "Add the wine, then the stock a ladle at a time, stirring, for about 20 minutes.",
      "Stir in half the squash, mashed, then fold in the rest.",
      "Take off the heat and stir in the butter and grated cheese."
    ]
  },
  {
    id: "vegetable-korma", name: "Vegetable korma", emoji: "🍛",
    course: "main", veg: true, serves: 4, prep: 15, cook: 30,
    ingredients: [
      { qty: 1, item: "cauliflower", plural: "cauliflowers" },
      { qty: 2, item: "carrot", plural: "carrots" },
      { qty: 1, item: "sweet potato", plural: "sweet potatoes" },
      { qty: 150, unit: "g", item: "frozen peas" },
      { qty: 1, item: "onion", plural: "onions" },
      { qty: 2, item: "garlic clove", whole: true, plural: "garlic cloves" },
      { qty: 3, unit: "tbsp", item: "korma curry paste" },
      { qty: 400, unit: "ml", item: "coconut milk" },
      { qty: 100, unit: "g", item: "natural yoghurt" },
      { qty: 300, unit: "g", item: "basmati rice" },
      { qty: 1, unit: "tbsp", item: "vegetable oil", cupboard: true }
    ],
    steps: [
      "Chop the cauliflower into florets and dice the carrots and sweet potato.",
      "Cook the chopped onion and garlic in the oil for 5 minutes. Stir in the curry paste for 1 minute.",
      "Add the veg and coconut milk and simmer for 20 minutes until tender. Add the peas for the last 3 minutes.",
      "Take off the heat and stir in the yoghurt.",
      "Serve with rice cooked following the pack instructions."
    ]
  },
  {
    id: "shakshuka", name: "Shakshuka", emoji: "🍳",
    course: "main", veg: true, serves: 4, prep: 10, cook: 25,
    ingredients: [
      { qty: 1, item: "onion", plural: "onions" },
      { qty: 2, item: "red pepper", plural: "red peppers" },
      { qty: 2, item: "garlic clove", whole: true, plural: "garlic cloves" },
      { qty: 1, unit: "tsp", item: "ground cumin", cupboard: true },
      { qty: 1, unit: "tsp", item: "smoked paprika", cupboard: true },
      { qty: 2, unit: "tin", item: "chopped tomatoes (400 g)" },
      { qty: 6, item: "large egg", whole: true, plural: "large eggs" },
      { qty: 100, unit: "g", item: "feta" },
      { qty: 1, unit: "bunch", item: "parsley" },
      { qty: 1, item: "crusty loaf", plural: "crusty loaves" },
      { qty: 1, unit: "tbsp", item: "olive oil", cupboard: true }
    ],
    steps: [
      "Cook the sliced onion, peppers and garlic in the oil for 8 minutes. Stir in the spices.",
      "Add the tomatoes and simmer for 10 minutes until thick.",
      "Make 6 dips in the sauce and crack an egg into each.",
      "Cover and cook on a low heat for 6–8 minutes until the whites are set.",
      "Scatter with feta and parsley and serve with crusty bread."
    ]
  },
  {
    id: "tomato-mascarpone-pasta", name: "Creamy tomato and mascarpone pasta", emoji: "🍝",
    course: "main", veg: true, serves: 4, prep: 5, cook: 15,
    ingredients: [
      { qty: 400, unit: "g", item: "penne" },
      { qty: 1, item: "onion", plural: "onions" },
      { qty: 2, item: "garlic clove", whole: true, plural: "garlic cloves" },
      { qty: 500, unit: "g", item: "passata" },
      { qty: 150, unit: "g", item: "mascarpone" },
      { qty: 100, unit: "g", item: "baby spinach" },
      { qty: 40, unit: "g", item: "vegetarian Italian-style hard cheese" },
      { qty: 1, unit: "bunch", item: "basil" },
      { qty: 1, unit: "tbsp", item: "olive oil", cupboard: true }
    ],
    steps: [
      "Cook the pasta following the pack instructions.",
      "Cook the chopped onion and garlic in the oil for 5 minutes.",
      "Add the passata and simmer for 5 minutes, then stir in the mascarpone until smooth.",
      "Stir in the spinach until wilted, then the drained pasta.",
      "Serve with grated cheese and basil."
    ]
  },
  {
    id: "falafel-wraps", name: "Falafel wraps", emoji: "🥙",
    course: "main", veg: true, serves: 4, prep: 10, cook: 15,
    ingredients: [
      { qty: 16, item: "falafel", whole: true, plural: "falafel" },
      { qty: 4, item: "flour tortilla", whole: true, plural: "flour tortillas" },
      { qty: 200, unit: "g", item: "hummus" },
      { qty: 2, item: "ripe tomato", plural: "ripe tomatoes" },
      { qty: 0.5, item: "cucumber", plural: "cucumbers" },
      { qty: 0.5, item: "red onion", plural: "red onions" },
      { qty: 1, item: "little gem lettuce", plural: "little gem lettuces" },
      { qty: 100, unit: "g", item: "Greek yoghurt" },
      { qty: 1, item: "lemon", plural: "lemons" },
      { qty: 1, unit: "bunch", item: "mint" }
    ],
    steps: [
      "Heat the falafel following the pack instructions.",
      "Chop the tomatoes, cucumber and onion and shred the lettuce.",
      "Mix the yoghurt with lemon juice and chopped mint.",
      "Warm the wraps and spread with hummus.",
      "Fill with falafel, salad and the yoghurt sauce, then roll up."
    ]
  },
  {
    id: "gnocchi-bake", name: "Tomato and mozzarella gnocchi bake", emoji: "🧀",
    course: "main", veg: true, serves: 4, prep: 10, cook: 25, oven: 200,
    ingredients: [
      { qty: 800, unit: "g", item: "fresh gnocchi" },
      { qty: 1, item: "onion", plural: "onions" },
      { qty: 2, item: "garlic clove", whole: true, plural: "garlic cloves" },
      { qty: 2, unit: "tin", item: "chopped tomatoes (400 g)" },
      { qty: 1, unit: "tsp", item: "dried oregano", cupboard: true },
      { qty: 2, item: "mozzarella ball", whole: true, plural: "mozzarella balls" },
      { qty: 1, unit: "bunch", item: "basil" },
      { qty: 1, unit: "tbsp", item: "olive oil", cupboard: true },
      { qty: 100, unit: "g", item: "mixed salad leaves" }
    ],
    steps: [
      "Heat the oven to {oven}.",
      "Cook the chopped onion and garlic in the oil for 5 minutes. Add the tomatoes and oregano and simmer for 10 minutes.",
      "Stir in the gnocchi and torn basil and tip into a baking dish.",
      "Top with torn mozzarella and bake for 15 minutes until bubbling.",
      "Serve with salad."
    ]
  },
  {
    id: "mushroom-stroganoff", name: "Mushroom stroganoff", emoji: "🍄",
    course: "main", veg: true, serves: 4, prep: 10, cook: 20,
    ingredients: [
      { qty: 500, unit: "g", item: "chestnut mushrooms" },
      { qty: 1, item: "onion", plural: "onions" },
      { qty: 2, item: "garlic clove", whole: true, plural: "garlic cloves" },
      { qty: 2, unit: "tsp", item: "sweet paprika", cupboard: true },
      { qty: 200, unit: "ml", item: "soured cream" },
      { qty: 150, unit: "ml", item: "vegetable stock" },
      { qty: 1, unit: "tsp", item: "Dijon mustard", cupboard: true },
      { qty: 300, unit: "g", item: "long-grain rice" },
      { qty: 1, unit: "bunch", item: "parsley" },
      { qty: 25, unit: "g", item: "butter" }
    ],
    steps: [
      "Cook the rice following the pack instructions.",
      "Melt the butter and cook the sliced onion and garlic for 5 minutes.",
      "Add the sliced mushrooms on a high heat for 8 minutes until golden. Stir in the paprika.",
      "Add the stock, mustard and soured cream and simmer for 3 minutes.",
      "Serve on the rice with chopped parsley."
    ]
  },
  {
    id: "spanish-omelette", name: "Spanish omelette", emoji: "🍳",
    course: "main", veg: true, serves: 4, prep: 15, cook: 35,
    ingredients: [
      { qty: 600, unit: "g", item: "potatoes" },
      { qty: 1, item: "onion", plural: "onions" },
      { qty: 8, item: "large egg", whole: true, plural: "large eggs" },
      { qty: 4, unit: "tbsp", item: "olive oil", cupboard: true },
      { qty: 1, unit: "bunch", item: "parsley" },
      { qty: 100, unit: "g", item: "mixed salad leaves" },
      { qty: 250, unit: "g", item: "cherry tomatoes" },
      { item: "salt and pepper", cupboard: true }
    ],
    steps: [
      "Thinly slice the potatoes and onion. Cook gently in the oil in a non-stick frying pan, covered, for 20 minutes until soft.",
      "Beat the eggs with salt, pepper and chopped parsley, then stir in the potatoes and onion.",
      "Pour back into the pan and cook on a low heat for 8 minutes until almost set.",
      "Finish under a hot grill for 3–4 minutes until golden on top.",
      "Cut into wedges and serve with salad and tomatoes."
    ]
  },
  {
    id: "ratatouille", name: "Ratatouille with crusty bread", emoji: "🍆",
    course: "main", veg: true, serves: 4, prep: 15, cook: 45,
    ingredients: [
      { qty: 1, item: "aubergine", plural: "aubergines" },
      { qty: 2, item: "courgette", plural: "courgettes" },
      { qty: 2, item: "red pepper", plural: "red peppers" },
      { qty: 1, item: "onion", plural: "onions" },
      { qty: 3, item: "garlic clove", whole: true, plural: "garlic cloves" },
      { qty: 2, unit: "tin", item: "chopped tomatoes (400 g)" },
      { qty: 1, unit: "tsp", item: "dried mixed herbs", cupboard: true },
      { qty: 1, unit: "bunch", item: "basil" },
      { qty: 3, unit: "tbsp", item: "olive oil", cupboard: true },
      { qty: 1, item: "crusty loaf", plural: "crusty loaves" },
      { qty: 100, unit: "g", item: "feta" }
    ],
    steps: [
      "Chop the aubergine, courgettes, peppers and onion into chunks.",
      "Fry the aubergine in half the oil for 5 minutes. Add the rest of the oil and veg with the garlic for 8 minutes.",
      "Add the tomatoes and herbs, cover and simmer for 30 minutes until soft.",
      "Stir in torn basil and season.",
      "Serve with crumbled feta and crusty bread."
    ]
  },

  // ---------------- DESSERTS ----------------
  {
    id: "apple-crumble", name: "Apple crumble", emoji: "🍏",
    course: "dessert", veg: true, serves: 6, prep: 20, cook: 40, oven: 190,
    ingredients: [
      { qty: 1, unit: "kg", item: "Bramley apples" },
      { qty: 50, unit: "g", item: "caster sugar" },
      { qty: 1, unit: "tsp", item: "ground cinnamon", cupboard: true },
      { qty: 200, unit: "g", item: "plain flour", cupboard: true },
      { qty: 100, unit: "g", item: "butter" },
      { qty: 100, unit: "g", item: "demerara sugar" },
      { qty: 500, unit: "ml", item: "ready-made custard" }
    ],
    steps: [
      "Heat the oven to {oven}.",
      "Peel, core and chop the apples. Toss with the caster sugar and cinnamon and spread in an ovenproof dish.",
      "Rub the flour and cold butter together with your fingertips until it looks like breadcrumbs. Stir in the demerara sugar.",
      "Scatter the crumble over the apples.",
      "Bake for 35–40 minutes until golden and bubbling. Serve with warm custard."
    ]
  },
  {
    id: "brownies", name: "Chocolate brownies", emoji: "🍫", bake: true,
    course: "dessert", veg: true, serves: 12, prep: 15, cook: 25, oven: 180,
    ingredients: [
      { qty: 185, unit: "g", item: "dark chocolate" },
      { qty: 185, unit: "g", item: "butter" },
      { qty: 3, item: "large egg", whole: true, plural: "large eggs" },
      { qty: 275, unit: "g", item: "caster sugar" },
      { qty: 85, unit: "g", item: "plain flour", cupboard: true },
      { qty: 40, unit: "g", item: "cocoa powder" }
    ],
    steps: [
      "Heat the oven to {oven}. Line a 20 cm square tin with baking paper.",
      "Melt the chocolate and butter together in a bowl over a pan of simmering water (or in short bursts in the microwave). Leave to cool a little.",
      "Whisk the eggs and sugar until pale and thick, about 3 minutes.",
      "Fold in the melted chocolate, then sift in the flour and cocoa and fold gently until just mixed.",
      "Pour into the tin and bake for 25 minutes. The middle should still be slightly gooey. Cool in the tin before cutting into squares."
    ]
  },
  {
    id: "eton-mess", name: "Eton mess", emoji: "🍓",
    course: "dessert", veg: true, serves: 4, prep: 10, cook: 0,
    ingredients: [
      { qty: 400, unit: "g", item: "strawberries" },
      { qty: 300, unit: "ml", item: "double cream" },
      { qty: 4, item: "meringue nest", whole: true, plural: "meringue nests" },
      { qty: 1, unit: "tbsp", item: "icing sugar", cupboard: true }
    ],
    steps: [
      "Hull and chop the strawberries. Mash a quarter of them with the icing sugar to make a quick sauce.",
      "Whip the cream until it just holds its shape.",
      "Break the meringues into chunks.",
      "Gently fold the strawberries, sauce and meringue into the cream. Spoon into bowls and serve straight away."
    ]
  },
  {
    id: "lemon-posset", name: "Lemon posset", emoji: "🍋",
    course: "dessert", veg: true, serves: 4, prep: 10, cook: 5,
    ingredients: [
      { qty: 600, unit: "ml", item: "double cream" },
      { qty: 150, unit: "g", item: "caster sugar" },
      { qty: 2, item: "lemon", plural: "lemons" },
      { qty: 100, unit: "g", item: "raspberries" }
    ],
    steps: [
      "Finely grate the zest of one lemon, then squeeze the juice from both.",
      "Heat the cream and sugar in a pan, stirring, until the sugar dissolves. Bring to the boil and bubble for 3 minutes.",
      "Take off the heat and stir in the lemon juice and zest.",
      "Pour into four glasses or ramekins. Cool, then chill in the fridge for at least 3 hours until set.",
      "Top with raspberries to serve."
    ]
  },
  {
    id: "pancakes", name: "Pancakes with lemon and sugar", emoji: "🥞",
    course: "dessert", veg: true, serves: 4, prep: 5, cook: 20,
    ingredients: [
      { qty: 100, unit: "g", item: "plain flour", cupboard: true },
      { qty: 2, item: "large egg", whole: true, plural: "large eggs" },
      { qty: 300, unit: "ml", item: "milk" },
      { qty: 1, unit: "tbsp", item: "vegetable oil", cupboard: true },
      { qty: 1, item: "lemon", plural: "lemons" },
      { qty: 4, unit: "tbsp", item: "caster sugar" }
    ],
    steps: [
      "Whisk the flour, eggs, milk and a pinch of salt into a smooth batter.",
      "Heat a frying pan on a medium heat and wipe it with a little oil.",
      "Pour in a small ladle of batter and swirl to cover the base. Cook for 1 minute until golden underneath, then flip and cook for 30 seconds.",
      "Repeat with the rest of the batter (4 people's worth makes about 8).",
      "Serve with a squeeze of lemon and a sprinkle of sugar."
    ]
  },

  // ---- More desserts ----
  {
    id: "sticky-toffee-pudding", name: "Sticky toffee pudding", emoji: "🍮",
    course: "dessert", veg: true, serves: 6, prep: 20, cook: 35, oven: 180,
    ingredients: [
      { qty: 200, unit: "g", item: "pitted dates" },
      { qty: 1, unit: "tsp", item: "bicarbonate of soda", cupboard: true },
      { qty: 85, unit: "g", item: "butter" },
      { qty: 140, unit: "g", item: "light brown sugar", cupboard: true },
      { qty: 2, item: "large egg", whole: true, plural: "large eggs" },
      { qty: 175, unit: "g", item: "self-raising flour", cupboard: true },
      { qty: 100, unit: "g", item: "dark brown sugar", cupboard: true },
      { qty: 200, unit: "ml", item: "double cream" }
    ],
    steps: [
      "Heat the oven to {oven}. Grease a baking dish. Chop the dates, cover with 250 ml of boiling water, stir in the bicarbonate of soda and leave for 10 minutes.",
      "Beat half the butter with the light brown sugar, then beat in the eggs and fold in the flour. Stir in the dates and their liquid.",
      "Pour into the dish and bake for 30–35 minutes until firm to the touch.",
      "For the sauce, melt the rest of the butter with the dark brown sugar and cream and bubble for 3 minutes.",
      "Pour some sauce over the warm pudding and serve the rest on the side."
    ]
  },
  {
    id: "chocolate-mousse", name: "Chocolate mousse", emoji: "🍫",
    course: "dessert", veg: true, serves: 4, prep: 20, cook: 5,
    ingredients: [
      { qty: 150, unit: "g", item: "dark chocolate" },
      { qty: 3, item: "large egg", whole: true, plural: "large eggs" },
      { qty: 2, unit: "tbsp", item: "caster sugar", cupboard: true },
      { qty: 150, unit: "ml", item: "double cream" },
      { qty: 100, unit: "g", item: "raspberries" }
    ],
    steps: [
      "Melt the chocolate in a bowl over a pan of simmering water. Leave to cool a little.",
      "Separate the eggs. Stir the yolks into the chocolate.",
      "Whisk the cream until it just holds its shape and fold it in.",
      "Whisk the egg whites with the sugar until stiff and fold in gently.",
      "Spoon into glasses and chill for at least 2 hours. Top with raspberries. (Contains raw egg, so not for pregnant women or young children.)"
    ]
  },
  {
    id: "lemon-drizzle-cake", name: "Lemon drizzle cake", emoji: "🍋", bake: true,
    course: "dessert", veg: true, serves: 10, prep: 15, cook: 45, oven: 180,
    ingredients: [
      { qty: 225, unit: "g", item: "butter" },
      { qty: 225, unit: "g", item: "caster sugar", cupboard: true },
      { qty: 4, item: "large egg", whole: true, plural: "large eggs" },
      { qty: 225, unit: "g", item: "self-raising flour", cupboard: true },
      { qty: 2, item: "lemon", plural: "lemons" },
      { qty: 100, unit: "g", item: "icing sugar", cupboard: true }
    ],
    steps: [
      "Heat the oven to {oven}. Line a 2 lb (900 g) loaf tin.",
      "Beat the soft butter and caster sugar until pale, then beat in the eggs one at a time. Fold in the flour and the zest of both lemons.",
      "Spoon into the tin and bake for 45 minutes until a skewer comes out clean.",
      "Mix the lemon juice with the icing sugar and pour over the warm cake while it's still in the tin. Cool before slicing."
    ]
  },
  {
    id: "victoria-sponge", name: "Victoria sponge", emoji: "🍰", bake: true,
    course: "dessert", veg: true, serves: 10, prep: 20, cook: 25, oven: 180,
    ingredients: [
      { qty: 200, unit: "g", item: "butter" },
      { qty: 200, unit: "g", item: "caster sugar", cupboard: true },
      { qty: 4, item: "large egg", whole: true, plural: "large eggs" },
      { qty: 200, unit: "g", item: "self-raising flour", cupboard: true },
      { qty: 1, unit: "tsp", item: "baking powder", cupboard: true },
      { qty: 2, unit: "tbsp", item: "milk" },
      { qty: 100, unit: "ml", item: "double cream" },
      { qty: 4, unit: "tbsp", item: "strawberry jam" },
      { qty: 1, unit: "tbsp", item: "icing sugar", cupboard: true }
    ],
    steps: [
      "Heat the oven to {oven}. Grease and line two 20 cm cake tins.",
      "Beat the butter, sugar, eggs, flour, baking powder and milk together until smooth.",
      "Divide between the tins and bake for 20–25 minutes until golden and springy. Cool completely.",
      "Whip the cream. Spread one cake with jam, then cream, and sandwich with the other.",
      "Dust with icing sugar."
    ]
  },
  {
    id: "bread-butter-pudding", name: "Bread and butter pudding", emoji: "🍞",
    course: "dessert", veg: true, serves: 6, prep: 15, cook: 40, oven: 180,
    ingredients: [
      { qty: 8, item: "white bread slice", whole: true, plural: "white bread slices" },
      { qty: 50, unit: "g", item: "butter" },
      { qty: 50, unit: "g", item: "sultanas" },
      { qty: 3, item: "large egg", whole: true, plural: "large eggs" },
      { qty: 300, unit: "ml", item: "milk" },
      { qty: 150, unit: "ml", item: "double cream" },
      { qty: 50, unit: "g", item: "caster sugar", cupboard: true },
      { qty: 1, unit: "tsp", item: "vanilla extract", cupboard: true },
      { qty: 1, unit: "pinch", item: "ground nutmeg", cupboard: true }
    ],
    steps: [
      "Heat the oven to {oven}. Butter the bread, cut into triangles and layer in a baking dish with the sultanas.",
      "Whisk the eggs, milk, cream, sugar and vanilla and pour over the bread. Leave for 15 minutes to soak.",
      "Grate over the nutmeg.",
      "Bake for 35–40 minutes until set and golden on top."
    ]
  },
  {
    id: "rice-pudding", name: "Creamy rice pudding", emoji: "🍚",
    course: "dessert", veg: true, serves: 4, prep: 5, cook: 120, oven: 150,
    ingredients: [
      { qty: 100, unit: "g", item: "pudding rice" },
      { qty: 50, unit: "g", item: "caster sugar", cupboard: true },
      { qty: 1, unit: "l", item: "milk" },
      { qty: 25, unit: "g", item: "butter" },
      { qty: 1, unit: "pinch", item: "ground nutmeg", cupboard: true },
      { qty: 4, unit: "tbsp", item: "strawberry jam" }
    ],
    steps: [
      "Heat the oven to {oven}. Butter a baking dish.",
      "Put the rice and sugar in the dish, pour in the milk and stir. Dot with the rest of the butter and grate over the nutmeg.",
      "Bake for 2 hours, stirring after the first 30 minutes, until creamy with a golden skin.",
      "Serve with a spoonful of jam."
    ]
  },
  {
    id: "banoffee-pie", name: "Banoffee pie", emoji: "🍌", bake: true,
    course: "dessert", veg: true, serves: 8, prep: 20, cook: 0,
    ingredients: [
      { qty: 250, unit: "g", item: "digestive biscuits" },
      { qty: 100, unit: "g", item: "butter" },
      { qty: 1, unit: "tin", item: "caramel (397 g tin)" },
      { qty: 3, item: "banana", plural: "bananas" },
      { qty: 300, unit: "ml", item: "double cream" },
      { qty: 20, unit: "g", item: "dark chocolate" }
    ],
    steps: [
      "Crush the biscuits and mix with the melted butter. Press into a 23 cm tart tin and chill for 30 minutes.",
      "Spread the caramel over the base.",
      "Slice the bananas over the caramel.",
      "Whip the cream and spread on top. Grate over the chocolate and chill until serving."
    ]
  },
  {
    id: "baked-cheesecake", name: "Vanilla cheesecake", emoji: "🍰", bake: true,
    course: "dessert", veg: true, serves: 10, prep: 20, cook: 50, oven: 160,
    ingredients: [
      { qty: 200, unit: "g", item: "digestive biscuits" },
      { qty: 75, unit: "g", item: "butter" },
      { qty: 600, unit: "g", item: "cream cheese" },
      { qty: 150, unit: "g", item: "caster sugar", cupboard: true },
      { qty: 3, item: "large egg", whole: true, plural: "large eggs" },
      { qty: 150, unit: "ml", item: "soured cream" },
      { qty: 1, unit: "tsp", item: "vanilla extract", cupboard: true },
      { qty: 200, unit: "g", item: "mixed berries" }
    ],
    steps: [
      "Heat the oven to {oven}. Crush the biscuits, mix with the melted butter and press into a lined 20 cm springform tin.",
      "Beat the cream cheese, sugar, eggs, soured cream and vanilla until smooth. Pour over the base.",
      "Bake for 45–50 minutes until set at the edges with a slight wobble in the middle.",
      "Turn off the oven and leave inside with the door ajar to cool, then chill for 4 hours.",
      "Top with berries to serve."
    ]
  },
  {
    id: "tiramisu", name: "Tiramisu", emoji: "☕",
    course: "dessert", veg: true, serves: 6, prep: 25, cook: 0,
    ingredients: [
      { qty: 2, unit: "tbsp", item: "instant coffee", cupboard: true },
      { qty: 250, unit: "g", item: "mascarpone" },
      { qty: 300, unit: "ml", item: "double cream" },
      { qty: 75, unit: "g", item: "caster sugar", cupboard: true },
      { qty: 1, unit: "tsp", item: "vanilla extract", cupboard: true },
      { qty: 200, unit: "g", item: "sponge fingers" },
      { qty: 2, unit: "tbsp", item: "cocoa powder" }
    ],
    steps: [
      "Make 300 ml of strong coffee with the instant coffee and boiling water, then cool.",
      "Whisk the mascarpone, cream, sugar and vanilla until thick.",
      "Dip half the sponge fingers quickly in the coffee and lay in a dish. Spread over half the cream.",
      "Repeat with the rest of the fingers and cream.",
      "Dust with cocoa and chill for at least 4 hours."
    ]
  },
  {
    id: "fruit-salad", name: "Fresh fruit salad", emoji: "🍓",
    course: "dessert", veg: true, serves: 4, prep: 15, cook: 0,
    ingredients: [
      { qty: 1, item: "mango", plural: "mangoes" },
      { qty: 2, item: "kiwi fruit", plural: "kiwi fruits" },
      { qty: 2, item: "orange", plural: "oranges" },
      { qty: 250, unit: "g", item: "strawberries" },
      { qty: 150, unit: "g", item: "seedless grapes" },
      { qty: 1, item: "lime", plural: "limes" },
      { qty: 1, unit: "bunch", item: "mint" },
      { qty: 150, unit: "g", item: "Greek yoghurt" }
    ],
    steps: [
      "Peel and chop the mango, kiwis and oranges. Halve the strawberries and grapes.",
      "Mix everything in a bowl with the lime juice.",
      "Scatter with torn mint leaves.",
      "Serve with Greek yoghurt."
    ]
  },
  {
    id: "chocolate-chip-cookies", name: "Chocolate chip cookies", emoji: "🍪", bake: true,
    course: "dessert", veg: true, serves: 16, prep: 15, cook: 12, oven: 180,
    ingredients: [
      { qty: 125, unit: "g", item: "butter" },
      { qty: 100, unit: "g", item: "light brown sugar", cupboard: true },
      { qty: 75, unit: "g", item: "caster sugar", cupboard: true },
      { qty: 1, item: "large egg", whole: true, plural: "large eggs" },
      { qty: 1, unit: "tsp", item: "vanilla extract", cupboard: true },
      { qty: 200, unit: "g", item: "plain flour", cupboard: true },
      { qty: 0.5, unit: "tsp", item: "bicarbonate of soda", cupboard: true },
      { qty: 150, unit: "g", item: "chocolate chips" }
    ],
    steps: [
      "Heat the oven to {oven}. Line two baking trays.",
      "Beat the soft butter with both sugars, then beat in the egg and vanilla.",
      "Stir in the flour and bicarbonate of soda, then the chocolate chips.",
      "Roll into 16 balls, space out on the trays and flatten slightly.",
      "Bake for 10–12 minutes until golden at the edges but soft in the middle. Cool on the tray."
    ]
  },
  {
    id: "strawberry-trifle", name: "Strawberry trifle", emoji: "🍓",
    course: "dessert", veg: true, serves: 6, prep: 25, cook: 0,
    ingredients: [
      { qty: 150, unit: "g", item: "sponge fingers" },
      { qty: 4, unit: "tbsp", item: "strawberry jam" },
      { qty: 400, unit: "g", item: "strawberries" },
      { qty: 500, unit: "ml", item: "ready-made custard" },
      { qty: 300, unit: "ml", item: "double cream" },
      { qty: 1, unit: "tbsp", item: "icing sugar", cupboard: true }
    ],
    steps: [
      "Spread the sponge fingers with jam and lay in a glass bowl.",
      "Slice most of the strawberries and scatter over.",
      "Pour the custard on top.",
      "Whip the cream with the icing sugar and spread over the custard.",
      "Top with the rest of the strawberries and chill for 1 hour."
    ]
  },
  {
    id: "pavlova", name: "Berry pavlova", emoji: "🍓",
    course: "dessert", veg: true, serves: 8, prep: 20, cook: 75, oven: 120,
    ingredients: [
      { qty: 4, item: "large egg", whole: true, plural: "large eggs" },
      { qty: 225, unit: "g", item: "caster sugar", cupboard: true },
      { qty: 1, unit: "tsp", item: "cornflour", cupboard: true },
      { qty: 1, unit: "tsp", item: "white wine vinegar", cupboard: true },
      { qty: 300, unit: "ml", item: "double cream" },
      { qty: 300, unit: "g", item: "mixed berries" },
      { qty: 1, item: "passion fruit", plural: "passion fruits" }
    ],
    steps: [
      "Heat the oven to {oven}. Separate the eggs (use the yolks for something else).",
      "Whisk the whites until stiff, then add the sugar a spoonful at a time until thick and glossy. Fold in the cornflour and vinegar.",
      "Spread into a 20 cm circle on a lined tray and bake for 1¼ hours. Turn off the oven and leave inside to cool.",
      "Whip the cream and spread on the meringue. Top with the berries and passion fruit."
    ]
  },
  {
    id: "mango-passion-fool", name: "Mango and passion fruit fool", emoji: "🥭",
    course: "dessert", veg: true, serves: 4, prep: 15, cook: 0,
    ingredients: [
      { qty: 2, item: "mango", plural: "mangoes" },
      { qty: 3, item: "passion fruit", plural: "passion fruits" },
      { qty: 200, unit: "ml", item: "double cream" },
      { qty: 200, unit: "g", item: "Greek yoghurt" },
      { qty: 2, unit: "tbsp", item: "icing sugar", cupboard: true }
    ],
    steps: [
      "Blend one mango until smooth. Dice the other.",
      "Whip the cream with the icing sugar until soft peaks, then fold in the yoghurt.",
      "Ripple through the mango purée and most of the passion fruit pulp.",
      "Spoon into glasses and top with diced mango and the rest of the passion fruit."
    ]
  },
  {
    id: "treacle-tart", name: "Treacle tart", emoji: "🥧", bake: true,
    course: "dessert", veg: true, serves: 8, prep: 20, cook: 40, oven: 190,
    ingredients: [
      { qty: 1, unit: "pack", item: "ready-rolled shortcrust pastry (320 g)" },
      { qty: 400, unit: "g", item: "golden syrup" },
      { qty: 100, unit: "g", item: "panko breadcrumbs" },
      { qty: 1, item: "lemon", plural: "lemons" },
      { qty: 1, item: "large egg", whole: true, plural: "large eggs" },
      { qty: 300, unit: "ml", item: "ready-made custard" }
    ],
    steps: [
      "Heat the oven to {oven}. Line a 23 cm tart tin with the pastry, prick the base and chill for 15 minutes.",
      "Line with baking paper and baking beans and bake for 15 minutes. Remove the paper and beans.",
      "Warm the syrup and stir in the breadcrumbs, lemon zest and juice, and the beaten egg.",
      "Pour into the pastry case and bake for 25 minutes until just set.",
      "Serve warm with custard."
    ]
  }
];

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
//  main:   "chicken", "beef", "pork", "fish" (or leave out)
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

  // ---------------- MAINS ----------------
  {
    id: "chicken-fajitas", name: "Chicken fajitas", emoji: "🌯",
    course: "main", main: "chicken", serves: 4, prep: 15, cook: 15,
    ingredients: [
      { qty: 3, item: "chicken breast", plural: "chicken breasts" },
      { qty: 2, item: "pepper (any colour)", plural: "peppers (any colour)" },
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
      { qty: 900, unit: "g", item: "floury potatoes (e.g. Maris Piper)" },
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
      { qty: 1, item: "head of broccoli", plural: "heads of broccoli" },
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
      { qty: 125, unit: "ml", item: "white wine (optional)" },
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

  // ---------------- DESSERTS ----------------
  {
    id: "apple-crumble", name: "Apple crumble", emoji: "🍏",
    course: "dessert", veg: true, serves: 6, prep: 20, cook: 40, oven: 190,
    ingredients: [
      { qty: 1, unit: "kg", item: "Bramley apples" },
      { qty: 50, unit: "g", item: "caster sugar" },
      { qty: 1, unit: "tsp", item: "ground cinnamon", cupboard: true },
      { qty: 200, unit: "g", item: "plain flour", cupboard: true },
      { qty: 100, unit: "g", item: "cold butter" },
      { qty: 100, unit: "g", item: "demerara sugar" },
      { qty: 500, unit: "ml", item: "ready-made custard" }
    ],
    steps: [
      "Heat the oven to {oven}.",
      "Peel, core and chop the apples. Toss with the caster sugar and cinnamon and spread in an ovenproof dish.",
      "Rub the flour and butter together with your fingertips until it looks like breadcrumbs. Stir in the demerara sugar.",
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
  }
];

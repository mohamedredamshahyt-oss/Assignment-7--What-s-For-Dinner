
const meals = [
  {
    name: "French Onion Soup",
    image: "images/onion-soup.jpg",
    description:
      "Rich beef broth with caramelized onions and melted cheese",
    difficulty: "Intermediate",
    cuisine: "Mediterranean",
    rating: 4.7,
    reviews: 267,
    prepTime: 15,
    cookTime: 60,
    servings: 4,
    ingredients: [
      "4 large onions, thinly sliced",
      "4 tablespoons butter",
      "1 liter beef broth",
      "1/2 cup white wine",
      "2 bay leaves",
      "Fresh thyme",
      "Baguette slices",
      "200g Gruyère cheese, grated",
    ],
    instructions: [
      "Melt butter in a large pot. Add onions and cook slowly for 40 minutes, stirring occasionally until caramelized.",
      "Add white wine and deglaze the pot, scraping up brown bits.",
      "Pour in beef broth, add bay leaves and thyme. Simmer for 20 minutes.",
      "Meanwhile, toast baguette slices until golden.",
      "Ladle soup into oven-safe bowls. Top with toasted bread and cheese.",
      "Broil for 3-5 minutes until cheese is melted and bubbly. Serve hot.",
    ],
    nutrition: {
      calories: "380 kcal",
      protein: "18g",
      carbs: "36g",
      fat: "18g",
      fiber: "4g",
      sodium: "980mg",
    },
    tips: [
      "Patience is key - don't rush the onion caramelization",
      "Use good quality beef broth for best flavor",
      "Gruyère can be substituted with Swiss cheese",
      "Watch carefully when broiling to avoid burning",
    ],
  },
  {
    name: "Pad Thai",
    image: "images/pad-thai.jpg",
    description:
      "Popular Thai stir-fried noodles with shrimp and peanuts",
    difficulty: "Intermediate",
    cuisine: "Asian",
    rating: 4.8,
    reviews: 445,
    prepTime: 20,
    cookTime: 15,
    servings: 2,
    ingredients: [
      "200g rice noodles",
      "200g shrimp, peeled",
      "2 eggs",
      "3 tablespoons tamarind paste",
      "2 tablespoons fish sauce",
      "1 tablespoon palm sugar",
      "Bean sprouts",
      "Crushed peanuts",
      "Lime wedges and cilantro",
    ],
    instructions: [
      "Soak rice noodles in warm water for 30 minutes. Drain and set aside.",
      "Mix tamarind paste, fish sauce, and palm sugar to make the sauce.",
      "Heat wok over high heat. Scramble eggs and set aside.",
      "Cook shrimp until pink. Add noodles and sauce, toss for 2-3 minutes.",
      "Add scrambled eggs and bean sprouts. Toss everything together.",
      "Serve topped with crushed peanuts, lime wedges, and cilantro.",
    ],
    nutrition: {
      calories: "540 kcal",
      protein: "32g",
      carbs: "62g",
      fat: "16g",
      fiber: "4g",
      sodium: "1120mg",
    },
    tips: [
      "Don't oversoak noodles or they'll be mushy",
      "Cook on high heat for authentic wok flavor",
      "Balance sweet, sour, and salty flavors",
      "Prepare all ingredients before starting to cook",
    ],
  },
  {
    name: "Shrimp Scampi",
    image: "images/shrimp-scampi.jpg",
    description: "Garlicky shrimp in white wine butter sauce",
    difficulty: "Easy",
    cuisine: "Seafood",
    rating: 4.8,
    reviews: 356,
    prepTime: 10,
    cookTime: 15,
    servings: 2,
    ingredients: [
      "400g large shrimp, peeled",
      "300g linguine pasta",
      "6 cloves garlic, minced",
      "1/2 cup white wine",
      "4 tablespoons butter",
      "2 tablespoons olive oil",
      "Fresh parsley, chopped",
      "Lemon juice and zest",
      "Red pepper flakes",
    ],
    instructions: [
      "Cook linguine according to package directions. Reserve 1 cup pasta water.",
      "Heat olive oil and 2 tablespoons butter in a large pan. Add garlic and red pepper flakes, cook for 1 minute.",
      "Add shrimp, cook until pink on both sides, about 3-4 minutes. Remove and set aside.",
      "Add white wine to pan, simmer for 2 minutes. Add remaining butter and lemon juice.",
      "Return shrimp to pan, add cooked pasta and toss. Add pasta water if needed.",
      "Garnish with parsley, lemon zest, and serve immediately.",
    ],
    nutrition: {
      calories: "520 kcal",
      protein: "36g",
      carbs: "54g",
      fat: "18g",
      fiber: "3g",
      sodium: "620mg",
    },
    tips: [
      "Don't overcook shrimp - they cook very quickly",
      "Use good quality white wine for best flavor",
      "Toss pasta in sauce for maximum flavor absorption",
      "Add extra lemon for bright, fresh taste",
    ],
  },
  {
    name: "BBQ Pulled Pork",
    image: "images/bbq-pork.jpg",
    description:
      "Slow-cooked tender pork in smoky barbecue sauce",
    difficulty: "Easy",
    cuisine: "American",
    rating: 4.7,
    reviews: 412,
    prepTime: 15,
    cookTime: 240,
    servings: 4,
    ingredients: [
      "1kg pork shoulder",
      "1 cup BBQ sauce",
      "1/2 cup apple cider vinegar",
      "2 tablespoons brown sugar",
      "1 tablespoon paprika",
      "1 tablespoon garlic powder",
      "Burger buns",
      "Coleslaw for serving",
    ],
    instructions: [
      "Mix paprika, garlic powder, brown sugar, salt and pepper. Rub all over pork shoulder.",
      "Place pork in slow cooker with apple cider vinegar and 1/2 cup water.",
      "Cook on low for 8 hours or high for 4 hours until meat is very tender.",
      "Remove pork and shred with two forks. Discard excess fat.",
      "Return shredded pork to slow cooker, mix with BBQ sauce.",
      "Serve on toasted buns with coleslaw on top.",
    ],
    nutrition: {
      calories: "620 kcal",
      protein: "48g",
      carbs: "52g",
      fat: "22g",
      fiber: "3g",
      sodium: "1180mg",
    },
    tips: [
      "Use pork shoulder for best results - it stays moist",
      "Let pork rest before shredding for juicier meat",
      "Make your own BBQ sauce for better flavor",
      "Leftovers freeze well for up to 3 months",
    ],
  },
  {
    name: "Creamy Spaghetti Carbonara",
    image: "images/carbonara.jpg",
    description:
      "A classic Italian pasta dish with eggs, cheese, and pancetta",
    difficulty: "Easy",
    cuisine: "Italian",
    rating: 4.8,
    reviews: 234,
    prepTime: 15,
    cookTime: 20,
    servings: 4,
    ingredients: [
      "400g spaghetti pasta",
      "200g pancetta or guanciale, diced",
      "4 large eggs",
      "100g Pecorino Romano cheese, grated",
      "50g Parmesan cheese, grated",
      "Freshly ground black pepper",
      "Salt for pasta water",
    ],
    instructions: [
      "Bring a large pot of salted water to boil. Cook spaghetti according to package directions until al dente.",
      "While pasta cooks, heat a large skillet over medium heat. Add diced pancetta and cook until crispy, about 5-7 minutes.",
      "In a bowl, whisk together eggs, grated Pecorino Romano, and Parmesan cheese. Add plenty of freshly ground black pepper.",
      "Reserve 1 cup of pasta cooking water before draining. Drain pasta and immediately add to the skillet with pancetta.",
      "Remove skillet from heat. Quickly pour in egg mixture while tossing pasta vigorously. Add reserved pasta water as needed to create a creamy sauce.",
      "Serve immediately with extra cheese and black pepper on top. Enjoy your authentic carbonara!",
    ],
    nutrition: {
      calories: "520 kcal",
      protein: "28g",
      carbs: "62g",
      fat: "18g",
      fiber: "3g",
      sodium: "680mg",
    },
    tips: [
      "Use room temperature eggs for a smoother sauce consistency",
      "Work quickly when mixing eggs with hot pasta to avoid scrambling",
      "Reserve extra pasta water - it's the secret to perfect creaminess",
      "Freshly grated cheese makes all the difference in flavor",
      "Never add cream - authentic carbonara is made with eggs only",
    ],
  },
  {
    name: "Caprese Sandwich",
    image: "images/caprese.jpg",
    description:
      "Fresh Italian sandwich with mozzarella, tomato, and basil",
    difficulty: "Easy",
    cuisine: "Italian",
    rating: 4.5,
    reviews: 189,
    prepTime: 10,
    cookTime: 5,
    servings: 2,
    ingredients: [
      "1 ciabatta bread",
      "200g fresh mozzarella, sliced",
      "2 large tomatoes, sliced",
      "Fresh basil leaves",
      "3 tablespoons pesto",
      "2 tablespoons balsamic glaze",
      "Olive oil",
      "Salt and pepper",
    ],
    instructions: [
      "Slice ciabatta bread in half horizontally.",
      "Toast bread lightly until just crispy.",
      "Spread pesto on both sides of bread.",
      "Layer mozzarella slices, tomato slices, and fresh basil leaves.",
      "Drizzle with olive oil and balsamic glaze. Season with salt and pepper.",
      "Close sandwich, cut in half, and serve immediately.",
    ],
    nutrition: {
      calories: "480 kcal",
      protein: "22g",
      carbs: "48g",
      fat: "22g",
      fiber: "3g",
      sodium: "680mg",
    },
    tips: [
      "Use ripe, in-season tomatoes for best flavor",
      "Buffalo mozzarella is traditional but harder to slice",
      "Toast bread lightly - not too crispy",
      "Add prosciutto or salami for a heartier sandwich",
    ],
  },
  {
    name: "Chicken Tikka Masala",
    image: "images/tikka.jpg",
    description:
      "Rich and creamy Indian curry with tender chicken pieces",
    difficulty: "Intermediate",
    cuisine: "Asian",
    rating: 4.7,
    reviews: 389,
    prepTime: 20,
    cookTime: 30,
    servings: 4,
    ingredients: [
      "600g chicken breast, cubed",
      "1 cup plain yogurt",
      "2 tablespoons tikka masala paste",
      "400ml coconut cream",
      "1 onion, diced",
      "4 cloves garlic, minced",
      "2 tablespoons ginger, grated",
      "400g canned tomatoes",
      "Fresh cilantro for garnish",
    ],
    instructions: [
      "Marinate chicken in half the yogurt and 1 tablespoon tikka paste for at least 30 minutes.",
      "Heat oil in a large pan, cook marinated chicken until browned. Remove and set aside.",
      "In the same pan, sauté onion until soft. Add garlic and ginger, cook for 1 minute.",
      "Add remaining tikka paste and canned tomatoes. Simmer for 10 minutes.",
      "Stir in coconut cream and remaining yogurt. Add chicken back to the pan.",
      "Simmer for 15 minutes until sauce thickens. Garnish with cilantro and serve with rice.",
    ],
    nutrition: {
      calories: "450 kcal",
      protein: "38g",
      carbs: "24g",
      fat: "22g",
      fiber: "4g",
      sodium: "760mg",
    },
    tips: [
      "Marinate chicken overnight for deeper flavor",
      "Use full-fat coconut cream for richest sauce",
      "Adjust spice level by varying the tikka paste amount",
      "Serve with naan bread and basmati rice",
    ],
  },
  {
    name: "Caesar Salad",
    image: "images/Caesar Salad.jpg",
    description:
      "Classic salad with crispy romaine and creamy dressing",
    difficulty: "Easy",
    cuisine: "Mediterranean",
    rating: 4.4,
    reviews: 198,
    prepTime: 15,
    cookTime: 0,
    servings: 2,
    ingredients: [
      "1 large romaine lettuce",
      "1/2 cup Caesar dressing",
      "1/2 cup parmesan cheese, shaved",
      "1 cup croutons",
      "2 anchovy fillets (optional)",
      "Lemon wedges",
      "Black pepper",
    ],
    instructions: [
      "Wash and dry romaine lettuce thoroughly. Tear into bite-sized pieces.",
      "Place lettuce in a large salad bowl.",
      "Add Caesar dressing and toss until evenly coated.",
      "Add croutons and half the parmesan cheese. Toss gently.",
      "Top with remaining parmesan shavings and anchovies if using.",
      "Serve immediately with lemon wedges and fresh black pepper.",
    ],
    nutrition: {
      calories: "320 kcal",
      protein: "12g",
      carbs: "18g",
      fat: "22g",
      fiber: "3g",
      sodium: "680mg",
    },
    tips: [
      "Use cold, crisp lettuce for best texture",
      "Make homemade croutons for better flavor",
      "Add grilled chicken for a complete meal",
      "Don't dress salad until ready to serve",
    ],
  },
  {
    name: "Mediterranean Quinoa Bowl",
    image: "images/quinoa.jpg",
    description:
      "Healthy bowl with quinoa, vegetables, and tahini dressing",
    difficulty: "Easy",
    cuisine: "Mediterranean",
    rating: 4.5,
    reviews: 156,
    prepTime: 20,
    cookTime: 35,
    servings: 2,
    ingredients: [
      "1 cup quinoa",
      "Cherry tomatoes, halved",
      "Cucumber, diced",
      "Red onion, sliced",
      "Kalamata olives",
      "Feta cheese, crumbled",
      "Fresh parsley",
      "Tahini dressing",
    ],
    instructions: [
      "Rinse quinoa thoroughly. Cook according to package directions, usually 15 minutes.",
      "While quinoa cooks, prepare all vegetables and set aside.",
      "For tahini dressing: mix tahini, lemon juice, garlic, and water until smooth.",
      "Fluff cooked quinoa with a fork and let cool slightly.",
      "Arrange quinoa in bowls. Top with tomatoes, cucumber, onion, and olives.",
      "Sprinkle with feta cheese and fresh parsley. Drizzle with tahini dressing.",
    ],
    nutrition: {
      calories: "480 kcal",
      protein: "18g",
      carbs: "58g",
      fat: "20g",
      fiber: "10g",
      sodium: "540mg",
    },
    tips: [
      "Rinse quinoa well to remove bitter coating",
      "Let quinoa cool before adding fresh ingredients",
      "Make extra tahini dressing - it keeps well in the fridge",
      "Add grilled chicken or chickpeas for extra protein",
    ],
  },
  {
    name: "Beef Tacos",
    image: "images/tacos.jpg",
    description:
      "Flavorful Mexican tacos with seasoned ground beef",
    difficulty: "Easy",
    cuisine: "American",
    rating: 4.6,
    reviews: 278,
    prepTime: 15,
    cookTime: 20,
    servings: 4,
    ingredients: [
      "500g ground beef",
      "8 taco shells",
      "1 onion, diced",
      "2 tablespoons taco seasoning",
      "Shredded lettuce",
      "Diced tomatoes",
      "Shredded cheddar cheese",
      "Sour cream",
      "Salsa",
    ],
    instructions: [
      "Heat a large skillet over medium-high heat. Cook ground beef until browned.",
      "Add diced onion and cook until softened, about 5 minutes.",
      "Stir in taco seasoning and 1/2 cup water. Simmer for 10 minutes.",
      "Warm taco shells according to package directions.",
      "Fill each shell with seasoned beef.",
      "Top with lettuce, tomatoes, cheese, sour cream, and salsa. Serve immediately.",
    ],
    nutrition: {
      calories: "420 kcal",
      protein: "26g",
      carbs: "32g",
      fat: "20g",
      fiber: "4g",
      sodium: "780mg",
    },
    tips: [
      "Drain excess fat from beef for healthier tacos",
      "Warm shells in oven for better texture",
      "Prepare all toppings before cooking beef",
      "Use ground turkey for a lighter option",
    ],
  },
  {
    name: "Chicken Stir-Fry",
    image: "images/stir-fry.jpg",
    description:
      "Quick and healthy stir-fry with colorful vegetables",
    difficulty: "Easy",
    cuisine: "Asian",
    rating: 4.5,
    reviews: 324,
    prepTime: 15,
    cookTime: 15,
    servings: 4,
    ingredients: [
      "500g chicken breast, sliced",
      "2 bell peppers, sliced",
      "1 broccoli head, florets",
      "2 carrots, julienned",
      "3 tablespoons soy sauce",
      "2 tablespoons oyster sauce",
      "1 tablespoon sesame oil",
      "2 cloves garlic, minced",
      "Fresh ginger, grated",
      "Steamed rice or noodles for serving",
    ],
    instructions: [
      "Mix soy sauce, oyster sauce, and sesame oil for the sauce.",
      "Heat wok over high heat with oil. Cook chicken until golden, remove and set aside.",
      "Add more oil if needed. Stir-fry garlic and ginger for 30 seconds.",
      "Add vegetables, starting with hardest ones (carrots, broccoli). Cook for 3-4 minutes.",
      "Return chicken to wok, add bell peppers and sauce. Toss for 2 minutes.",
      "Serve immediately over steamed rice or noodles.",
    ],
    nutrition: {
      calories: "320 kcal",
      protein: "34g",
      carbs: "18g",
      fat: "12g",
      fiber: "5g",
      sodium: "840mg",
    },
    tips: [
      "Cut all ingredients before starting to cook",
      "Keep heat high for authentic stir-fry texture",
      "Don't overcrowd the wok or vegetables will steam",
      "Add cashews or peanuts for extra crunch",
    ],
  },
  {
    name: "Teriyaki Chicken Bowl",
    image: "images/teriyaki.jpg",
    description:
      "Sweet and savory chicken over rice with vegetables",
    difficulty: "Easy",
    cuisine: "Asian",
    rating: 4.7,
    reviews: 367,
    prepTime: 15,
    cookTime: 20,
    servings: 2,
    ingredients: [
      "400g chicken thighs, sliced",
      "1/2 cup teriyaki sauce",
      "2 cups cooked rice",
      "1 broccoli head, florets",
      "1 carrot, julienned",
      "Sesame seeds",
      "Green onions, sliced",
      "1 tablespoon sesame oil",
    ],
    instructions: [
      "Heat sesame oil in a pan. Cook chicken until browned on all sides.",
      "Add teriyaki sauce to chicken, simmer for 5 minutes until sauce thickens.",
      "Meanwhile, steam broccoli and carrots until tender-crisp.",
      "Divide rice between bowls.",
      "Top with teriyaki chicken and steamed vegetables.",
      "Garnish with sesame seeds and green onions. Serve hot.",
    ],
    nutrition: {
      calories: "540 kcal",
      protein: "42g",
      carbs: "58g",
      fat: "14g",
      fiber: "4g",
      sodium: "1240mg",
    },
    tips: [
      "Use chicken thighs for juicier meat",
      "Make homemade teriyaki sauce for better flavor control",
      "Add edamame for extra protein",
      "Meal prep by cooking rice and chicken ahead",
    ],
  },
  {
    name: "Margherita Pizza",
    image: "images/pizza.jpg",
    description:
      "Classic Italian pizza with fresh mozzarella and basil",
    difficulty: "Intermediate",
    cuisine: "Italian",
    rating: 4.9,
    reviews: 512,
    prepTime: 90,
    cookTime: 12,
    servings: 2,
    ingredients: [
      "300g pizza dough",
      "200g crushed tomatoes",
      "250g fresh mozzarella",
      "Fresh basil leaves",
      "2 tablespoons olive oil",
      "2 cloves garlic, minced",
      "Salt and pepper to taste",
      "Parmesan cheese for topping",
    ],
    instructions: [
      "Let pizza dough come to room temperature and rest for 1 hour.",
      "Preheat oven to maximum temperature (usually 250°C/480°F).",
      "Mix crushed tomatoes with olive oil, garlic, salt, and pepper for the sauce.",
      "Roll out dough on a floured surface to desired thickness.",
      "Spread tomato sauce, add torn mozzarella pieces, and drizzle with olive oil.",
      "Bake for 10-12 minutes until crust is golden. Top with fresh basil and parmesan.",
    ],
    nutrition: {
      calories: "580 kcal",
      protein: "24g",
      carbs: "68g",
      fat: "22g",
      fiber: "4g",
      sodium: "920mg",
    },
    tips: [
      "Use a pizza stone for crispier crust",
      "Don't overload with toppings - less is more",
      "Add basil after baking to keep it fresh",
      "Let dough rest properly for best texture",
    ],
  },
  {
    name: "Greek Moussaka",
    image: "images/moussaka.jpg",
    description:
      "Traditional layered eggplant casserole with lamb",
    difficulty: "Intermediate",
    cuisine: "Mediterranean",
    rating: 4.8,
    reviews: 234,
    prepTime: 30,
    cookTime: 60,
    servings: 4,
    ingredients: [
      "3 large eggplants, sliced",
      "500g ground lamb",
      "400g canned tomatoes",
      "1 onion, diced",
      "3 cloves garlic, minced",
      "500ml béchamel sauce",
      "100g parmesan cheese",
      "Cinnamon and oregano",
      "Olive oil",
    ],
    instructions: [
      "Slice eggplants, salt them, and let sit for 30 minutes. Rinse and pat dry.",
      "Brush eggplant slices with olive oil, grill or bake until softened.",
      "Cook ground lamb with onion and garlic. Add tomatoes, cinnamon, oregano. Simmer 20 minutes.",
      "Preheat oven to 180°C (350°F).",
      "Layer in baking dish: eggplant, meat sauce, eggplant, meat sauce. Top with béchamel and parmesan.",
      "Bake for 45 minutes until golden. Let rest 15 minutes before serving.",
    ],
    nutrition: {
      calories: "580 kcal",
      protein: "36g",
      carbs: "32g",
      fat: "32g",
      fiber: "8g",
      sodium: "820mg",
    },
    tips: [
      "Salt eggplant to remove bitterness",
      "Don't skip the resting time - it helps set the layers",
      "Use ground beef if lamb is unavailable",
      "Make ahead and reheat for easier serving",
    ],
  },
];
const card = document.getElementById("recipeCard");
let currentIndex = -1;
let currentTab = "ingredients";
const saved = new Set();
function getRandomIndex() {
  let i;
  do {
    i = Math.floor(Math.random() * meals.length);
  } while (i === currentIndex && meals.length > 1);
  return i;
}
function isLongRecipe(meal) {
  return meal.prepTime + meal.cookTime > 45;
}
function ingredientsHTML(meal) {
  const items = meal.ingredients
    .map(
      (text, i) => `
      <li>
        <span class="num">${i + 1}</span>
        <span>${text}</span>
      </li>`,
    )
    .join("");
  return `<ul class="ingredients list-unstyled">${items}</ul>`;
}
function instructionsHTML(meal) {
  const items = meal.instructions
    .map(
      (text, i) => `
      <li>
        <span class="num">${i + 1}</span>
        <p>${text}</p>
      </li>`,
    )
    .join("");
  return `<ol class="steps list-unstyled">${items}</ol>`;
}
function nutritionHTML(meal) {
  const n = meal.nutrition;
  const rows = [
    ["cal", "fa-fire", "Calories", n.calories],
    ["pro", "fa-dumbbell", "Protein", n.protein],
    ["carb", "fa-wheat-awn", "Carbohydrates", n.carbs],
    ["fat", "fa-droplet", "Fat", n.fat],
    ["fib", "fa-seedling", "Fiber", n.fiber],
    ["sod", "fa-cube", "Sodium", n.sodium],
  ];
  const items = rows
    .map(
      (r) => `
      <div class="col-12 col-sm-6">
        <div class="nutri">
          <div class="ico ${r[0]}">
            <i class="fa-solid ${r[1]}"></i>
          </div>
          <span>${r[2]}</span>
          <strong>${r[3]}</strong>
        </div>
      </div>`,
    )
    .join("");
  return `<div class="row g-3">${items}</div>`;
}
function tipsHTML(meal) {
  const items = meal.tips
    .map(
      (text) => `
      <li>
        <i class="fa-solid fa-circle-check"></i>
        <span>${text}</span>
      </li>`,
    )
    .join("");
  return `<ul class="tips list-unstyled mb-0">${items}</ul>`;
}
function tabContent(meal, tab) {
  if (tab === "ingredients") return ingredientsHTML(meal);
  if (tab === "instructions") return instructionsHTML(meal);
  if (tab === "nutrition") return nutritionHTML(meal);
  return tipsHTML(meal);
}
const tabs = [
  ["ingredients", "fa-list-check", "Ingredients"],
  ["instructions", "fa-book-open", "Instructions"],
  ["nutrition", "fa-chart-pie", "Nutrition"],
  ["tips", "fa-lightbulb", "Chef's Tips"],
];
function mediaHTML(meal) {
  return `
    <div class="col-lg-5 media">
      <img
        src="${meal.image}"
        alt="${meal.name}"
        onerror="this.remove()"
      >
      <div class="rating">
        <i class="fa-solid fa-star"></i> ${meal.rating}
        <small>(${meal.reviews} reviews)</small>
      </div>
      <div class="stats d-flex justify-content-around">
        <div>
          <i class="fa-solid fa-clock ico-clock"></i>
          <span class="label">Prep Time</span>
          <strong>${meal.prepTime} min</strong>
        </div>
        <div>
          <i class="fa-solid fa-fire-burner ico-fire"></i>
          <span class="label">Cook Time</span>
          <strong>${meal.cookTime} min</strong>
        </div>
        <div>
          <i class="fa-solid fa-users ico-users"></i>
          <span class="label">Servings</span>
          <strong>${meal.servings} people</strong>
        </div>
      </div>
    </div>`;
}
function warningHTML() {
  return `
    <div
      class="alert alert-danger warning d-flex
             align-items-center gap-3 mt-4 mb-0"
    >
      <i class="fa-solid fa-triangle-exclamation"></i>
      <div>
        <strong>Extended Preparation Time</strong>
        <span>
          This recipe requires more than 45 minutes
          to prepare. Plan accordingly!
        </span>
      </div>
    </div>`;
}
function titleHTML(meal) {
  const level = meal.difficulty.toLowerCase();
  const savedClass = saved.has(meal.name) ? "active" : "";
  return `
    <div class="d-flex gap-2 mb-3">
      <span class="badge rounded-pill tag ${level}">
        ${meal.difficulty}
      </span>
      <span class="badge rounded-pill tag cuisine">
        ${meal.cuisine}
      </span>
    </div>
    <div class="title-row d-flex justify-content-between gap-3">
      <div>
        <h2>${meal.name}</h2>
        <p class="desc">${meal.description}</p>
      </div>
      <div class="d-flex gap-2 flex-shrink-0">
        <button
          class="icon-btn ${savedClass}"
          id="saveBtn"
          aria-label="Save recipe"
        ><i class="fa-solid fa-bookmark"></i></button>
        <button
          class="icon-btn"
          id="shareBtn"
          aria-label="Share recipe"
        ><i class="fa-solid fa-share-nodes"></i></button>
      </div>
    </div>`;
}
function tabsHTML() {
  const items = tabs
    .map((t) => {
      const active = t[0] === currentTab ? "active" : "";
      return `
        <li class="nav-item">
          <button
            class="nav-link tab ${active}"
            data-tab="${t[0]}"
            type="button"
          >
            <i class="fa-solid ${t[1]} me-1"></i> ${t[2]}
          </button>
        </li>`;
    })
    .join("");
  return `
    <ul class="nav nav-tabs flex-nowrap overflow-auto mt-4">
      ${items}
    </ul>`;
}
function render() {
  const meal = meals[currentIndex];
  const warning = isLongRecipe(meal) ? warningHTML() : "";
  card.innerHTML = `
    <div class="row g-0">
      ${mediaHTML(meal)}
      <div class="col-lg-7 content">
        ${titleHTML(meal)}
        ${warning}
        ${tabsHTML()}
        <div class="panel" id="panel">
          ${tabContent(meal, currentTab)}
        </div>
        <div class="footer">
          <button class="btn try-btn" id="tryBtn">
            <i class="fa-solid fa-rotate me-2"></i>
            Try Another Recipe
          </button>
        </div>
      </div>
    </div>`;
}
function showRandomMeal() {
  currentIndex = getRandomIndex();
  currentTab = "ingredients";
  render();
}
card.addEventListener("click", (e) => {
  const tabBtn = e.target.closest(".tab");
  if (tabBtn) {
    currentTab = tabBtn.dataset.tab;
    document.querySelectorAll(".tab").forEach((b) => {
      b.classList.toggle("active", b === tabBtn);
    });
    document.getElementById("panel").innerHTML = tabContent(
      meals[currentIndex],
      currentTab,
    );
    return;
  }
  if (e.target.closest("#tryBtn")) {
    showRandomMeal();
    return;
  }
  const saveBtn = e.target.closest("#saveBtn");
  if (saveBtn) {
    const name = meals[currentIndex].name;
    if (saved.has(name)) saved.delete(name);
    else saved.add(name);
    saveBtn.classList.toggle("active");
    return;
  }
  if (e.target.closest("#shareBtn")) {
    const m = meals[currentIndex];
    const text = `Tonight's dinner: ${m.name} - ${m.description}`;
    if (navigator.clipboard) navigator.clipboard.writeText(text);
    alert("Recipe copied to clipboard!");
  }
});
showRandomMeal();
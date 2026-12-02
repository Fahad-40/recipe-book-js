let categoriesContainer = document.querySelector(".recipe-grid");
let recipeModalBackdrop = document.querySelector(".recipe-modal-backdrop");
let addRecipeModalBackdrop = document.querySelector(".add-recipe-modal-backdrop");
let addRecipeBtn = document.querySelector(".add-recipe-btn");
let searchInput = document.querySelector(".js-search-input");
let filterFavourite = document.querySelector(".js-category-filter-favourite");
let allCategories = document.querySelector(".js-category-filter-allCategories");

let addRecipeForm = document.querySelector("#add-recipe-form");
let saveRecipeBtn = document.querySelector(".js-save-recipe-btn");
let titleInput = document.querySelector(".js-input-title");
let categorySelect = document.querySelector(".js-input-category");
let imageUrlInput = document.querySelector('.js-input-image');
let ingredientsTextarea = document.querySelector('.js-input-ingredients');
let stepsTextarea = document.querySelector('.js-input-steps');
let prepTimeInput = document.querySelector('.prep-time');
let cookTimeInput = document.querySelector('.cook-time');
let categoryButtons = document.querySelectorAll(".js-category-filter");
let currentCategory = "All";

// Default sample recipe taake dashboard par pehle se ek recipe nazar aaye
const defaultRecipes = [
    {
        id: 1700000000001,
        category: "Main Course",
        title: "Lavender Honey Glazed Duck",
        image: "https://images.unsplash.com/photo-1580554530778-ca36943938b2?auto=format&fit=crop&w=800&q=80",
        prepTime: "20 mins",
        cookTime: "35 mins",
        isFavourite: true,
        servings: "2",
        ingredients: [
            "2 duck breasts, skin scored",
            "3 tbsp wildflower honey",
            "1 tsp dried culinary lavender",
            "2 tbsp balsamic vinegar",
            "Sea salt and freshly cracked black pepper"
        ],
        steps: [
            "Pat the duck breasts dry and score the skin in a diamond pattern without cutting into the meat.",
            "Season generously with sea salt and black pepper, then place skin-side down in a cold heavy skillet.",
            "Turn heat to medium and render the fat for 12–15 minutes until skin is deep golden and crispy.",
            "Flip the duck, brush with warm honey-lavender glaze, and cook for 4–5 minutes for medium-rare.",
            "Rest for 8 minutes before slicing diagonally and serving with pan jus."
        ]
    }
];

let storedData = JSON.parse(localStorage.getItem("Recipe_Data"));
let recipeArray = (storedData && storedData.length > 0) ? storedData : [...defaultRecipes];

function setActiveCategoryButton(activeBtn) {
    categoryButtons.forEach(btn => {
        btn.classList.remove("text-gold-500", "font-medium");
        btn.classList.add("text-gray-400");
        const line = btn.querySelector(".js-active-line");
        if (line) {
            line.classList.remove("bg-gold-500");
            line.classList.add("bg-transparent");
        }
    });

    activeBtn.classList.add("text-gold-500", "font-medium");
    activeBtn.classList.remove("text-gray-400");
    const activeLine = activeBtn.querySelector(".js-active-line");
    if (activeLine) {
        activeLine.classList.add("bg-gold-500");
        activeLine.classList.remove("bg-transparent");
    }
}
function applyFilters() {
    let searchText = searchInput.value.toLowerCase().trim();
    let filtered = recipeArray;

    if (currentCategory === "Favourites") {
        filtered = filtered.filter(recipe => recipe.isFavourite);
    } else if (currentCategory !== "All") {
        filtered = filtered.filter(recipe => recipe.category === currentCategory);
    }

    if (searchText !== "") {
        filtered = filtered.filter(recipe =>
            recipe.title.toLowerCase().includes(searchText) ||
            recipe.ingredients.some(ing => ing.toLowerCase().includes(searchText))
        );
    }

    renderRecipe(filtered);
}

categoryButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        currentCategory = btn.dataset.category;
        setActiveCategoryButton(btn);
        applyFilters();
    });
});

// Search input ko bhi applyFilters() se connect kar dein taake selected category ke andar search ho
searchInput.addEventListener("input", applyFilters);
function saveToLS() {
    localStorage.setItem("Recipe_Data", JSON.stringify(recipeArray));
}

// Initial save agar localStorage khali thi
if (!storedData) {
    saveToLS();
}



searchInput.addEventListener("input", () => {
    let searchText = searchInput.value.toLowerCase();
    let filteredRecipe = recipeArray.filter(recipe => 
        recipe.title.toLowerCase().includes(searchText) ||
        recipe.ingredients.some(ing => ing.toLowerCase().includes(searchText))
    );
    renderRecipe(filteredRecipe);
});

saveRecipeBtn.addEventListener("click", () => {
    if (!titleInput.value.trim()) {
        alert("Please enter a recipe title.");
        return;
    }

    recipeArray.push({
        id: Date.now(),
        category: categorySelect.value,
        title: titleInput.value.trim(),
        image: imageUrlInput.value.trim() || "https://images.unsplash.com/photo-1495521821757-a1efb6729352?auto=format&fit=crop&w=800&q=80",
        prepTime: prepTimeInput.value.trim() || "15 mins",
        cookTime: cookTimeInput.value.trim() || "30 mins",
        isFavourite: false,
        servings: "4",
        ingredients: ingredientsTextarea.value.split("\n").map(value => value.trim()).filter(item => item !== ""),
        steps: stepsTextarea.value.split("\n").map(value => value.trim()).filter(item => item !== "")
    });

    saveToLS();
    renderRecipe(recipeArray);
    addRecipeModalBackdrop.classList.add("hidden");

    // Form inputs ko properly reset karein (variables ko overwrite kiye baghair)
    addRecipeForm.reset();
});


function renderRecipe(list) {
    categoriesContainer.innerHTML = "";

    if (list.length === 0) {
        categoriesContainer.innerHTML = `<p class="text-gray-400 col-span-full py-12 text-center">No recipes found.</p>`;
        return;
    }

    let allCats = list.map(recipe => recipe.category);
    let uniqueCategories = [...new Set(allCats)];

    uniqueCategories.forEach(category => {
        const recipesInCategory = list.filter(recipe => recipe.category === category);

        let recipesHTML = "";
        recipesInCategory.forEach(recipe => {
            recipesHTML += `
                <article class="recipe-card group cursor-pointer" data-id="${recipe.id}">
                    <div class="relative w-full aspect-[4/5] overflow-hidden rounded-md mb-5 bg-charcoal-800">
                        <img src="${recipe.image}" alt="${recipe.title}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-in-out grayscale-[20%] group-hover:grayscale-0">
                        <div class="absolute inset-0 bg-gradient-to-t from-charcoal-900/60 via-transparent to-charcoal-900/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                        <div class="absolute top-4 left-4 z-10">
                            <button class="js-favorite-btn hover:scale-110 transition-transform bg-charcoal-900/40 backdrop-blur-sm w-10 h-10 rounded-full flex items-center justify-center ${recipe.isFavourite ? 'text-gold-500' : 'text-offwhite'}" data-id="${recipe.id}">
                                <i class="fa-solid fa-heart"></i>
                            </button>
                        </div>
                        <div class="absolute top-4 right-4 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                            <button class="js-delete-btn text-gray-300 hover:text-red-400 bg-charcoal-900/60 hover:bg-charcoal-900 backdrop-blur-sm w-10 h-10 rounded-full flex items-center justify-center transition-all" data-id="${recipe.id}">
                                <i class="fa-solid fa-trash-alt text-sm"></i>
                            </button>
                        </div>
                    </div>
                    <div class="recipe-meta flex flex-col js-open-recipe-modal" data-id="${recipe.id}">
                        <span class="text-gold-500 text-[10px] uppercase tracking-[0.2em] font-semibold mb-2">${recipe.category}</span>
                        <h3 class="font-serif text-2xl text-offwhite mb-3 group-hover:text-gold-400 transition-colors">${recipe.title}</h3>
                        <div class="flex items-center gap-4 text-xs text-gray-400 font-light">
                            <span><i class="fa-regular fa-clock mr-1.5"></i> ${recipe.cookTime}</span>
                            <span class="w-1 h-1 rounded-full bg-gray-600"></span>
                            <span><i class="fa-solid fa-utensils mr-1.5"></i> ${recipe.servings} Servings</span>
                        </div>
                    </div>
                </article>
            `;
        });

        categoriesContainer.innerHTML += ` 
            <div class="col-span-full w-full mt-4 first:mt-0">
                <h2 class="text-xl font-serif tracking-widest text-gold-500 uppercase border-b border-white/5 pb-2 mb-8 flex items-center gap-4">
                    ${category} <span class="text-xs text-gray-600 font-sans tracking-normal font-light">(${recipesInCategory.length} ${recipesInCategory.length === 1 ? 'Item' : 'Items'})</span>
                </h2>
                <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-x-10 gap-y-16 mb-12">
                    ${recipesHTML}
                </div>
            </div>
        `;
    });
}

renderRecipe(recipeArray);

categoriesContainer.addEventListener("click", (e) => {
    if (e.target.closest(".js-favorite-btn")) {
        let clickedBtn = e.target.closest(".js-favorite-btn");
        const clickedBtnId = Number(clickedBtn.dataset.id); 
        let starredRecipe = recipeArray.find(recipe => recipe.id === clickedBtnId);
        if (starredRecipe) {
            starredRecipe.isFavourite = !starredRecipe.isFavourite;
            clickedBtn.classList.toggle("text-gold-500", starredRecipe.isFavourite);
            clickedBtn.classList.toggle("text-offwhite", !starredRecipe.isFavourite);
        }
        saveToLS();
    }
    else if (e.target.closest(".js-delete-btn")) {
        const clickedBtn = e.target.closest(".js-delete-btn");
        const clickedBtnId = Number(clickedBtn.dataset.id);
        recipeArray = recipeArray.filter(recipe => recipe.id !== clickedBtnId);
        saveToLS();
        renderRecipe(recipeArray);
    }
    else if (e.target.closest(".js-open-recipe-modal") || e.target.closest(".recipe-card")) {
        const card = e.target.closest(".recipe-card");
        const clickedBtnId = Number(card.dataset.id);
        const clickedRecipe = recipeArray.find(recipe => recipe.id === clickedBtnId);
        if (clickedRecipe) {
            openModel(clickedRecipe);
        }
    }
});

recipeModalBackdrop.addEventListener("click", (e) => {
    if (e.target.closest(".js-close-recipe-modal") || (e.target === recipeModalBackdrop)) {
        recipeModalBackdrop.classList.add("hidden");
    }
});

function openModel(recipe) {
    recipeModalBackdrop.innerHTML = `
        <div class="recipe-modal-window relative w-full max-w-5xl max-h-[90vh] bg-charcoal-800 rounded-lg shadow-2xl flex flex-col lg:flex-row overflow-hidden border border-white/10">
            <button class="js-close-recipe-modal absolute top-4 right-4 z-20 w-10 h-10 bg-charcoal-900/80 hover:bg-gold-500 text-offwhite hover:text-charcoal-900 rounded-full flex items-center justify-center transition-colors">
                <i class="fa-solid fa-times"></i>
            </button>

            <div class="w-full lg:w-2/5 h-64 lg:h-auto bg-charcoal-700 relative">
                <img src="${recipe.image}" alt="${recipe.title}" class="w-full h-full object-cover">
            </div>

            <div class="w-full lg:w-3/5 overflow-y-auto hide-scrollbar p-8 lg:p-12">
                <span class="text-gold-500 text-[10px] uppercase tracking-[0.2em] font-semibold">${recipe.category}</span>
                <h2 class="font-serif text-3xl lg:text-4xl text-offwhite mt-2 mb-6">${recipe.title}</h2>
                
                <div class="flex items-center gap-6 pb-6 border-b border-white/10 mb-8">
                    <div class="flex flex-col">
                        <span class="text-xs text-gray-500 uppercase tracking-wider mb-1">Prep Time</span>
                        <span class="text-sm font-medium text-offwhite">${recipe.prepTime}</span>
                    </div>
                    <div class="flex flex-col">
                        <span class="text-xs text-gray-500 uppercase tracking-wider mb-1">Cook Time</span>
                        <span class="text-sm font-medium text-offwhite">${recipe.cookTime}</span>
                    </div>
                    <div class="flex flex-col">
                        <span class="text-xs text-gray-500 uppercase tracking-wider mb-1">Yields</span>
                        <span class="text-sm font-medium text-offwhite">${recipe.servings} Servings</span>
                    </div>
                </div>

                <div class="mb-10">
                    <h4 class="font-serif text-xl text-gold-400 mb-4 italic">The Ingredients</h4>
                    <ul class="space-y-3">
                        ${recipe.ingredients.map(ing => `
                            <li class="flex items-start text-sm text-gray-300">
                                <span class="w-1.5 h-1.5 rounded-full bg-gold-500 mt-1.5 mr-3 flex-shrink-0"></span>
                                ${ing}
                            </li>
                        `).join("")}
                    </ul>
                </div>

                <div>
                    <h4 class="font-serif text-xl text-gold-400 mb-4 italic">Method of Preparation</h4>
                    <ol class="space-y-6 list-none">
                        ${recipe.steps.map((step, index) => `
                            <li class="relative pl-8 text-sm text-gray-300 leading-relaxed">
                                <span class="absolute left-0 top-0 font-serif text-gold-500 font-bold text-lg">${index + 1}.</span>
                                ${step}
                            </li>
                        `).join("")}
                    </ol>
                </div>
            </div>
        </div>
    `;

    recipeModalBackdrop.classList.remove("hidden");
}

addRecipeBtn.addEventListener("click", () => {
    addRecipeModalBackdrop.classList.remove("hidden");
});

addRecipeModalBackdrop.addEventListener("click", (e) => {
    if (e.target.closest(".js-close-add-modal") || e.target === addRecipeModalBackdrop) {
        addRecipeModalBackdrop.classList.add("hidden");
    }
});
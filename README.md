# Recipe Book

A vanilla JavaScript recipe book app built to practice JS logic: arrays of objects, DOM rendering, event delegation and localStorage. Styled with Tailwind CSS.


## Features

- Recipes grouped by category (Breakfast, Starter, Salads & Soups, Main Course, Dessert)
- Click a recipe card to open a detail modal (ingredients, steps, prep/cook time, servings)
- Add a new recipe through a form (one ingredient or step per line)
- Delete a recipe
- Live search by recipe title
- Mark recipes as favorites and filter to show only favorites
- Category filter buttons
- Data is saved in the browser with localStorage, so it survives a page refresh

## Tech Stack

- HTML
- Tailwind CSS
- Vanilla JavaScript (no frameworks or libraries)
- Font Awesome icons

## What I Practiced

- Array of objects as the single source of truth, with the DOM re-rendered after every change
- `map`, `filter`, `find` and `Set` (to get unique categories)
- Event delegation with `closest()` and `data-id`
- Building HTML with template literals
- Turning textarea input into arrays with `split`, `trim` and `filter`
- Combining search, favorites and category filtering by passing a list to the render function
- Saving and loading data with `localStorage`

## Recipe Data Structure

Each recipe is an object with these fields: `id`, `title`, `category`, `ingredients` (array), `steps` (array), `image`, `prepTime`, `cookTime`, `servings` and `isFavourite`.

## How to Run

1. Clone the repository
2. Open `index.html` in your browser

No installation or build step is needed.

## Future Improvements

- Edit an existing recipe
- Add custom categories
- Combine search and category filters
- Ingredient scaler based on servings
- Shopping list builder
- Cooking timer
- UI/UX redesign

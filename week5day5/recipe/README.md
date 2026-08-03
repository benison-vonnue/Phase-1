# Week 4 Day 5 Project - Recipe Browser

## Project Completed

[Live Preview](https://magenta-crumble-b18c72.netlify.app/)

Tech Stack - 
- HTML 
- CSS 
- JS(TS)

Typscript Features Used -
- Type Checking
- Interface
- Generics
- Data Modelling to Fetch Data

Added Multiple Pages -

- / => Home Page
- /recipe/:id => Details Page
- /favs => Favourite Recipe Page

To run -

- `npm i ## install all required dependencies`
- `npm run test ## test the project`
- `npm run build ## compiles ts file to js`
- `npm run dev ## run the program`

## Folder Structure

```bash
- /
  ├── .gitignore
  ├── jest.config.js
  ├── babel.config.js
  ├── package.json
  ├── tsconfig.json
  ├── netlify.toml
  ├── eslint.config.mjs
  ├── readme.md
  ├── public/
  │  ├── recipes.json
  │  ├── index.html
  │  ├── images/
  │  │  ├── fire.svg
  │  │  ├── filter.svg
  │  │  ├── clock-history.svg
  │  │  ├── heart-white.svg
  │  │  ├── heart.svg
  │  │  ├── people-fill.svg
  │  │  ├── clock.svg
  │  │  ├── fork-knife.svg
  │  │  ├── people-fill-active.svg
  │  │  ├── star-fill.svg
  │  ├── css/
  │  │  ├── main.css
  │  │  ├── pages.css
  │  │  ├── components.css
  │  │  ├── layout.css
  │  │  ├── base.css
  ├── src/
  │  ├── js/
  │  │  ├── utils.test.ts
  │  │  ├── main.ts
  │  │  ├── route.ts
  │  │  ├── utils.ts
  │  │  ├── route.test.ts
  │  │  ├── components/
  │  │  │  ├── recipeCardContent.ts
  │  │  │  ├── filterButtonContainer.test.ts
  │  │  │  ├── heading.ts
  │  │  │  ├── recipeCardContainer.test.ts
  │  │  │  ├── favContentContainer.ts
  │  │  │  ├── filterButtonContainer.ts
  │  │  │  ├── detailContent.test.ts
  │  │  │  ├── recipeCardContainer.ts
  │  │  │  ├── selectServings.ts
  │  │  │  ├── list.ts
  │  │  │  ├── filterButton.ts
  │  │  │  ├── filterMenu.test.ts
  │  │  │  ├── mainContentContainer.ts
  │  │  │  ├── detailContentContainer.ts
  │  │  │  ├── menuHeading.ts
  │  │  │  ├── recipeCard.ts
  │  │  │  ├── addToFavBtn.test.ts
  │  │  │  ├── detailImageContainer.ts
  │  │  │  ├── selectTime.test.ts
  │  │  │  ├── addToFavBtn.ts
  │  │  │  ├── detailContent.ts
  │  │  │  ├── filterMenu.ts
  │  │  │  ├── imageContainer.ts
  │  │  │  ├── filterButton.test.ts
  │  │  │  ├── divider.ts
  │  │  │  ├── selectTime.ts
  │  │  │  ├── selectLevel.test.ts
  │  │  │  ├── gridContent.ts
  │  │  │  ├── selectServings.test.ts
  │  │  │  ├── selectLevel.ts
  │  │  ├── types/
  │  │  │  ├── index.d.ts
  │  │  │  ├── recipe.d.ts
  │  │  │  ├── filter.d.ts
  │  │  │  ├── fav.d.ts
  │  │  ├── stores/
  │  │  │  ├── filter.test.ts
  │  │  │  ├── favStore.ts
  │  │  │  ├── favStore.test.ts
  │  │  │  ├── filter.ts
  │  │  ├── pages/
  │  │  │  ├── homePage.test.ts
  │  │  │  ├── homePage.ts
  │  │  │  ├── detailsPage.test.ts
  │  │  │  ├── favPage.test.ts
  │  │  │  ├── favPage.ts
  │  │  │  ├── detailsPage.ts
```

## Plan

To be build a recipe browser using https://dummyjson.com/docs/recipes api.

- Basic Routes Planned
  - /
  - /recipe/:id

Inspiration - [Design](https://dribbble.com/shots/19862388-Recipe-app-and-desktop-design)

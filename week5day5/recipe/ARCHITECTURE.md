# Project Architechture 

Project is build on **component architechture**. Tried maximazing reuse of components within project. Each component runs a function that returns a HTML Element. All components take parameter in form of Object which is desturctured by the function. Project contains router which calls each page component based on the url. Project contains two store, FilterStore and FavStore. Project contains utils function which fetchs data and filter them.

## Main Router Architecture


```mermaid
flowchart TD
    A[Root] -->B{Router}
    B -->C[Home Page]
    B -->|ID : URL Param| D[Details Page]
    B -->E[Favourites Page]
```

## Home Page Architecture

```mermaid
flowchart TD
    A[Home Page] -->B(Header)
    A --> C(Main Content Container)
    B --> E(Heading)
    B --> F(Filter Button Container)
    F --> G(Filter Buttons)
    C --> H(Filter Menu)
    C --> I(Recipe Card Container)
    H --> J(Menu Heading)
    H --> K(Select Time)
    H --> L(Select Servings)
    H --> M(Select Level)
    I --> |data : funcArguement| N(Recipe Card)
    N --> |imgSrc : funcArguement| O(Image Container)
    N --> |name, reviewCount : funcArguement| P(Recipe Card Content)

```

## Details Page Architecture

```mermaid
flowchart TD
    A[Details Page] -->|name : funcArguement| B(Heading)
    A --> |data : funcArguement| C(Details Content Container)
    C --> D(Details Image Container)
    C --> E(Details Content)
    E --> F(Grid Content)
    E --> G(Menu Heading)
    E --> H(List)
    E --> I(Add to Fav Btn)
```

## Favourites Page Architecture

```mermaid
flowchart TD
    A[Favourites Page] -->|content : funcArguement| B(Heading)
    A --> C(Fav Content Container)
    C --> |isFav : funcArguement| D(Recipe Card Container)
    D --> |data : funcArguement| N(Recipe Card)
    N --> |imgSrc : funcArguement| O(Image Container)
    N --> |name, reviewCount : funcArguement| P(Recipe Card Content)
```

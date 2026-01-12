# Recipe Discovery App

The Recipe Discovery App is a client-side React application that allows users to explore recipes using data from the public TheMealDB API. Users can browse recipes by category, search for meals by name, view detailed recipe information, and save their favorite recipes for later.

This project was built to demonstrate advanced React concepts such as custom hooks, the Context API, dynamic routing, and state persistence using localStorage.

---

## Features

- Browse all available recipe categories
- View recipes by category
- Search for recipes by name
- View detailed recipe information including instructions
- Add and remove recipes from a favorites list
- Favorites persist across browser sessions using localStorage
- Client-side routing with React Router
- Deployed using GitHub Pages

---

## Technologies Used

- React (JSX)
- React Router
- Custom React Hooks
- Context API
- Vite
- TheMealDB Public API
- GitHub Pages

---


## Reflection

### Most Challenging Part

The most challenging part of this project was managing state across different parts of the application while keeping the code organized and easy to understand. In particular, coordinating data fetching, routing, and the favorites feature required careful planning to ensure the UI stayed in sync with the application state. 

### Design Decision

One important design decision I made was creating a reusable `useFetch` custom hook to handle all API requests. Instead of duplicating fetch logic in multiple components, I centralized the logic into one hook that manages data, loading, and error states. This made the components cleaner and easier to read, and it also made the application easier to maintain and extend in the future. 


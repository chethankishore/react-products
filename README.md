# Product Listing App

A simple and responsive Product Listing application built using **React**, **Vite**, **React Router**, **React Hook Form**, and **Tailwind CSS**.

The application fetches product data from the Fake Store API and allows users to search, filter, and view product details.

---

# Features

- Fetch products from Fake Store API
- Display products dynamically using `map()`
- Search and filter products
- Product details page
- Routing using React Router
- Form validation using React Hook Form
- Responsive UI using Tailwind CSS
- Loading and error handling

---

# Tech Stack

- React
- Vite
- React Router
- React Hook Form
- Tailwind CSS
- Fake Store API

---

# Project Structure

```bash
src/
│
├── COMPONENTS/
│   ├── Header.jsx
│   ├── Home.jsx
│   ├── ContactUs.jsx
│   ├── Product.jsx
│   ├── ProductsList.jsx
│   └── RootLayout.jsx
│
├── App.jsx
└── main.jsx
```

---

# Routing

Routing is implemented using:

```js
createBrowserRouter()
```

Available Routes:

| Route | Component |
|------|------|
| `/` | Home |
| `/products` | Products List |
| `/product` | Product Details |
| `/contact` | Contact Page |

---

# API Integration

Products are fetched from:

```txt
https://fakestoreapi.com/products
```

using:

```js
fetch()
```

inside `useEffect()`.

Example:

```js
useEffect(()=>{
   async function getProducts(){
      let res = await fetch('https://fakestoreapi.com/products')
   }
   getProducts()
},[])
```

---

# State Management

Used `useState()` for:

```js
products
allProducts
loading
error
```

Purpose:

- `products` → currently displayed products
- `allProducts` → original API data
- `loading` → loading state
- `error` → error handling

---

# Search and Filter Functionality

Implemented using:

```js
react-hook-form
```

Users can filter products by:

- Title
- Category
- Price

Filtering logic:

```js
allProducts.filter(prodObj =>
   prodObj[obj.filter] == obj.category
)
```

---

# Form Validation

Validation handled using React Hook Form.

Example:

```js
register('category',{
   required:true,
   minLength:3
})
```

Validation errors are displayed dynamically.

---

# Dynamic Rendering using map()

Products are displayed dynamically using:

```js
products.map()
```

Example:

```js
products.map(productObj => (
   <div key={productObj.id}>
      <img src={productObj.image} />
      <p>{productObj.title}</p>
   </div>
))
```

This helps render product cards directly from API data.

---

# Product Details Page

When a product card is clicked:

```js
navigate('/product',{
   state:{product:productObj}
})
```

Data is received using:

```js
useLocation()
```

Displayed Details:

- Product Image
- Title
- Description
- Price
- Category

---

# Responsive Design

Tailwind CSS responsive classes used:

```js
grid-cols-1
sm:grid-cols-2
md:grid-cols-3
lg:grid-cols-4
```

Responsive layouts implemented for:

- Navbar
- Product grid
- Product details page

---

# Navigation

Used `NavLink` for active navigation styling.

Example:

```js
<NavLink
   to="/products"
   className={({isActive}) =>
      isActive ? "text-orange-400 bg-blue-400" : ""
   }
>
```

---

# Loading and Error Handling

Loading state:

```js
if(loading)
```

Error handling:

```js
if(error !== null)
```

Improves user experience during API calls.

---

# Key React Concepts Used

- Functional Components
- useState
- useEffect
- React Router
- useNavigate
- useLocation
- Conditional Rendering
- Form Handling
- Dynamic Rendering
- API Fetching

---

# Installation

## Clone Repository

```bash
git clone <repository-url>
```

## Install Dependencies

```bash
npm install
```

## Run Development Server

```bash
npm run dev
```

---

# Future Improvements

- Add Add-to-Cart functionality
- Add Pagination
- Add Authentication
- Add Sorting Options
- Add Debounced Search
- Add Dark Mode

---

# API Used

Fake Store API:

```txt
https://fakestoreapi.com/
```

---

# Conclusion

This project demonstrates:

- API integration in React
- Dynamic product rendering
- Search and filtering
- React Router navigation
- Form validation
- Responsive UI design

A great beginner-friendly project for learning modern React development.
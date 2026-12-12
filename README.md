# 🛍️ Product Explorer

A responsive React-based product browsing application where users can explore products, search by name, filter by category, view product details, and manage their shopping cart.

## 📌 Project Overview

Product Explorer is a frontend web application developed using React. It fetches product data from a public API and provides an interactive shopping experience.

## ✨ Features

- Display products from DummyJSON API.
- Search products by name.
- Filter products by category.
- Debounced search with a custom `useDebounce` hook (500ms).
- View individual product details.
- Add products to shopping cart.
- Increase and decrease product quantities.
- Remove products from cart.
- Calculate total cart price.
- Display cart item count in the navbar.
- Save cart data using Local Storage.
- Responsive and user-friendly interface.
- Loading and error handling.

## 🛠️ Technologies Used

- React.js
- JavaScript
- React Hooks (`useState`, `useEffect`)
- Context API
- `useReducer`
- React Router DOM
- CSS3
- DummyJSON API
- Local Storage
- Vite

## 📂 Project Structure

```text
product-explorer/
│
├── Screenshots/
│   ├── 01-Home-Page.png
│   ├── 02-Product-Details.png
│   ├── 03-Shopping-Cart.png
│   └── 04-Search-Filter.png
│
├── src/
│   ├── components/
│   │   └── Navbar.jsx
│   │
│   ├── context/
│   │   └── CartContext.jsx
│   │
│   ├── hooks/
│   │   └── useDebounce.js
│   │
│   ├── pages/
│   │   ├── ProductDetails.jsx
│   │   └── Cart.jsx
│   │
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
│
├── index.html
├── package.json
└── README.md
```

## 🚀 Installation and Setup

1. Clone the repository:

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

2. Open the project folder:

```bash
cd product-explorer
```

3. Install dependencies:

```bash
npm install
```

4. Start the development server:

```bash
npm run dev
```

5. Open the local URL shown in your terminal.

## 🌐 API Used

DummyJSON Products API:

https://dummyjson.com/products?limit=100

## 👩‍💻 Developer

**Anoosha Aman**

BS Software Engineering Student

GitHub: https://github.com/Anoosha128

---

*Developed as a React Product Explorer assignment.*

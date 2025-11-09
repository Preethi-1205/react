# Product Catalog Application

A React-based product catalog web application with filtering, sorting, pagination, and cart functionality.

## Features

- Product list with image, name, brand, price, rating, and stock badge
- Filters:
  - Brand (multi-select)
  - Price range (min-max)
- Sorting:
  - Price (ascending/descending)
  - Rating (descending)
- Pagination (8 items per page)
- Search by product name
- URL state management (filters/sort/search/page in query parameters)
- Shopping cart with localStorage persistence
- Responsive, mobile-first design
- Product detail page with "Add to Cart" functionality

## Getting Started

### Prerequisites

- Node.js v18+ and npm

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

### Development

Run the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Building for Production

Build the application:
```bash
npm run build
```

### Testing the Production Build

Preview the production build:
```bash
npm run preview
```

## Project Structure

```
├── public/
│   ├── data/
│   │   └── products.json   # Product data
│   └── images/            # Product images
├── src/
│   ├── components/        # Reusable components
│   │   ├── Cart.jsx
│   │   ├── Pagination.jsx
│   │   ├── ProductCard.jsx
│   │   └── ProductFilters.jsx
│   ├── features/         # Redux features/slices
│   │   ├── cart/
│   │   └── products/
│   ├── pages/           # Page components
│   │   ├── ProductList.jsx
│   │   └── ProductDetail.jsx
│   ├── store/          # Redux store configuration
│   ├── App.jsx         # Main application component
│   └── main.jsx       # Application entry point
└── package.json
```

## Technologies Used

- React
- Redux Toolkit
- React Router
- Tailwind CSS
- Vite

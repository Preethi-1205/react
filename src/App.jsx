import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { Provider, useSelector } from 'react-redux';
import { FaShoppingCart } from 'react-icons/fa';
import { store } from './store';
import ProductList from './pages/ProductList';
import ProductDetail from './pages/ProductDetail';
import Cart from './components/Cart';
import { selectCartItemsCount } from './features/cart/cartSlice';
import { CartProvider, useCart } from './context/CartContext';

function Layout() {
  const { isCartOpen, toggleCart } = useCart();
  const itemCount = useSelector(selectCartItemsCount);

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-blue-600 text-white shadow-md">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <Link to="/" className="text-2xl font-bold">
              Product Catalog
            </Link>
            <div className="relative">
              <button
                onClick={toggleCart}
                className="flex items-center space-x-1 bg-white rounded-full px-4 py-2 text-gray-700 hover:bg-gray-100"
              >
                <FaShoppingCart className="text-lg" />
                {itemCount > 0 && (
                  <span className="bg-blue-600 text-gray-700 rounded-full w-5 h-5 flex items-center justify-center text-xs">
                    {itemCount}
                  </span>
                )}
              </button>
              {isCartOpen && (
                <div className="absolute right-0 mt-2 w-96 z-50 bg-gray-800 rounded-lg shadow-xl">
                  <Cart />
                </div>
              )}
            </div>
          </div>
        </div>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<ProductList />} />
          <Route path="/products/:id" element={<ProductDetail />} />
        </Routes>
      </main>
    </div>
  );
}

function App() {
  return (
    <Provider store={store}>
      <Router>
        <CartProvider>
          <Layout />
        </CartProvider>
      </Router>
    </Provider>
  );
}

export default App;

import { FaStar, FaShoppingCart } from 'react-icons/fa';
import { useDispatch } from 'react-redux';
import { addToCart } from '../features/cart/cartSlice';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function ProductCard({ product }) {
  const dispatch = useDispatch();
  const { id, name, brand, price, rating, image, stock } = product;

  const { openCart } = useCart();
  
  const handleAddToCart = () => {
    dispatch(addToCart(product));
    openCart(); // Open the cart when adding an item
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      <Link to={`/products/${id}`}>
        <img 
          src={`/images/${image}`} 
          alt={name}
          className="w-full h-48 object-cover"
        />
      </Link>
      <div className="p-4">
        <Link to={`/products/${id}`}>
          <h2 className="text-lg font-semibold text-gray-800 mb-1">{name}</h2>
        </Link>
        <p className="text-sm text-gray-600 mb-2">{brand}</p>
        <div className="flex items-center justify-between mb-2">
          <span className="text-lg font-bold text-gray-900">${price.toFixed(2)}</span>
          <div className="flex items-center">
            <FaStar className="text-yellow-400 mr-1" />
            <span className="text-sm text-gray-600">{rating}</span>
          </div>
        </div>
        <div className="flex items-center justify-between">
          <span className={`text-sm ${stock > 0 ? 'text-green-600' : 'text-red-600'}`}>
            {stock > 0 ? `In Stock (${stock})` : 'Out of Stock'}
          </span>
          <button
            onClick={handleAddToCart}
            disabled={stock === 0}
            className={`flex items-center px-3 py-2 rounded ${
              stock > 0 
                ? 'bg-blue-600 hover:bg-blue-700 text-white' 
                : 'bg-gray-300 cursor-not-allowed text-gray-500'
            }`}
          >
            <FaShoppingCart className="mr-2" />
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
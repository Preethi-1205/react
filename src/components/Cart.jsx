import { FaShoppingCart, FaTrash } from 'react-icons/fa';
import { useSelector, useDispatch } from 'react-redux';
import { selectCart, selectCartTotal, removeFromCart, updateQuantity } from '../features/cart/cartSlice';

export default function Cart() {
  const dispatch = useDispatch();
  const cartItems = useSelector(selectCart);
  const cartTotal = useSelector(selectCartTotal);

  const handleQuantityChange = (id, quantity) => {
    dispatch(updateQuantity({ id, quantity }));
  };

  const handleRemove = (id) => {
    dispatch(removeFromCart(id));
  };

  if (cartItems.length === 0) {
    return (
      <div className="text-center p-4">
        <FaShoppingCart className="mx-auto text-4xl text-gray-300 mb-2" />
        <p className="text-white">Your cart is empty</p>
      </div>
    );
  }

  return (
    <div className="bg-gray-800 rounded-lg shadow p-4">
      <h2 className="text-xl font-semibold mb-4 text-white">Shopping Cart</h2>
      <div className="space-y-4">
        {cartItems.map(item => (
          <div key={item.id} className="flex items-center justify-between border-b pb-4">
            <div className="flex items-center">
              <img
                src={`/images/${item.image}`}
                alt={item.name}
                className="w-16 h-16 object-cover rounded mr-4"
              />
              <div>
                <h3 className="font-medium text-white">{item.name}</h3>
                <p className="text-gray-300">${item.price.toFixed(2)}</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center">
                <button
                  onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                  className="px-2 py-1 border border-gray-600 text-white rounded-l hover:bg-gray-700"
                >
                  -
                </button>
                <span className="px-4 py-1 border-t border-b border-gray-600 text-white">
                  {item.quantity}
                </span>
                <button
                  onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                  className="px-2 py-1 border border-gray-600 text-white rounded-r hover:bg-gray-700"
                >
                  +
                </button>
              </div>
              <button
                onClick={() => handleRemove(item.id)}
                className="text-red-500 hover:text-red-700"
              >
                <FaTrash />
              </button>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-4 text-right">
        <p className="text-lg font-semibold text-white">
          Total: ${cartTotal.toFixed(2)}
        </p>
      </div>
    </div>
  );
}
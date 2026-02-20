import React from 'react';
import { motion } from 'framer-motion';
import * as FiIcons from 'react-icons/fi';
import SafeIcon from '../common/SafeIcon';
import { useCart } from '../context/CartContext';

const { FiMinus, FiPlus, FiTrash2 } = FiIcons;

const OrderSummary = ({ showEditOptions = false }) => {
  const { cart, updateQuantity, removeFromCart, getTotalPrice } = useCart();

  const deliveryFee = 40;
  const tax = Math.round(getTotalPrice() * 0.05);
  const finalTotal = getTotalPrice() + deliveryFee + tax;

  return (
    <div className="space-y-4">
      {/* Cart Items */}
      <div className="space-y-3">
        {cart.map((item) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="flex items-center space-x-4 p-3 bg-orange-50 rounded-lg"
          >
            <img
              src={item.image}
              alt={item.name}
              className="w-16 h-16 object-cover rounded-lg"
            />
            
            <div className="flex-1">
              <h4 className="font-semibold text-gray-800">{item.name}</h4>
              <p className="text-orange-600 font-medium">₹{item.price}</p>
            </div>

            {showEditOptions ? (
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  className="w-8 h-8 bg-white rounded-full flex items-center justify-center border border-gray-300 hover:bg-gray-50"
                >
                  <SafeIcon icon={FiMinus} size={14} />
                </button>
                <span className="w-8 text-center font-semibold">{item.quantity}</span>
                <button
                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  className="w-8 h-8 bg-white rounded-full flex items-center justify-center border border-gray-300 hover:bg-gray-50"
                >
                  <SafeIcon icon={FiPlus} size={14} />
                </button>
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="w-8 h-8 bg-red-100 text-red-600 rounded-full flex items-center justify-center hover:bg-red-200 ml-2"
                >
                  <SafeIcon icon={FiTrash2} size={14} />
                </button>
              </div>
            ) : (
              <div className="text-right">
                <div className="text-sm text-gray-600">Qty: {item.quantity}</div>
                <div className="font-semibold">₹{item.price * item.quantity}</div>
              </div>
            )}
          </motion.div>
        ))}
      </div>

      {/* Order Totals */}
      <div className="border-t border-gray-200 pt-4 space-y-2">
        <div className="flex justify-between text-gray-700">
          <span>Subtotal</span>
          <span>₹{getTotalPrice()}</span>
        </div>
        <div className="flex justify-between text-gray-700">
          <span>Delivery Fee</span>
          <span>₹{deliveryFee}</span>
        </div>
        <div className="flex justify-between text-gray-700">
          <span>Tax (5%)</span>
          <span>₹{tax}</span>
        </div>
        <div className="border-t border-gray-200 pt-2 flex justify-between text-lg font-bold text-gray-800">
          <span>Total</span>
          <span>₹{finalTotal}</span>
        </div>
      </div>
    </div>
  );
};

export default OrderSummary;
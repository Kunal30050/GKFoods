import React, { useState } from 'react';
import { motion } from 'framer-motion';
import * as FiIcons from 'react-icons/fi';
import SafeIcon from '../common/SafeIcon';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import OrderSummary from '../components/OrderSummary';
import DeliveryForm from '../components/DeliveryForm';

const { FiShoppingCart, FiCreditCard, FiTruck, FiCheck } = FiIcons;

const CheckoutPage = () => {
  const { cart, getTotalPrice, clearCart } = useCart();
  const { user } = useAuth();
  const [currentStep, setCurrentStep] = useState(1);
  const [orderData, setOrderData] = useState({
    deliveryInfo: null,
    paymentMethod: null
  });
  const [isOrderPlaced, setIsOrderPlaced] = useState(false);

  const steps = [
    { id: 1, title: 'Cart Review', icon: FiShoppingCart },
    { id: 2, title: 'Delivery Details', icon: FiTruck },
    { id: 3, title: 'Payment', icon: FiCreditCard },
    { id: 4, title: 'Confirmation', icon: FiCheck }
  ];

  const handlePlaceOrder = () => {
    // Simulate order placement
    setTimeout(() => {
      setIsOrderPlaced(true);
      setCurrentStep(4);
      clearCart();
    }, 1500);
  };

  if (cart.length === 0 && !isOrderPlaced) {
    return (
      <div className="min-h-screen bg-orange-50 py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-20"
          >
            <div className="text-8xl mb-6">🛒</div>
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Your cart is empty</h2>
            <p className="text-gray-600 mb-8">Add some delicious items to get started!</p>
            <a
              href="#/menu"
              className="btn-traditional text-white px-8 py-4 rounded-full font-semibold text-lg inline-block"
            >
              Browse Menu
            </a>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-orange-50 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Steps Indicator */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center justify-center space-x-4 mb-8">
            {steps.map((step, index) => (
              <div key={step.id} className="flex items-center">
                <div className={`flex items-center justify-center w-12 h-12 rounded-full ${
                  currentStep >= step.id 
                    ? 'bg-orange-600 text-white' 
                    : 'bg-gray-200 text-gray-600'
                }`}>
                  <SafeIcon icon={step.icon} />
                </div>
                <span className={`ml-2 font-medium ${
                  currentStep >= step.id ? 'text-orange-600' : 'text-gray-600'
                }`}>
                  {step.title}
                </span>
                {index < steps.length - 1 && (
                  <div className={`w-16 h-1 mx-4 ${
                    currentStep > step.id ? 'bg-orange-600' : 'bg-gray-200'
                  }`} />
                )}
              </div>
            ))}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {currentStep === 1 && (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-white rounded-xl shadow-lg p-6"
              >
                <h2 className="text-2xl font-bold mb-6">Review Your Cart</h2>
                <OrderSummary showEditOptions={true} />
                <div className="mt-6 flex justify-end">
                  <button
                    onClick={() => setCurrentStep(2)}
                    className="btn-traditional text-white px-8 py-3 rounded-lg font-semibold"
                  >
                    Proceed to Delivery
                  </button>
                </div>
              </motion.div>
            )}

            {currentStep === 2 && (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-white rounded-xl shadow-lg p-6"
              >
                <h2 className="text-2xl font-bold mb-6">Delivery Information</h2>
                <DeliveryForm 
                  onSubmit={(data) => {
                    setOrderData({...orderData, deliveryInfo: data});
                    setCurrentStep(3);
                  }}
                />
              </motion.div>
            )}

            {currentStep === 3 && (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-white rounded-xl shadow-lg p-6"
              >
                <h2 className="text-2xl font-bold mb-6">Payment Method</h2>
                <div className="space-y-4">
                  {[
                    { id: 'cod', name: 'Cash on Delivery', icon: '💵' },
                    { id: 'upi', name: 'UPI Payment', icon: '📱' },
                    { id: 'card', name: 'Credit/Debit Card', icon: '💳' }
                  ].map((method) => (
                    <label key={method.id} className="flex items-center p-4 border border-gray-200 rounded-lg cursor-pointer hover:bg-orange-50">
                      <input
                        type="radio"
                        name="paymentMethod"
                        value={method.id}
                        onChange={(e) => setOrderData({...orderData, paymentMethod: e.target.value})}
                        className="mr-4"
                      />
                      <span className="text-2xl mr-4">{method.icon}</span>
                      <span className="font-medium">{method.name}</span>
                    </label>
                  ))}
                </div>
                <div className="mt-6 flex justify-between">
                  <button
                    onClick={() => setCurrentStep(2)}
                    className="px-6 py-3 border border-gray-300 rounded-lg font-medium text-gray-700 hover:bg-gray-50"
                  >
                    Back
                  </button>
                  <button
                    onClick={handlePlaceOrder}
                    disabled={!orderData.paymentMethod}
                    className="btn-traditional text-white px-8 py-3 rounded-lg font-semibold disabled:opacity-50"
                  >
                    Place Order
                  </button>
                </div>
              </motion.div>
            )}

            {currentStep === 4 && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white rounded-xl shadow-lg p-8 text-center"
              >
                <div className="text-6xl mb-4">🎉</div>
                <h2 className="text-3xl font-bold text-green-600 mb-4">Order Placed Successfully!</h2>
                <p className="text-gray-600 mb-6">
                  Thank you for your order! We'll start preparing your delicious food right away.
                </p>
                <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
                  <p className="font-semibold text-green-800">Order ID: #SGF{Date.now()}</p>
                  <p className="text-green-700">Estimated delivery: 45-60 minutes</p>
                </div>
                <button
                  onClick={() => window.location.hash = '/menu'}
                  className="btn-traditional text-white px-8 py-3 rounded-lg font-semibold"
                >
                  Order More
                </button>
              </motion.div>
            )}
          </div>

          {/* Order Summary Sidebar */}
          {currentStep < 4 && (
            <div className="lg:col-span-1">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-white rounded-xl shadow-lg p-6 sticky top-24"
              >
                <h3 className="text-xl font-bold mb-4">Order Summary</h3>
                <OrderSummary showEditOptions={false} />
              </motion.div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
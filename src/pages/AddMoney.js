import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  FaArrowLeft, 
  FaPlus, 
  FaCreditCard, 
  FaLock,
  FaCheck,
  FaDollarSign
} from 'react-icons/fa';
import { useAuth } from '../contexts/AuthContext';
import toast from 'react-hot-toast';

const AddMoney = () => {
  const { user, updateUser } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    amount: '',
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    cardholderName: ''
  });
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(1); // 1: Amount, 2: Payment, 3: Success

  const handleChange = (e) => {
    let { name, value } = e.target;
    
    // Format card number
    if (name === 'cardNumber') {
      value = value.replace(/\s/g, '').replace(/(.{4})/g, '$1 ').trim();
      if (value.length > 19) value = value.substring(0, 19);
    }
    
    // Format expiry date
    if (name === 'expiryDate') {
      value = value.replace(/\D/g, '').replace(/(\d{2})(\d{2})/, '$1/$2');
      if (value.length > 5) value = value.substring(0, 5);
    }
    
    // Format CVV
    if (name === 'cvv') {
      value = value.replace(/\D/g, '');
      if (value.length > 4) value = value.substring(0, 4);
    }
    
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleAmountSubmit = (e) => {
    e.preventDefault();
    
    const amount = parseFloat(formData.amount);
    if (isNaN(amount) || amount <= 0) {
      toast.error('Please enter a valid amount');
      return;
    }
    
    if (amount > 10000) {
      toast.error('Maximum amount is $10,000 per transaction');
      return;
    }
    
    setStep(2);
  };

  const handlePaymentSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    // Simulate payment processing
    setTimeout(() => {
      try {
        const amount = parseFloat(formData.amount);
        
        // Create transaction record
        const transaction = {
          id: Date.now().toString(),
          type: 'add_money',
          amount: amount,
          method: 'Credit Card',
          cardLast4: formData.cardNumber.slice(-4),
          status: 'completed',
          createdAt: new Date().toISOString(),
          userId: user.id
        };

        // Save transaction
        const transactions = JSON.parse(localStorage.getItem('paypal_transactions') || '[]');
        transactions.unshift(transaction);
        localStorage.setItem('paypal_transactions', JSON.stringify(transactions));

        // Update user balance
        const newBalance = user.balance + amount;
        updateUser({ balance: newBalance });

        setStep(3);
        toast.success('Money added successfully!');
      } catch (error) {
        toast.error('Payment failed. Please try again.');
      } finally {
        setLoading(false);
      }
    }, 2000);
  };

  const resetForm = () => {
    setFormData({
      amount: '',
      cardNumber: '',
      expiryDate: '',
      cvv: '',
      cardholderName: ''
    });
    setStep(1);
  };

  const getCardType = (number) => {
    const cleanNumber = number.replace(/\s/g, '');
    if (cleanNumber.startsWith('4')) return 'Visa';
    if (cleanNumber.startsWith('5') || cleanNumber.startsWith('2')) return 'Mastercard';
    if (cleanNumber.startsWith('3')) return 'American Express';
    return 'Card';
  };

  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5 }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <Link
                to="/dashboard"
                className="flex items-center text-gray-600 hover:text-gray-900 transition-colors"
              >
                <FaArrowLeft className="h-5 w-5 mr-2" />
                Back to Dashboard
              </Link>
            </div>
            <div className="text-2xl font-bold text-paypal-blue">PayPal</div>
          </div>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-center">
            <div className="flex items-center">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                step >= 1 ? 'bg-paypal-blue text-white' : 'bg-gray-300 text-gray-600'
              }`}>
                1
              </div>
              <div className={`w-16 h-1 ${
                step >= 2 ? 'bg-paypal-blue' : 'bg-gray-300'
              }`}></div>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                step >= 2 ? 'bg-paypal-blue text-white' : 'bg-gray-300 text-gray-600'
              }`}>
                2
              </div>
              <div className={`w-16 h-1 ${
                step >= 3 ? 'bg-paypal-blue' : 'bg-gray-300'
              }`}></div>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                step >= 3 ? 'bg-paypal-blue text-white' : 'bg-gray-300 text-gray-600'
              }`}>
                3
              </div>
            </div>
          </div>
          <div className="flex justify-between mt-2 text-sm text-gray-600">
            <span>Amount</span>
            <span>Payment</span>
            <span>Complete</span>
          </div>
        </div>

        {/* Step 1: Amount */}
        {step === 1 && (
          <motion.div variants={fadeInUp} initial="initial" animate="animate">
            <div className="bg-white rounded-lg shadow-lg p-8">
              <div className="text-center mb-8">
                <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FaPlus className="h-8 w-8 text-white" />
                </div>
                <h1 className="text-3xl font-bold text-gray-900">Add Money</h1>
                <p className="text-gray-600 mt-2">
                  Add money to your PayPal balance using your credit or debit card
                </p>
              </div>

              <form onSubmit={handleAmountSubmit} className="space-y-6">
                <div>
                  <label htmlFor="amount" className="block text-sm font-medium text-gray-700 mb-2">
                    Amount to Add (USD)
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <FaDollarSign className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      type="number"
                      id="amount"
                      name="amount"
                      value={formData.amount}
                      onChange={handleChange}
                      required
                      min="1"
                      max="10000"
                      step="0.01"
                      className="block w-full pl-10 pr-3 py-4 text-2xl border border-gray-300 rounded-lg focus:ring-paypal-blue focus:border-paypal-blue text-center"
                      placeholder="0.00"
                    />
                  </div>
                  <p className="text-sm text-gray-500 mt-2 text-center">
                    Minimum: $1.00 • Maximum: $10,000.00
                  </p>
                </div>

                <div className="bg-blue-50 p-4 rounded-lg">
                  <h3 className="font-medium text-blue-900 mb-2">Quick amounts</h3>
                  <div className="grid grid-cols-4 gap-2">
                    {[25, 50, 100, 500].map(amount => (
                      <button
                        key={amount}
                        type="button"
                        onClick={() => setFormData(prev => ({ ...prev, amount: amount.toString() }))}
                        className="py-2 px-3 bg-white border border-blue-200 rounded-lg hover:bg-blue-100 transition-colors text-sm font-medium"
                      >
                        ${amount}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full btn-primary py-4 text-lg"
                >
                  Continue
                </button>
              </form>
            </div>
          </motion.div>
        )}

        {/* Step 2: Payment */}
        {step === 2 && (
          <motion.div variants={fadeInUp} initial="initial" animate="animate">
            <div className="bg-white rounded-lg shadow-lg p-8">
              <div className="text-center mb-8">
                <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FaCreditCard className="h-8 w-8 text-white" />
                </div>
                <h1 className="text-3xl font-bold text-gray-900">Payment Details</h1>
                <p className="text-gray-600 mt-2">
                  Adding ${parseFloat(formData.amount).toLocaleString()} to your PayPal balance
                </p>
              </div>

              <form onSubmit={handlePaymentSubmit} className="space-y-6">
                <div>
                  <label htmlFor="cardholderName" className="block text-sm font-medium text-gray-700 mb-2">
                    Cardholder Name
                  </label>
                  <input
                    type="text"
                    id="cardholderName"
                    name="cardholderName"
                    value={formData.cardholderName}
                    onChange={handleChange}
                    required
                    className="block w-full px-3 py-3 border border-gray-300 rounded-lg focus:ring-paypal-blue focus:border-paypal-blue"
                    placeholder="John Doe"
                  />
                </div>

                <div>
                  <label htmlFor="cardNumber" className="block text-sm font-medium text-gray-700 mb-2">
                    Card Number
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      id="cardNumber"
                      name="cardNumber"
                      value={formData.cardNumber}
                      onChange={handleChange}
                      required
                      className="block w-full px-3 py-3 pr-12 border border-gray-300 rounded-lg focus:ring-paypal-blue focus:border-paypal-blue"
                      placeholder="1234 5678 9012 3456"
                    />
                    <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
                      <FaCreditCard className="h-5 w-5 text-gray-400" />
                    </div>
                  </div>
                  {formData.cardNumber && (
                    <p className="text-sm text-gray-500 mt-1">
                      {getCardType(formData.cardNumber)}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="expiryDate" className="block text-sm font-medium text-gray-700 mb-2">
                      Expiry Date
                    </label>
                    <input
                      type="text"
                      id="expiryDate"
                      name="expiryDate"
                      value={formData.expiryDate}
                      onChange={handleChange}
                      required
                      className="block w-full px-3 py-3 border border-gray-300 rounded-lg focus:ring-paypal-blue focus:border-paypal-blue"
                      placeholder="MM/YY"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="cvv" className="block text-sm font-medium text-gray-700 mb-2">
                      CVV
                    </label>
                    <input
                      type="text"
                      id="cvv"
                      name="cvv"
                      value={formData.cvv}
                      onChange={handleChange}
                      required
                      className="block w-full px-3 py-3 border border-gray-300 rounded-lg focus:ring-paypal-blue focus:border-paypal-blue"
                      placeholder="123"
                    />
                  </div>
                </div>

                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="flex items-center mb-2">
                    <FaLock className="h-4 w-4 text-green-600 mr-2" />
                    <span className="text-sm font-medium text-gray-900">Secure Payment</span>
                  </div>
                  <p className="text-sm text-gray-600">
                    Your payment information is encrypted and secure. We never store your card details.
                  </p>
                </div>

                <div className="flex space-x-4">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="flex-1 btn-secondary py-3"
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    disabled={loading}
                    className="flex-1 btn-primary py-3"
                  >
                    {loading ? (
                      <div className="flex items-center justify-center">
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                        Processing...
                      </div>
                    ) : (
                      `Add $${parseFloat(formData.amount).toLocaleString()}`
                    )}
                  </button>
                </div>
              </form>
            </div>
          </motion.div>
        )}

        {/* Step 3: Success */}
        {step === 3 && (
          <motion.div variants={fadeInUp} initial="initial" animate="animate">
            <div className="bg-white rounded-lg shadow-lg p-8 text-center">
              <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <FaCheck className="h-8 w-8 text-white" />
              </div>
              <h1 className="text-3xl font-bold text-gray-900 mb-4">Money Added Successfully!</h1>
              <p className="text-gray-600 mb-8">
                ${parseFloat(formData.amount).toLocaleString()} has been added to your PayPal balance
              </p>

              <div className="bg-gray-50 rounded-lg p-6 mb-8">
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Amount Added:</span>
                    <span className="font-medium text-lg">${parseFloat(formData.amount).toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Payment Method:</span>
                    <span>•••• •••• •••• {formData.cardNumber.slice(-4)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">New Balance:</span>
                    <span className="font-medium text-green-600">
                      ${user.balance.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Date:</span>
                    <span>{new Date().toLocaleDateString()}</span>
                  </div>
                </div>
              </div>

              <div className="flex space-x-4">
                <button
                  onClick={resetForm}
                  className="flex-1 btn-secondary py-3"
                >
                  Add More Money
                </button>
                <Link
                  to="/dashboard"
                  className="flex-1 btn-primary py-3 text-center"
                >
                  Back to Dashboard
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default AddMoney;
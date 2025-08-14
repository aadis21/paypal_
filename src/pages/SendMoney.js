import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  FaArrowLeft, 
  FaPaperPlane, 
  FaUser, 
  FaDollarSign,
  FaCheck,
  FaExclamationTriangle
} from 'react-icons/fa';
import { useAuth } from '../contexts/AuthContext';
import toast from 'react-hot-toast';

const SendMoney = () => {
  const { user, updateUser } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    amount: '',
    note: ''
  });
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(1); // 1: Form, 2: Confirmation, 3: Success

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validation
    if (!formData.email || !formData.amount) {
      toast.error('Please fill in all required fields');
      return;
    }

    const amount = parseFloat(formData.amount);
    if (isNaN(amount) || amount <= 0) {
      toast.error('Please enter a valid amount');
      return;
    }

    if (amount > user.balance) {
      toast.error('Insufficient balance');
      return;
    }

    if (formData.email === user.email) {
      toast.error('You cannot send money to yourself');
      return;
    }

    setStep(2);
  };

  const confirmTransaction = () => {
    setLoading(true);

    try {
      const amount = parseFloat(formData.amount);
      
      // Create transaction
      const transaction = {
        id: Date.now().toString(),
        senderId: user.id,
        senderEmail: user.email,
        senderName: user.name,
        receiverEmail: formData.email,
        amount: amount,
        note: formData.note,
        status: 'completed',
        createdAt: new Date().toISOString()
      };

      // Save transaction
      const transactions = JSON.parse(localStorage.getItem('paypal_transactions') || '[]');
      transactions.unshift(transaction);
      localStorage.setItem('paypal_transactions', JSON.stringify(transactions));

      // Update user balance
      const newBalance = user.balance - amount;
      updateUser({ balance: newBalance });

      // Check if receiver exists and update their balance
      const users = JSON.parse(localStorage.getItem('paypal_users') || '[]');
      const receiverIndex = users.findIndex(u => u.email === formData.email);
      
      if (receiverIndex !== -1) {
        users[receiverIndex].balance = (users[receiverIndex].balance || 0) + amount;
        localStorage.setItem('paypal_users', JSON.stringify(users));
        transaction.receiverId = users[receiverIndex].id;
        transaction.receiverName = users[receiverIndex].name;
      }

      // Update transaction with receiver info
      transactions[0] = transaction;
      localStorage.setItem('paypal_transactions', JSON.stringify(transactions));

      setStep(3);
      toast.success('Money sent successfully!');
    } catch (error) {
      toast.error('Transaction failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({ email: '', amount: '', note: '' });
    setStep(1);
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
            <span>Enter Details</span>
            <span>Confirm</span>
            <span>Complete</span>
          </div>
        </div>

        {/* Step 1: Form */}
        {step === 1 && (
          <motion.div variants={fadeInUp} initial="initial" animate="animate">
            <div className="bg-white rounded-lg shadow-lg p-8">
              <div className="text-center mb-8">
                <div className="w-16 h-16 bg-paypal-blue rounded-full flex items-center justify-center mx-auto mb-4">
                  <FaPaperPlane className="h-8 w-8 text-white" />
                </div>
                <h1 className="text-3xl font-bold text-gray-900">Send Money</h1>
                <p className="text-gray-600 mt-2">
                  Send money to friends, family, or anyone with an email address
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    Recipient Email Address
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <FaUser className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-paypal-blue focus:border-paypal-blue sm:text-sm"
                      placeholder="Enter recipient's email"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="amount" className="block text-sm font-medium text-gray-700 mb-2">
                    Amount (USD)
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
                      min="0.01"
                      step="0.01"
                      max={user.balance}
                      className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-paypal-blue focus:border-paypal-blue sm:text-sm"
                      placeholder="0.00"
                    />
                  </div>
                  <p className="text-sm text-gray-500 mt-1">
                    Available balance: ${user.balance.toLocaleString()}
                  </p>
                </div>

                <div>
                  <label htmlFor="note" className="block text-sm font-medium text-gray-700 mb-2">
                    Note (Optional)
                  </label>
                  <textarea
                    id="note"
                    name="note"
                    value={formData.note}
                    onChange={handleChange}
                    rows={3}
                    className="block w-full px-3 py-3 border border-gray-300 rounded-lg focus:ring-paypal-blue focus:border-paypal-blue sm:text-sm"
                    placeholder="What's this for?"
                  />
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

        {/* Step 2: Confirmation */}
        {step === 2 && (
          <motion.div variants={fadeInUp} initial="initial" animate="animate">
            <div className="bg-white rounded-lg shadow-lg p-8">
              <div className="text-center mb-8">
                <div className="w-16 h-16 bg-yellow-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FaExclamationTriangle className="h-8 w-8 text-white" />
                </div>
                <h1 className="text-3xl font-bold text-gray-900">Confirm Transaction</h1>
                <p className="text-gray-600 mt-2">
                  Please review the details before sending
                </p>
              </div>

              <div className="bg-gray-50 rounded-lg p-6 mb-8">
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Sending to:</span>
                    <span className="font-medium">{formData.email}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Amount:</span>
                    <span className="font-medium text-lg">${parseFloat(formData.amount).toLocaleString()}</span>
                  </div>
                  {formData.note && (
                    <div className="flex justify-between">
                      <span className="text-gray-600">Note:</span>
                      <span className="font-medium">{formData.note}</span>
                    </div>
                  )}
                  <div className="border-t pt-4">
                    <div className="flex justify-between">
                      <span className="text-gray-600">New balance:</span>
                      <span className="font-medium">
                        ${(user.balance - parseFloat(formData.amount)).toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex space-x-4">
                <button
                  onClick={() => setStep(1)}
                  className="flex-1 btn-secondary py-3"
                >
                  Back
                </button>
                <button
                  onClick={confirmTransaction}
                  disabled={loading}
                  className="flex-1 btn-primary py-3"
                >
                  {loading ? (
                    <div className="flex items-center justify-center">
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      Sending...
                    </div>
                  ) : (
                    'Send Money'
                  )}
                </button>
              </div>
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
              <h1 className="text-3xl font-bold text-gray-900 mb-4">Money Sent Successfully!</h1>
              <p className="text-gray-600 mb-8">
                ${parseFloat(formData.amount).toLocaleString()} has been sent to {formData.email}
              </p>

              <div className="bg-gray-50 rounded-lg p-6 mb-8">
                <div className="space-y-3 text-left">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Transaction ID:</span>
                    <span className="font-mono text-sm">{Date.now()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Date:</span>
                    <span>{new Date().toLocaleDateString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Status:</span>
                    <span className="text-green-600 font-medium">Completed</span>
                  </div>
                </div>
              </div>

              <div className="flex space-x-4">
                <button
                  onClick={resetForm}
                  className="flex-1 btn-secondary py-3"
                >
                  Send Another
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

export default SendMoney;
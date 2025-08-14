import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  FaHome, 
  FaWallet, 
  FaPaperPlane, 
  FaPlus, 
  FaHistory, 
  FaUser, 
  FaSignOutAlt,
  FaBars,
  FaTimes,
  FaArrowUp,
  FaArrowDown,
  FaCreditCard
} from 'react-icons/fa';
import { useAuth } from '../contexts/AuthContext';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [transactions, setTransactions] = useState([]);
  const [stats, setStats] = useState({
    totalSent: 0,
    totalReceived: 0,
    lastTransaction: null
  });

  useEffect(() => {
    // Load transactions from localStorage
    const savedTransactions = JSON.parse(localStorage.getItem('paypal_transactions') || '[]');
    const userTransactions = savedTransactions.filter(
      t => t.senderId === user.id || t.receiverId === user.id
    );
    setTransactions(userTransactions.slice(0, 5)); // Show last 5 transactions

    // Calculate stats
    const sent = userTransactions
      .filter(t => t.senderId === user.id)
      .reduce((sum, t) => sum + t.amount, 0);
    
    const received = userTransactions
      .filter(t => t.receiverId === user.id)
      .reduce((sum, t) => sum + t.amount, 0);
    
    const lastTransaction = userTransactions.length > 0 ? userTransactions[0] : null;

    setStats({ totalSent: sent, totalReceived: received, lastTransaction });
  }, [user.id]);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const sidebarItems = [
    { icon: FaHome, label: 'Home', path: '/dashboard', active: true },
    { icon: FaWallet, label: 'Wallet', path: '/dashboard' },
    { icon: FaPaperPlane, label: 'Send Money', path: '/send-money' },
    { icon: FaPlus, label: 'Add Money', path: '/add-money' },
    { icon: FaHistory, label: 'Transactions', path: '/transactions' },
    { icon: FaUser, label: 'Profile', path: '/profile' },
  ];

  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5 }
  };

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <div className={`fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-lg transform ${
        sidebarOpen ? 'translate-x-0' : '-translate-x-full'
      } transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0`}>
        <div className="flex items-center justify-between h-16 px-6 border-b">
          <div className="text-2xl font-bold text-paypal-blue">PayPal</div>
          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden text-gray-500 hover:text-gray-700"
          >
            <FaTimes className="h-6 w-6" />
          </button>
        </div>
        
        <nav className="mt-6">
          {sidebarItems.map((item, index) => (
            <Link
              key={index}
              to={item.path}
              className={`flex items-center px-6 py-3 text-gray-700 hover:bg-blue-50 hover:text-paypal-blue transition-colors ${
                item.active ? 'bg-blue-50 text-paypal-blue border-r-2 border-paypal-blue' : ''
              }`}
            >
              <item.icon className="h-5 w-5 mr-3" />
              {item.label}
            </Link>
          ))}
        </nav>
        
        <div className="absolute bottom-0 w-full p-6">
          <button
            onClick={handleLogout}
            className="flex items-center w-full px-4 py-2 text-gray-700 hover:bg-red-50 hover:text-red-600 rounded-lg transition-colors"
          >
            <FaSignOutAlt className="h-5 w-5 mr-3" />
            Logout
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 lg:ml-0">
        {/* Top Bar */}
        <div className="bg-white shadow-sm border-b">
          <div className="flex items-center justify-between h-16 px-6">
            <div className="flex items-center">
              <button
                onClick={() => setSidebarOpen(true)}
                className="lg:hidden text-gray-500 hover:text-gray-700 mr-4"
              >
                <FaBars className="h-6 w-6" />
              </button>
              <h1 className="text-2xl font-semibold text-gray-900">
                Welcome back, {user?.name}!
              </h1>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <p className="text-sm text-gray-500">Current Balance</p>
                <p className="text-lg font-semibold text-green-600">
                  ${user?.balance?.toLocaleString() || '0'}
                </p>
              </div>
              <div className="w-10 h-10 bg-paypal-blue rounded-full flex items-center justify-center text-white font-semibold">
                {user?.name?.charAt(0).toUpperCase()}
              </div>
            </div>
          </div>
        </div>

        {/* Dashboard Content */}
        <motion.div 
          className="p-6"
          initial="initial"
          animate="animate"
          variants={staggerContainer}
        >
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <motion.div variants={fadeInUp} className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center">
                <div className="p-2 bg-green-100 rounded-lg">
                  <FaWallet className="h-6 w-6 text-green-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-500">Current Balance</p>
                  <p className="text-2xl font-semibold text-gray-900">
                    ${user?.balance?.toLocaleString() || '0'}
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div variants={fadeInUp} className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center">
                <div className="p-2 bg-red-100 rounded-lg">
                  <FaArrowUp className="h-6 w-6 text-red-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-500">Total Sent</p>
                  <p className="text-2xl font-semibold text-gray-900">
                    ${stats.totalSent.toLocaleString()}
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div variants={fadeInUp} className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <FaArrowDown className="h-6 w-6 text-blue-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-500">Total Received</p>
                  <p className="text-2xl font-semibold text-gray-900">
                    ${stats.totalReceived.toLocaleString()}
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div variants={fadeInUp} className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center">
                <div className="p-2 bg-purple-100 rounded-lg">
                  <FaHistory className="h-6 w-6 text-purple-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-500">Transactions</p>
                  <p className="text-2xl font-semibold text-gray-900">
                    {transactions.length}
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Quick Actions */}
          <motion.div variants={fadeInUp} className="bg-white rounded-lg shadow p-6 mb-8">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <Link
                to="/send-money"
                className="flex items-center justify-center p-4 bg-paypal-blue text-white rounded-lg hover:bg-paypal-dark-blue transition-colors"
              >
                <FaPaperPlane className="h-5 w-5 mr-2" />
                Send Money
              </Link>
              
              <Link
                to="/add-money"
                className="flex items-center justify-center p-4 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
              >
                <FaPlus className="h-5 w-5 mr-2" />
                Add Money
              </Link>
              
              <Link
                to="/transactions"
                className="flex items-center justify-center p-4 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
              >
                <FaHistory className="h-5 w-5 mr-2" />
                View Transactions
              </Link>
              
              <Link
                to="/profile"
                className="flex items-center justify-center p-4 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
              >
                <FaUser className="h-5 w-5 mr-2" />
                Edit Profile
              </Link>
            </div>
          </motion.div>

          {/* Recent Transactions */}
          <motion.div variants={fadeInUp} className="bg-white rounded-lg shadow">
            <div className="p-6 border-b">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-gray-900">Recent Transactions</h2>
                <Link
                  to="/transactions"
                  className="text-paypal-blue hover:text-paypal-dark-blue font-medium"
                >
                  View All
                </Link>
              </div>
            </div>
            
            <div className="p-6">
              {transactions.length > 0 ? (
                <div className="space-y-4">
                  {transactions.map((transaction, index) => (
                    <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div className="flex items-center">
                        <div className={`p-2 rounded-full ${
                          transaction.senderId === user.id ? 'bg-red-100' : 'bg-green-100'
                        }`}>
                          {transaction.senderId === user.id ? (
                            <FaArrowUp className="h-4 w-4 text-red-600" />
                          ) : (
                            <FaArrowDown className="h-4 w-4 text-green-600" />
                          )}
                        </div>
                        <div className="ml-3">
                          <p className="font-medium text-gray-900">
                            {transaction.senderId === user.id ? 'Sent to' : 'Received from'}
                          </p>
                          <p className="text-sm text-gray-500">
                            {transaction.senderId === user.id ? transaction.receiverEmail : transaction.senderEmail}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className={`font-semibold ${
                          transaction.senderId === user.id ? 'text-red-600' : 'text-green-600'
                        }`}>
                          {transaction.senderId === user.id ? '-' : '+'}${transaction.amount.toLocaleString()}
                        </p>
                        <p className="text-sm text-gray-500">
                          {new Date(transaction.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <FaCreditCard className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-500">No transactions yet</p>
                  <p className="text-sm text-gray-400 mt-1">
                    Start by sending or receiving money
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Sidebar Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        ></div>
      )}
    </div>
  );
};

export default Dashboard;
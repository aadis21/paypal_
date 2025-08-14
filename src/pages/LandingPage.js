import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  FaShieldAlt, 
  FaCreditCard, 
  FaMobile, 
  FaGlobe, 
  FaStar,
  FaChevronDown,
  FaApple,
  FaGooglePlay,
  FaArrowRight,
  FaFacebook,
  FaTwitter,
  FaInstagram
} from 'react-icons/fa';
import { useAuth } from '../contexts/AuthContext';

const LandingPage = () => {
  const { user } = useAuth();
  const [activeDropdown, setActiveDropdown] = useState(null);

  useEffect(() => {
    // Initialize AOS if you prefer AOS over Framer Motion
    // AOS.init({ duration: 1000 });
  }, []);

  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const handleDropdownToggle = (dropdown) => {
    setActiveDropdown(activeDropdown === dropdown ? null : dropdown);
  };

  const dropdownData = {
    personal: {
      title: 'PayPal for You',
      sections: [
        {
          title: 'Shop and Buy',
          items: ['Shop with PayPal']
        }
      ],
      rightItems: [
        { title: 'How PayPal Works', icon: '📖' },
        { title: 'Get the App', icon: '📱' },
        { title: 'PayPal Buyer Protection', icon: '🛡️' }
      ]
    },
    business: {
      title: 'PayPal for Business',
      sections: [
        {
          title: 'Accept Payments',
          items: ['Online Checkout', 'No Code Checkout', 'Invoicing', 'Recurring Payments', 'Checkout Integration']
        },
        {
          title: 'Business Operations',
          items: ['Risk Management', 'Dispute Management', 'Reporting Tools', 'Platforms & Marketplaces']
        },
        {
          title: 'Resources',
          items: ['Business Resource Center']
        }
      ],
      rightItems: [
        { title: 'Contact Sales', icon: '📞' },
        { title: 'Get Started', icon: '🚀' },
        { title: 'Fees', icon: '💰' }
      ]
    },
    enterprise: {
      title: 'PayPal for Enterprise',
      sections: [
        {
          title: 'Payments',
          items: ['Marketplaces & Partners', 'Platforms & Solutions', 'Accept PayPal', 'Make Payments']
        },
        {
          title: 'Risks & Operations',
          items: ['Manage Risk', 'Accelerate Growth', 'Streamline Operation']
        }
      ]
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="bg-white shadow-sm border-b relative z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Link to="/" className="flex items-center">
                <svg className="w-8 h-8 mr-2" viewBox="0 0 24 24" fill="#0070ba">
                  <path d="M7.076 21.337H2.47a.641.641 0 0 1-.633-.74L4.944.901C5.026.382 5.474 0 5.998 0h7.46c2.57 0 4.578.543 5.69 1.81 1.01 1.15 1.304 2.42 1.012 4.287-.023.143-.047.288-.077.437-.983 5.05-4.349 6.797-8.647 6.797h-2.19c-.524 0-.968.382-1.05.9l-1.12 7.106zm14.146-14.42a.641.641 0 0 1 .633.74l-3.107 19.696c-.082.519-.53.901-1.054.901h-4.606a.641.641 0 0 1-.633-.74l.905-5.751h2.666c4.298 0 7.664-1.747 8.647-6.797.03-.149.054-.294.077-.437.292-1.867-.002-3.137-1.012-4.287C22.654 9.543 20.646 9 18.076 9h-7.46c-.524 0-.972.382-1.054.901L8.657 14.42h4.606c.524 0 .968-.382 1.05-.9l.905-5.751c.082-.519.53-.901 1.054-.901h4.95z"/>
                </svg>
                <div className="text-2xl font-bold text-paypal-blue">PayPal</div>
              </Link>
            </div>
            
            <div className="hidden md:flex items-center space-x-8 relative">
              {/* Personal Dropdown */}
              <div className="relative">
                <button 
                  onClick={() => handleDropdownToggle('personal')}
                  className="flex items-center text-gray-700 hover:text-paypal-blue transition-colors font-medium"
                >
                  Personal <FaChevronDown className="ml-1 text-xs" />
                </button>
                {activeDropdown === 'personal' && (
                  <div className="absolute top-full left-0 mt-2 w-96 bg-white shadow-xl rounded-lg border z-50">
                    <div className="p-6">
                      <h3 className="text-lg font-semibold text-paypal-blue mb-4 flex items-center">
                        {dropdownData.personal.title} <FaArrowRight className="ml-2" />
                      </h3>
                      <div className="grid grid-cols-2 gap-6">
                        <div>
                          {dropdownData.personal.sections.map((section, idx) => (
                            <div key={idx} className="mb-4">
                              <h4 className="font-semibold text-gray-900 mb-2">{section.title}</h4>
                              <ul className="space-y-1">
                                {section.items.map((item, itemIdx) => (
                                  <li key={itemIdx}>
                                    <a href="#" className="text-gray-600 hover:text-paypal-blue text-sm">{item}</a>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                        <div>
                          {dropdownData.personal.rightItems.map((item, idx) => (
                            <div key={idx} className="flex items-center p-2 hover:bg-gray-50 rounded">
                              <span className="mr-3">{item.icon}</span>
                              <a href="#" className="text-gray-700 hover:text-paypal-blue font-medium flex items-center">
                                {item.title} <FaArrowRight className="ml-2 text-xs" />
                              </a>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Small Business Dropdown */}
              <div className="relative">
                <button 
                  onClick={() => handleDropdownToggle('business')}
                  className="flex items-center text-gray-700 hover:text-paypal-blue transition-colors font-medium"
                >
                  Small Business <FaChevronDown className="ml-1 text-xs" />
                </button>
                {activeDropdown === 'business' && (
                  <div className="absolute top-full left-0 mt-2 w-[600px] bg-white shadow-xl rounded-lg border z-50">
                    <div className="p-6">
                      <h3 className="text-lg font-semibold text-paypal-blue mb-4 flex items-center">
                        {dropdownData.business.title} <FaArrowRight className="ml-2" />
                      </h3>
                      <div className="grid grid-cols-4 gap-6">
                        <div className="col-span-3">
                          <div className="grid grid-cols-3 gap-6">
                            {dropdownData.business.sections.map((section, idx) => (
                              <div key={idx}>
                                <h4 className="font-semibold text-gray-900 mb-2">{section.title}</h4>
                                <ul className="space-y-1">
                                  {section.items.map((item, itemIdx) => (
                                    <li key={itemIdx}>
                                      <a href="#" className="text-gray-600 hover:text-paypal-blue text-sm">{item}</a>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            ))}
                          </div>
                        </div>
                        <div>
                          {dropdownData.business.rightItems.map((item, idx) => (
                            <div key={idx} className="flex items-center p-2 hover:bg-gray-50 rounded mb-2">
                              <span className="mr-3">{item.icon}</span>
                              <a href="#" className="text-gray-700 hover:text-paypal-blue font-medium flex items-center">
                                {item.title} <FaArrowRight className="ml-2 text-xs" />
                              </a>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Enterprise Dropdown */}
              <div className="relative">
                <button 
                  onClick={() => handleDropdownToggle('enterprise')}
                  className="flex items-center text-gray-700 hover:text-paypal-blue transition-colors font-medium"
                >
                  Enterprise <FaChevronDown className="ml-1 text-xs" />
                </button>
                {activeDropdown === 'enterprise' && (
                  <div className="absolute top-full left-0 mt-2 w-96 bg-white shadow-xl rounded-lg border z-50">
                    <div className="p-6">
                      <h3 className="text-lg font-semibold text-paypal-blue mb-4 flex items-center">
                        {dropdownData.enterprise.title} <FaArrowRight className="ml-2" />
                      </h3>
                      <div className="grid grid-cols-2 gap-6">
                        {dropdownData.enterprise.sections.map((section, idx) => (
                          <div key={idx}>
                            <h4 className="font-semibold text-gray-900 mb-2">{section.title}</h4>
                            <ul className="space-y-1">
                              {section.items.map((item, itemIdx) => (
                                <li key={itemIdx}>
                                  <a href="#" className="text-gray-600 hover:text-paypal-blue text-sm">{item}</a>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <a href="#" className="text-gray-700 hover:text-paypal-blue transition-colors font-medium">Partners</a>
              <a href="#" className="text-gray-700 hover:text-paypal-blue transition-colors font-medium">Useful Info</a>
            </div>

            <div className="flex items-center space-x-4">
              {user ? (
                <Link 
                  to={user.role === 'admin' ? '/admin/dashboard' : '/dashboard'}
                  className="btn-primary"
                >
                  Dashboard
                </Link>
              ) : (
                <>
                  <Link 
                    to="/login" 
                    className="text-paypal-blue hover:text-paypal-dark-blue font-medium transition-colors px-4 py-2 rounded-full border border-paypal-blue hover:bg-paypal-blue hover:text-white"
                  >
                    Log In
                  </Link>
                  <Link to="/signup" className="bg-paypal-blue hover:bg-paypal-dark-blue text-white font-medium px-6 py-2 rounded-full transition-colors">
                    Sign Up
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
        
        {/* Overlay to close dropdowns */}
        {activeDropdown && (
          <div 
            className="fixed inset-0 bg-black bg-opacity-20 z-40"
            onClick={() => setActiveDropdown(null)}
          />
        )}
      </nav>

      {/* Hero Section */}
      <motion.section 
        className="bg-gradient-to-br from-blue-50 to-white py-16"
        initial="initial"
        animate="animate"
        variants={staggerContainer}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div variants={fadeInUp}>
              <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
                The PayPal App
              </h1>
              <p className="text-2xl text-gray-700 mb-8 font-medium">
                Pay easy, fast, and secure.
              </p>
              <div className="mb-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-6">
                  Your way to pay, with PayPal
                </h2>
                <p className="text-lg text-gray-600 mb-6">
                  Showing page 1 of 2
                </p>
              </div>
              
              {/* App Download Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <button className="flex items-center bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition-colors">
                  <FaApple className="text-2xl mr-3" />
                  <div className="text-left">
                    <div className="text-xs">Download on the</div>
                    <div className="text-lg font-semibold">App Store</div>
                  </div>
                </button>
                <button className="flex items-center bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition-colors">
                  <FaGooglePlay className="text-2xl mr-3" />
                  <div className="text-left">
                    <div className="text-xs">Get it on</div>
                    <div className="text-lg font-semibold">Google Play</div>
                  </div>
                </button>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                {user ? (
                  <Link 
                    to={user.role === 'admin' ? '/admin/dashboard' : '/dashboard'}
                    className="bg-paypal-blue hover:bg-paypal-dark-blue text-white font-medium px-8 py-3 rounded-full transition-colors text-center"
                  >
                    Go to Dashboard
                  </Link>
                ) : (
                  <>
                    <Link to="/signup" className="bg-paypal-blue hover:bg-paypal-dark-blue text-white font-medium px-8 py-3 rounded-full transition-colors text-center">
                      Sign Up for Free
                    </Link>
                    <Link to="/login" className="border-2 border-paypal-blue text-paypal-blue hover:bg-paypal-blue hover:text-white font-medium px-8 py-3 rounded-full transition-colors text-center">
                      Log In
                    </Link>
                  </>
                )}
              </div>
            </motion.div>
            
            <motion.div 
              variants={fadeInUp}
              className="relative"
            >
              {/* Phone Mockup */}
              <div className="relative mx-auto w-80 h-96">
                <div className="bg-gray-900 rounded-3xl p-2 shadow-2xl">
                  <div className="bg-white rounded-2xl h-full p-6 overflow-hidden">
                    {/* Phone Screen Content */}
                    <div className="text-center mb-6">
                      <div className="w-12 h-12 bg-paypal-blue rounded-full mx-auto mb-4 flex items-center justify-center">
                        <svg className="w-6 h-6" viewBox="0 0 24 24" fill="white">
                          <path d="M7.076 21.337H2.47a.641.641 0 0 1-.633-.74L4.944.901C5.026.382 5.474 0 5.998 0h7.46c2.57 0 4.578.543 5.69 1.81 1.01 1.15 1.304 2.42 1.012 4.287-.023.143-.047.288-.077.437-.983 5.05-4.349 6.797-8.647 6.797h-2.19c-.524 0-.968.382-1.05.9l-1.12 7.106zm14.146-14.42a.641.641 0 0 1 .633.74l-3.107 19.696c-.082.519-.53.901-1.054.901h-4.606a.641.641 0 0 1-.633-.74l.905-5.751h2.666c4.298 0 7.664-1.747 8.647-6.797.03-.149.054-.294.077-.437.292-1.867-.002-3.137-1.012-4.287C22.654 9.543 20.646 9 18.076 9h-7.46c-.524 0-.972.382-1.054.901L8.657 14.42h4.606c.524 0 .968-.382 1.05-.9l.905-5.751c.082-.519.53-.901 1.054-.901h4.95z"/>
                        </svg>
                      </div>
                      <h3 className="text-lg font-semibold text-gray-900">PayPal Balance</h3>
                      <p className="text-3xl font-bold text-gray-900 mt-2">$2,847.50</p>
                    </div>
                    
                    <div className="space-y-3">
                      <button className="w-full bg-paypal-blue text-white py-3 rounded-lg font-medium">
                        Send
                      </button>
                      <button className="w-full border border-gray-300 text-gray-700 py-3 rounded-lg font-medium">
                        Request
                      </button>
                      <button className="w-full border border-gray-300 text-gray-700 py-3 rounded-lg font-medium">
                        More
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Features Section */}
      <motion.section 
        className="py-20 bg-white"
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
        variants={staggerContainer}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div variants={fadeInUp} className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Simplified online checkout
            </h2>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto">
              Shop with your PayPal account at millions of brands worldwide. Rest easy knowing PayPal Buyer Protection has your back while shopping.<sup>1</sup>
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <motion.div variants={fadeInUp} className="text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaCreditCard className="text-2xl text-paypal-blue" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Send payments your way</h3>
              <p className="text-gray-600">You can pay for goods and services conveniently, from shopping at local businesses to paying individuals for projects.</p>
            </motion.div>

            <motion.div variants={fadeInUp} className="text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaMobile className="text-2xl text-paypal-blue" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Get paid quickly with a link</h3>
              <p className="text-gray-600">Your personalized PayPal.Me link simplifies getting paid.</p>
            </motion.div>

            <motion.div variants={fadeInUp} className="text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaShieldAlt className="text-2xl text-paypal-blue" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Safe, private, secure</h3>
              <p className="text-gray-600">Your data is encrypted, keeping your sensitive financial info safe.</p>
            </motion.div>

            <motion.div variants={fadeInUp} className="text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaGlobe className="text-2xl text-paypal-blue" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Join the millions around the world who love PayPal</h3>
              <p className="text-gray-600">Spend, send, and manage your transactions with ease—all in one place. Download the app on your phone or sign up for free online.</p>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Discover More Section */}
      <motion.section 
        className="py-20 bg-gray-50"
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
        variants={fadeInUp}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Discover even more ways to PayPal
            </h2>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Create Invoice Card */}
            <div className="bg-white rounded-lg p-8 text-center shadow-sm hover:shadow-md transition-shadow">
              <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-gray-600" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6z"/>
                  <polyline points="14,2 14,8 20,8"/>
                  <line x1="16" y1="13" x2="8" y2="13"/>
                  <line x1="16" y1="17" x2="8" y2="17"/>
                  <polyline points="10,9 9,9 8,9"/>
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Create an invoice</h3>
              <p className="text-gray-600 mb-6">Customize, track and send invoices.</p>
              <button className="bg-black text-white px-8 py-3 rounded-full font-medium hover:bg-gray-800 transition-colors">
                Get Started
              </button>
            </div>
            
            {/* Create Profile Card */}
            <div className="bg-white rounded-lg p-8 text-center shadow-sm hover:shadow-md transition-shadow">
              <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-gray-600" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                  <circle cx="12" cy="7" r="4"/>
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Create your PayPal.Me profile</h3>
              <p className="text-gray-600 mb-6">Help your friends and customers know it's you they are paying.</p>
              <button className="bg-black text-white px-8 py-3 rounded-full font-medium hover:bg-gray-800 transition-colors">
                Create Profile
              </button>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Business CTA Section */}
      <motion.section 
        className="py-20 bg-paypal-blue text-white"
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
        variants={fadeInUp}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl lg:text-5xl font-bold mb-6">
                Grow your business with PayPal
              </h2>
              <p className="text-xl mb-8 opacity-90">
                Accept payments online, in person, or through invoices. PayPal's payment solutions grow with your business.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="bg-white text-paypal-blue px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors">
                  Get Started
                </button>
                <button className="border-2 border-white text-white px-8 py-3 rounded-full font-semibold hover:bg-white hover:text-paypal-blue transition-colors">
                  Learn More
                </button>
              </div>
            </div>
            <div className="relative">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8">
                <div className="grid grid-cols-2 gap-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold mb-2">200+</div>
                    <div className="text-sm opacity-80">Markets worldwide</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold mb-2">435M+</div>
                    <div className="text-sm opacity-80">Active accounts</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold mb-2">25+</div>
                    <div className="text-sm opacity-80">Currencies</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold mb-2">24/7</div>
                    <div className="text-sm opacity-80">Customer support</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Testimonials */}
      <motion.section 
        className="py-20 bg-white"
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
        variants={staggerContainer}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div variants={fadeInUp} className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Trusted by millions worldwide
            </h2>
            <p className="text-xl text-gray-600">
              See what our customers have to say about their PayPal experience.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            <motion.div variants={fadeInUp} className="bg-gray-50 p-8 rounded-2xl">
              <div className="flex items-center mb-4">
                <div className="flex text-yellow-400">
                  {[...Array(5)].map((_, i) => (
                    <FaStar key={i} className="w-5 h-5" />
                  ))}
                </div>
              </div>
              <p className="text-gray-700 mb-6 text-lg">
                "PayPal makes it so easy to send money to friends and family. The security features give me peace of mind when shopping online."
              </p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full mr-4 flex items-center justify-center text-white font-semibold">
                  SJ
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">Sarah Johnson</h4>
                  <p className="text-gray-500 text-sm">Small Business Owner</p>
                </div>
              </div>
            </motion.div>

            <motion.div variants={fadeInUp} className="bg-gray-50 p-8 rounded-2xl">
              <div className="flex items-center mb-4">
                <div className="flex text-yellow-400">
                  {[...Array(5)].map((_, i) => (
                    <FaStar key={i} className="w-5 h-5" />
                  ))}
                </div>
              </div>
              <p className="text-gray-700 mb-6 text-lg">
                "I've been using PayPal for my online business for years. It's reliable and my customers trust it completely."
              </p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-green-600 rounded-full mr-4 flex items-center justify-center text-white font-semibold">
                  MC
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">Michael Chen</h4>
                  <p className="text-gray-500 text-sm">E-commerce Entrepreneur</p>
                </div>
              </div>
            </motion.div>

            <motion.div variants={fadeInUp} className="bg-gray-50 p-8 rounded-2xl">
              <div className="flex items-center mb-4">
                <div className="flex text-yellow-400">
                  {[...Array(5)].map((_, i) => (
                    <FaStar key={i} className="w-5 h-5" />
                  ))}
                </div>
              </div>
              <p className="text-gray-700 mb-6 text-lg">
                "The mobile app is fantastic. I can manage all my transactions on the go with ease and security."
              </p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-purple-600 rounded-full mr-4 flex items-center justify-center text-white font-semibold">
                  ER
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">Emily Rodriguez</h4>
                  <p className="text-gray-500 text-sm">Freelance Designer</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-5 gap-8">
            <div>
              <h4 className="font-semibold mb-4 text-gray-300">PayPal</h4>
              <ul className="space-y-3 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">About</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Newsroom</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Jobs</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Investor Relations</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Values in Action</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-gray-300">Products & Services</h4>
              <ul className="space-y-3 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Send Money</a></li>
                <li><a href="#" className="hover:text-white transition-colors">PayPal.Me</a></li>
                <li><a href="#" className="hover:text-white transition-colors">PayPal Credit</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Gift Cards</a></li>
                <li><a href="#" className="hover:text-white transition-colors">PayPal Honey</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-gray-300">Resources</h4>
              <ul className="space-y-3 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Security Center</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Privacy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Accessibility</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-gray-300">Business</h4>
              <ul className="space-y-3 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Merchant Services</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Send Invoices</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Online Credit Application</a></li>
                <li><a href="#" className="hover:text-white transition-colors">PayPal Commerce Platform</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Partner Program</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-gray-300">Connect</h4>
              <div className="flex space-x-4 mb-6">
                 <a href="#" className="text-gray-400 hover:text-white transition-colors">
                   <FaFacebook className="text-2xl" />
                 </a>
                 <a href="#" className="text-gray-400 hover:text-white transition-colors">
                   <FaTwitter className="text-2xl" />
                 </a>
                 <a href="#" className="text-gray-400 hover:text-white transition-colors">
                   <FaInstagram className="text-2xl" />
                 </a>
               </div>
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <FaApple className="text-xl" />
                  <span className="text-sm text-gray-400">Download on the App Store</span>
                </div>
                <div className="flex items-center space-x-2">
                  <FaGooglePlay className="text-xl" />
                  <span className="text-sm text-gray-400">Get it on Google Play</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-12 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              <div className="flex flex-wrap items-center space-x-6 text-sm text-gray-400">
                <span>&copy; 1999-2024 PayPal, Inc. All rights reserved.</span>
                <a href="#" className="hover:text-white transition-colors">Privacy</a>
                <a href="#" className="hover:text-white transition-colors">Legal</a>
                <a href="#" className="hover:text-white transition-colors">Policy Updates</a>
                <a href="#" className="hover:text-white transition-colors">Worldwide</a>
              </div>
              <div className="text-sm text-gray-400">
                <span>PayPal Pte. Ltd. is licensed by the Monetary Authority of Singapore as a Major Payment Institution under the Payment Services Act 2019.</span>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
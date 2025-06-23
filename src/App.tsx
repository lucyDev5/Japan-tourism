import React, { useState } from 'react';
import { 
  Wifi, 
  Globe, 
  Shield, 
  Zap, 
  Star, 
  MapPin, 
  Clock, 
  Download,
  ShoppingCart,
  User,
  Menu,
  X,
  Check,
  Smartphone,
  Signal,
  Battery,
  Plane,
  Camera,
  Navigation,
  Heart,
  ChevronRight,
  Play,
  Award,
  Users,
  MessageCircle,
  ArrowRight,
  Package,
  CreditCard,
  Headphones,
  RefreshCw
} from 'lucide-react';

interface ESIMPlan {
  id: string;
  name: string;
  data: string;
  duration: string;
  price: number;
  originalPrice?: number;
  coverage: string[];
  features: string[];
  popular?: boolean;
  image: string;
  speed: string;
  activation: string;
}

interface Testimonial {
  id: string;
  name: string;
  location: string;
  rating: number;
  comment: string;
  avatar: string;
  verified: boolean;
}

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);
  const [cartItems, setCartItems] = useState<string[]>([]);

  const esimPlans: ESIMPlan[] = [
    {
      id: '1',
      name: 'Japan Explorer',
      data: '5GB',
      duration: '7 Days',
      price: 12.99,
      originalPrice: 19.99,
      coverage: ['Tokyo', 'Osaka', 'Kyoto', 'Hiroshima', 'Nara'],
      features: ['4G/5G Speed', 'Instant Activation', 'No Roaming Fees', 'Hotspot Sharing'],
      popular: true,
      image: 'https://images.pexels.com/photos/2506923/pexels-photo-2506923.jpeg?auto=compress&cs=tinysrgb&w=800',
      speed: 'Up to 100 Mbps',
      activation: 'Instant'
    },
    {
      id: '2',
      name: 'Japan Business',
      data: '10GB',
      duration: '14 Days',
      price: 24.99,
      originalPrice: 34.99,
      coverage: ['All Major Cities', 'Rural Areas', 'Bullet Train Routes'],
      features: ['5G Priority', 'Unlimited Calls', 'Business Support', 'VPN Compatible'],
      image: 'https://images.pexels.com/photos/1440476/pexels-photo-1440476.jpeg?auto=compress&cs=tinysrgb&w=800',
      speed: 'Up to 200 Mbps',
      activation: 'Instant'
    },
    {
      id: '3',
      name: 'Japan Unlimited',
      data: 'Unlimited',
      duration: '30 Days',
      price: 49.99,
      originalPrice: 69.99,
      coverage: ['Nationwide Coverage', 'Remote Areas', 'Islands'],
      features: ['True Unlimited', '5G Premium', '24/7 Support', 'Multi-Device'],
      image: 'https://images.pexels.com/photos/1440727/pexels-photo-1440727.jpeg?auto=compress&cs=tinysrgb&w=800',
      speed: 'Up to 300 Mbps',
      activation: 'Instant'
    },
    {
      id: '4',
      name: 'Japan Starter',
      data: '2GB',
      duration: '3 Days',
      price: 7.99,
      coverage: ['Tokyo Metropolitan', 'Osaka', 'Major Airports'],
      features: ['4G Speed', 'Quick Setup', 'Tourist Friendly'],
      image: 'https://images.pexels.com/photos/1440476/pexels-photo-1440476.jpeg?auto=compress&cs=tinysrgb&w=800',
      speed: 'Up to 50 Mbps',
      activation: 'Instant'
    }
  ];

  const testimonials: Testimonial[] = [
    {
      id: '1',
      name: 'Sarah Johnson',
      location: 'New York, USA',
      rating: 5,
      comment: 'Perfect for my 2-week Japan trip! Worked flawlessly in Tokyo, Kyoto, and even on the bullet trains. Setup was incredibly easy.',
      avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=100',
      verified: true
    },
    {
      id: '2',
      name: 'Marco Rodriguez',
      location: 'Barcelona, Spain',
      rating: 5,
      comment: 'Amazing speeds and coverage! Used it for business meetings in Tokyo and leisure in Osaka. Highly recommend for any Japan traveler.',
      avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=100',
      verified: true
    },
    {
      id: '3',
      name: 'Emma Chen',
      location: 'Sydney, Australia',
      rating: 5,
      comment: 'Best E-SIM service I\'ve used! No more expensive roaming charges. The unlimited plan was perfect for my month-long stay.',
      avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=100',
      verified: true
    }
  ];

  const addToCart = (planId: string) => {
    setCartItems([...cartItems, planId]);
    setSelectedPlan(planId);
  };

  const PlanCard = ({ plan }: { plan: ESIMPlan }) => (
    <div className={`relative bg-white rounded-2xl shadow-lg border-2 overflow-hidden transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 ${
      plan.popular ? 'border-red-500 ring-4 ring-red-100' : 'border-gray-200 hover:border-red-300'
    }`}>
      {plan.popular && (
        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10">
          <div className="bg-red-500 text-white px-6 py-2 rounded-full text-sm font-bold shadow-lg">
            Most Popular
          </div>
        </div>
      )}
      
      <div className="relative h-48 overflow-hidden">
        <img 
          src={plan.image} 
          alt={plan.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
        <div className="absolute bottom-4 left-4 text-white">
          <h3 className="text-xl font-bold">{plan.name}</h3>
          <p className="text-sm opacity-90">{plan.coverage.length} locations covered</p>
        </div>
        <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm rounded-lg p-2">
          <Wifi className="w-5 h-5 text-white" />
        </div>
      </div>

      <div className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <div className="flex items-baseline space-x-2">
              <span className="text-3xl font-bold text-gray-900">${plan.price}</span>
              {plan.originalPrice && (
                <span className="text-lg text-gray-500 line-through">${plan.originalPrice}</span>
              )}
            </div>
            <p className="text-sm text-gray-600">{plan.data} • {plan.duration}</p>
          </div>
          <div className="text-right">
            <div className="flex items-center space-x-1 text-yellow-400 mb-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-current" />
              ))}
            </div>
            <p className="text-xs text-gray-600">4.9/5 rating</p>
          </div>
        </div>

        <div className="space-y-3 mb-6">
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600">Speed:</span>
            <span className="font-medium">{plan.speed}</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600">Activation:</span>
            <span className="font-medium text-green-600">{plan.activation}</span>
          </div>
        </div>

        <div className="space-y-2 mb-6">
          {plan.features.slice(0, 3).map((feature, index) => (
            <div key={index} className="flex items-center space-x-2 text-sm">
              <Check className="w-4 h-4 text-green-500 flex-shrink-0" />
              <span className="text-gray-700">{feature}</span>
            </div>
          ))}
        </div>

        <button
          onClick={() => addToCart(plan.id)}
          className="w-full bg-gradient-to-r from-red-500 to-pink-500 text-white py-3 px-6 rounded-xl font-semibold hover:from-red-600 hover:to-pink-600 transition-all duration-200 flex items-center justify-center space-x-2 shadow-lg hover:shadow-xl"
        >
          <ShoppingCart className="w-4 h-4" />
          <span>Add to Cart</span>
        </button>
      </div>
    </div>
  );

  const TestimonialCard = ({ testimonial }: { testimonial: Testimonial }) => (
    <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100 hover:shadow-xl transition-shadow duration-300">
      <div className="flex items-center space-x-4 mb-4">
        <img 
          src={testimonial.avatar} 
          alt={testimonial.name}
          className="w-12 h-12 rounded-full object-cover"
        />
        <div>
          <div className="flex items-center space-x-2">
            <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
            {testimonial.verified && (
              <div className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs font-medium">
                Verified
              </div>
            )}
          </div>
          <p className="text-sm text-gray-600">{testimonial.location}</p>
        </div>
      </div>
      
      <div className="flex items-center space-x-1 mb-3">
        {[...Array(testimonial.rating)].map((_, i) => (
          <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
        ))}
      </div>
      
      <p className="text-gray-700 leading-relaxed">{testimonial.comment}</p>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-gradient-to-r from-red-500 to-pink-500 rounded-lg">
                <Wifi className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">JapanConnect</h1>
                <p className="text-sm text-gray-600">Premium E-SIM for Japan</p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              <a href="#plans" className="text-gray-700 hover:text-red-500 font-medium transition-colors">Plans</a>
              <a href="#coverage" className="text-gray-700 hover:text-red-500 font-medium transition-colors">Coverage</a>
              <a href="#support" className="text-gray-700 hover:text-red-500 font-medium transition-colors">Support</a>
              <div className="flex items-center space-x-4">
                <div className="relative">
                  <ShoppingCart className="w-5 h-5 text-gray-600" />
                  {cartItems.length > 0 && (
                    <div className="absolute -top-2 -right-2 w-5 h-5 bg-red-500 text-white rounded-full text-xs flex items-center justify-center">
                      {cartItems.length}
                    </div>
                  )}
                </div>
                <User className="w-5 h-5 text-gray-600" />
              </div>
            </nav>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-200">
            <div className="px-4 py-4 space-y-4">
              <a href="#plans" className="block text-gray-700 hover:text-red-500 font-medium">Plans</a>
              <a href="#coverage" className="block text-gray-700 hover:text-red-500 font-medium">Coverage</a>
              <a href="#support" className="block text-gray-700 hover:text-red-500 font-medium">Support</a>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-red-600 to-pink-600 overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.pexels.com/photos/2506923/pexels-photo-2506923.jpeg?auto=compress&cs=tinysrgb&w=1600" 
            alt="Japan cityscape" 
            className="w-full h-full object-cover opacity-20"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
                Stay Connected in 
                <span className="block text-yellow-300">Japan</span>
              </h1>
              <p className="text-xl text-red-100 mb-8 leading-relaxed">
                Premium E-SIM plans for tourists. Instant activation, nationwide coverage, 
                and blazing-fast 5G speeds. No more expensive roaming fees!
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <button className="bg-white text-red-600 px-8 py-4 rounded-xl font-bold hover:bg-red-50 transition-colors flex items-center justify-center space-x-2 shadow-lg">
                  <Download className="w-5 h-5" />
                  <span>Shop E-SIM Plans</span>
                </button>
                <button className="border-2 border-white text-white px-8 py-4 rounded-xl font-bold hover:bg-white hover:text-red-600 transition-colors flex items-center justify-center space-x-2">
                  <Play className="w-5 h-5" />
                  <span>How It Works</span>
                </button>
              </div>

              <div className="grid grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-white">50K+</div>
                  <div className="text-red-200 text-sm">Happy Travelers</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-white">99.9%</div>
                  <div className="text-red-200 text-sm">Network Uptime</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-white">24/7</div>
                  <div className="text-red-200 text-sm">Support</div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="relative z-10">
                <img 
                  src="https://images.pexels.com/photos/1440476/pexels-photo-1440476.jpeg?auto=compress&cs=tinysrgb&w=600" 
                  alt="Japan travel" 
                  className="rounded-2xl shadow-2xl"
                />
                <div className="absolute -bottom-6 -right-6 bg-white p-4 rounded-xl shadow-lg">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-green-100 rounded-lg">
                      <Signal className="w-5 h-5 text-green-600" />
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900">5G Connected</div>
                      <div className="text-sm text-gray-600">300 Mbps</div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute top-4 left-4 bg-white/20 backdrop-blur-sm p-3 rounded-xl">
                <MapPin className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Choose JapanConnect?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Experience Japan with seamless connectivity. Our E-SIM technology provides 
              instant activation and premium network access across the country.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Zap,
                title: 'Instant Activation',
                description: 'Get connected in seconds with QR code activation',
                image: 'https://images.pexels.com/photos/1440476/pexels-photo-1440476.jpeg?auto=compress&cs=tinysrgb&w=400'
              },
              {
                icon: Globe,
                title: 'Nationwide Coverage',
                description: 'From Tokyo to rural areas, stay connected everywhere',
                image: 'https://images.pexels.com/photos/2506923/pexels-photo-2506923.jpeg?auto=compress&cs=tinysrgb&w=400'
              },
              {
                icon: Shield,
                title: 'Secure & Reliable',
                description: 'Enterprise-grade security with 99.9% uptime',
                image: 'https://images.pexels.com/photos/1440727/pexels-photo-1440727.jpeg?auto=compress&cs=tinysrgb&w=400'
              },
              {
                icon: Headphones,
                title: '24/7 Support',
                description: 'Multilingual support team ready to help anytime',
                image: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=400'
              }
            ].map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div key={index} className="group">
                  <div className="relative overflow-hidden rounded-2xl mb-6 h-48">
                    <img 
                      src={feature.image} 
                      alt={feature.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                    <div className="absolute bottom-4 left-4">
                      <div className="p-3 bg-white/20 backdrop-blur-sm rounded-xl">
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Plans Section */}
      <section id="plans" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Choose Your Perfect Plan
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Flexible E-SIM plans designed for every type of Japan traveler. 
              From short city breaks to extended adventures.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {esimPlans.map((plan) => (
              <PlanCard key={plan.id} plan={plan} />
            ))}
          </div>

          <div className="text-center mt-12">
            <div className="inline-flex items-center space-x-4 bg-white rounded-xl p-6 shadow-lg">
              <div className="flex items-center space-x-2">
                <Award className="w-5 h-5 text-yellow-500" />
                <span className="font-medium">30-Day Money Back Guarantee</span>
              </div>
              <div className="w-px h-6 bg-gray-300"></div>
              <div className="flex items-center space-x-2">
                <RefreshCw className="w-5 h-5 text-green-500" />
                <span className="font-medium">Free Plan Changes</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Get Connected in 3 Simple Steps
            </h2>
            <p className="text-xl text-gray-600">
              Setting up your E-SIM is quick and easy. No physical SIM cards needed!
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: '1',
                title: 'Choose & Purchase',
                description: 'Select your perfect plan and complete secure checkout',
                icon: Package,
                image: 'https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?auto=compress&cs=tinysrgb&w=400'
              },
              {
                step: '2',
                title: 'Scan QR Code',
                description: 'Receive QR code via email and scan with your phone',
                icon: Smartphone,
                image: 'https://images.pexels.com/photos/4968391/pexels-photo-4968391.jpeg?auto=compress&cs=tinysrgb&w=400'
              },
              {
                step: '3',
                title: 'Stay Connected',
                description: 'Enjoy high-speed internet throughout your Japan journey',
                icon: Wifi,
                image: 'https://images.pexels.com/photos/1440727/pexels-photo-1440727.jpeg?auto=compress&cs=tinysrgb&w=400'
              }
            ].map((step, index) => {
              const Icon = step.icon;
              return (
                <div key={index} className="relative">
                  <div className="relative overflow-hidden rounded-2xl mb-6 h-64">
                    <img 
                      src={step.image} 
                      alt={step.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                    <div className="absolute top-4 left-4">
                      <div className="w-12 h-12 bg-red-500 text-white rounded-full flex items-center justify-center font-bold text-lg">
                        {step.step}
                      </div>
                    </div>
                    <div className="absolute bottom-4 left-4 right-4">
                      <div className="p-3 bg-white/20 backdrop-blur-sm rounded-xl">
                        <Icon className="w-6 h-6 text-white mb-2" />
                        <h3 className="text-lg font-bold text-white">{step.title}</h3>
                      </div>
                    </div>
                  </div>
                  <p className="text-gray-600 text-center">{step.description}</p>
                  
                  {index < 2 && (
                    <div className="hidden md:block absolute top-32 -right-4 z-10">
                      <ArrowRight className="w-8 h-8 text-red-500" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Coverage Map */}
      <section id="coverage" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Comprehensive Japan Coverage
              </h2>
              <p className="text-xl text-gray-600 mb-8">
                Our premium network covers all major cities, tourist destinations, 
                and transportation routes across Japan.
              </p>
              
              <div className="grid grid-cols-2 gap-6 mb-8">
                {[
                  { city: 'Tokyo', coverage: '100%', icon: '🏙️' },
                  { city: 'Osaka', coverage: '100%', icon: '🏯' },
                  { city: 'Kyoto', coverage: '100%', icon: '⛩️' },
                  { city: 'Hiroshima', coverage: '98%', icon: '🌸' }
                ].map((location, index) => (
                  <div key={index} className="bg-white p-4 rounded-xl shadow-sm">
                    <div className="flex items-center space-x-3">
                      <span className="text-2xl">{location.icon}</span>
                      <div>
                        <div className="font-semibold text-gray-900">{location.city}</div>
                        <div className="text-sm text-green-600">{location.coverage} Coverage</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span className="text-sm text-gray-600">5G Coverage</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                  <span className="text-sm text-gray-600">4G Coverage</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                  <span className="text-sm text-gray-600">Tourist Hotspots</span>
                </div>
              </div>
            </div>

            <div className="relative">
              <img 
                src="https://images.pexels.com/photos/2506923/pexels-photo-2506923.jpeg?auto=compress&cs=tinysrgb&w=800" 
                alt="Japan map coverage" 
                className="rounded-2xl shadow-2xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-2xl"></div>
              
              {/* Coverage indicators */}
              <div className="absolute top-1/4 left-1/3 w-4 h-4 bg-green-500 rounded-full animate-pulse shadow-lg"></div>
              <div className="absolute top-1/3 right-1/4 w-4 h-4 bg-green-500 rounded-full animate-pulse shadow-lg"></div>
              <div className="absolute bottom-1/3 left-1/4 w-4 h-4 bg-blue-500 rounded-full animate-pulse shadow-lg"></div>
              <div className="absolute bottom-1/4 right-1/3 w-4 h-4 bg-yellow-500 rounded-full animate-pulse shadow-lg"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Trusted by Travelers Worldwide
            </h2>
            <p className="text-xl text-gray-600">
              Join thousands of satisfied customers who chose JapanConnect for their Japan adventures
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <TestimonialCard key={testimonial.id} testimonial={testimonial} />
            ))}
          </div>

          <div className="text-center mt-12">
            <div className="inline-flex items-center space-x-8 bg-gray-50 rounded-2xl p-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-gray-900">4.9/5</div>
                <div className="text-sm text-gray-600">Average Rating</div>
                <div className="flex items-center justify-center space-x-1 mt-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                  ))}
                </div>
              </div>
              <div className="w-px h-12 bg-gray-300"></div>
              <div className="text-center">
                <div className="text-3xl font-bold text-gray-900">50K+</div>
                <div className="text-sm text-gray-600">Happy Customers</div>
              </div>
              <div className="w-px h-12 bg-gray-300"></div>
              <div className="text-center">
                <div className="text-3xl font-bold text-gray-900">99.9%</div>
                <div className="text-sm text-gray-600">Satisfaction Rate</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-red-600 to-pink-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready for Your Japan Adventure?
          </h2>
          <p className="text-xl text-red-100 mb-8">
            Get your E-SIM now and stay connected from the moment you land in Japan. 
            No more roaming fees, no more connectivity worries.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-red-600 px-8 py-4 rounded-xl font-bold hover:bg-red-50 transition-colors flex items-center justify-center space-x-2 shadow-lg">
              <ShoppingCart className="w-5 h-5" />
              <span>Shop E-SIM Plans</span>
            </button>
            <button className="border-2 border-white text-white px-8 py-4 rounded-xl font-bold hover:bg-white hover:text-red-600 transition-colors flex items-center justify-center space-x-2">
              <MessageCircle className="w-5 h-5" />
              <span>Contact Support</span>
            </button>
          </div>

          <div className="mt-8 text-red-200 text-sm">
            ✓ Instant delivery via email • ✓ 30-day money-back guarantee • ✓ 24/7 multilingual support
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <div className="p-2 bg-gradient-to-r from-red-500 to-pink-500 rounded-lg">
                  <Wifi className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold">JapanConnect</h3>
                  <p className="text-gray-400 text-sm">Premium E-SIM for Japan</p>
                </div>
              </div>
              <p className="text-gray-400 mb-4">
                Your trusted partner for seamless connectivity in Japan. 
                Experience the best of Japanese technology and hospitality.
              </p>
              <div className="flex space-x-4">
                <div className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center hover:bg-red-500 transition-colors cursor-pointer">
                  <span className="text-sm">f</span>
                </div>
                <div className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center hover:bg-red-500 transition-colors cursor-pointer">
                  <span className="text-sm">t</span>
                </div>
                <div className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center hover:bg-red-500 transition-colors cursor-pointer">
                  <span className="text-sm">in</span>
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Products</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">E-SIM Plans</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Business Solutions</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Group Packages</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Travel Insurance</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Device Compatibility</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Installation Guide</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © 2024 JapanConnect. All rights reserved. Powered by Airalo Network.
            </p>
            <div className="flex items-center space-x-6 mt-4 md:mt-0">
              <div className="flex items-center space-x-2 text-sm text-gray-400">
                <Shield className="w-4 h-4" />
                <span>SSL Secured</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-gray-400">
                <CreditCard className="w-4 h-4" />
                <span>Secure Payments</span>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
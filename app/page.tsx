'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { 
  Dumbbell, 
  Trophy, 
  Users, 
  Clock, 
  Star, 
  CheckCircle,
  ArrowRight,
  Menu,
  X,
  Instagram,
  Facebook,
  Twitter
} from 'lucide-react';
import { useState, useEffect } from 'react';

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const programs = [
    {
      title: 'Strength Training',
      description: 'Build muscle and increase power with our premium equipment and expert guidance.',
      image: 'https://images.pexels.com/photos/1552252/pexels-photo-1552252.jpeg?auto=compress&cs=tinysrgb&w=800',
      duration: '45-60 min'
    },
    {
      title: 'Elite Cardio',
      description: 'High-intensity cardiovascular workouts designed for maximum results.',
      image: 'https://images.pexels.com/photos/416778/pexels-photo-416778.jpeg?auto=compress&cs=tinysrgb&w=800',
      duration: '30-45 min'
    },
    {
      title: 'Yoga & Mindfulness',
      description: 'Find balance and flexibility in our serene, luxury studio environment.',
      image: 'https://images.pexels.com/photos/3822622/pexels-photo-3822622.jpeg?auto=compress&cs=tinysrgb&w=800',
      duration: '60-75 min'
    },
    {
      title: 'Personal Training',
      description: 'One-on-one sessions with certified trainers for personalized results.',
      image: 'https://images.pexels.com/photos/1954524/pexels-photo-1954524.jpeg?auto=compress&cs=tinysrgb&w=800',
      duration: '60 min'
    }
  ];

  const membershipPlans = [
    {
      name: 'Essential',
      price: 149,
      period: 'month',
      features: [
        'Access to all equipment',
        'Group fitness classes',
        'Locker room access',
        'Basic fitness assessment',
        'Mobile app access'
      ],
      popular: false
    },
    {
      name: 'Elite',
      price: 249,
      period: 'month',
      features: [
        'Everything in Essential',
        '4 personal training sessions',
        'Nutrition consultation',
        'Priority class booking',
        'Guest privileges (2/month)',
        'Recovery suite access'
      ],
      popular: true
    },
    {
      name: 'Platinum',
      price: 399,
      period: 'month',
      features: [
        'Everything in Elite',
        'Unlimited personal training',
        'Custom meal planning',
        'Private training suite',
        'Unlimited guest privileges',
        'Spa services included',
        'Concierge services'
      ],
      popular: false
    }
  ];

  const trainers = [
    {
      name: 'Marcus Chen',
      specialty: 'Strength & Conditioning',
      image: 'https://images.pexels.com/photos/1431282/pexels-photo-1431282.jpeg?auto=compress&cs=tinysrgb&w=400',
      experience: '8+ years'
    },
    {
      name: 'Sarah Williams',
      specialty: 'Yoga & Wellness',
      image: 'https://images.pexels.com/photos/3768916/pexels-photo-3768916.jpeg?auto=compress&cs=tinysrgb&w=400',
      experience: '6+ years'
    },
    {
      name: 'David Rodriguez',
      specialty: 'HIIT & Cardio',
      image: 'https://images.pexels.com/photos/1552106/pexels-photo-1552106.jpeg?auto=compress&cs=tinysrgb&w=400',
      experience: '7+ years'
    }
  ];

  const testimonials = [
    {
      name: 'Emily Johnson',
      role: 'Marketing Executive',
      content: 'Embody transformed not just my body, but my entire lifestyle. The luxury experience and professional trainers make every workout feel like a privilege.',
      rating: 5
    },
    {
      name: 'Michael Thompson',
      role: 'Entrepreneur',
      content: 'The attention to detail and personalized approach at Embody is unmatched. This isn\'t just a gym, it\'s a lifestyle upgrade.',
      rating: 5
    },
    {
      name: 'Lisa Chen',
      role: 'Doctor',
      content: 'As a healthcare professional, I appreciate Embody\'s scientific approach to fitness combined with luxury amenities that make working out a joy.',
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrollY > 50 ? 'bg-black/90 backdrop-blur-md' : 'bg-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="text-2xl font-bold">
              <span className="text-white">EMBODY</span>
              <span className="text-yellow-400">.</span>
            </div>
            
            {/* Desktop Navigation */}
            <div className="hidden md:flex space-x-8">
              <a href="#home" className="text-white hover:text-yellow-400 transition-colors">Home</a>
              <a href="#programs" className="text-white hover:text-yellow-400 transition-colors">Programs</a>
              <a href="#membership" className="text-white hover:text-yellow-400 transition-colors">Membership</a>
              <a href="#trainers" className="text-white hover:text-yellow-400 transition-colors">Trainers</a>
              <a href="#contact" className="text-white hover:text-yellow-400 transition-colors">Contact</a>
            </div>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden text-white"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-black/95 backdrop-blur-md">
            <div className="px-4 py-4 space-y-4">
              <a href="#home" className="block text-white hover:text-yellow-400 transition-colors">Home</a>
              <a href="#programs" className="block text-white hover:text-yellow-400 transition-colors">Programs</a>
              <a href="#membership" className="block text-white hover:text-yellow-400 transition-colors">Membership</a>
              <a href="#trainers" className="block text-white hover:text-yellow-400 transition-colors">Trainers</a>
              <a href="#contact" className="block text-white hover:text-yellow-400 transition-colors">Contact</a>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center justify-center">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: 'url(https://images.pexels.com/photos/1552252/pexels-photo-1552252.jpeg?auto=compress&cs=tinysrgb&w=1920)',
          }}
        >
          <div className="absolute inset-0 bg-black/70"></div>
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <div className="animate-fade-in">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              <span className="text-white">EMBODY</span>
              <br />
              <span className="text-yellow-400">EXCELLENCE</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Transform your body, elevate your mind, and embrace a lifestyle of luxury fitness.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button className="bg-yellow-400 hover:bg-yellow-500 text-black font-semibold px-8 py-3 text-lg transition-all duration-300 transform hover:scale-105">
                Start Your Journey
                <ArrowRight className="ml-2" size={20} />
              </Button>
              <Button variant="outline" className="border-white text-white hover:bg-white hover:text-black px-8 py-3 text-lg transition-all duration-300">
                Explore Programs
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gradient-to-r from-black to-gray-900">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="transform hover:scale-105 transition-transform duration-300">
              <div className="text-4xl md:text-5xl font-bold text-yellow-400 mb-2">500+</div>
              <div className="text-gray-300">Members</div>
            </div>
            <div className="transform hover:scale-105 transition-transform duration-300">
              <div className="text-4xl md:text-5xl font-bold text-yellow-400 mb-2">15+</div>
              <div className="text-gray-300">Programs</div>
            </div>
            <div className="transform hover:scale-105 transition-transform duration-300">
              <div className="text-4xl md:text-5xl font-bold text-yellow-400 mb-2">24/7</div>
              <div className="text-gray-300">Access</div>
            </div>
            <div className="transform hover:scale-105 transition-transform duration-300">
              <div className="text-4xl md:text-5xl font-bold text-yellow-400 mb-2">98%</div>
              <div className="text-gray-300">Satisfaction</div>
            </div>
          </div>
        </div>
      </section>

      {/* Programs Section */}
      <section id="programs" className="py-20 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="text-white">Premium</span> <span className="text-yellow-400">Programs</span>
            </h2>
            <p className="text-gray-300 text-lg max-w-2xl mx-auto">
              Discover our carefully curated fitness programs designed to deliver exceptional results in a luxury environment.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {programs.map((program, index) => (
              <Card key={index} className="bg-black border-gray-800 hover:border-yellow-400 transition-all duration-300 transform hover:-translate-y-2 group overflow-hidden">
                <div className="relative">
                  <img 
                    src={program.image} 
                    alt={program.title}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4">
                    <Badge className="bg-yellow-400 text-black font-semibold">
                      <Clock size={14} className="mr-1" />
                      {program.duration}
                    </Badge>
                  </div>
                </div>
                <CardContent className="p-6">
                  <h3 className="text-2xl font-bold text-white mb-3">{program.title}</h3>
                  <p className="text-gray-300 mb-4">{program.description}</p>
                  <Button className="bg-transparent border border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-black transition-all duration-300">
                    Learn More
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Membership Section */}
      <section id="membership" className="py-20 bg-black">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="text-white">Membership</span> <span className="text-yellow-400">Plans</span>
            </h2>
            <p className="text-gray-300 text-lg max-w-2xl mx-auto">
              Choose the perfect membership plan that aligns with your fitness goals and lifestyle preferences.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {membershipPlans.map((plan, index) => (
              <Card key={index} className={`relative bg-gray-900 border-2 transition-all duration-300 transform hover:-translate-y-2 ${
                plan.popular 
                  ? 'border-yellow-400 scale-105' 
                  : 'border-gray-800 hover:border-yellow-400'
              }`}>
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <Badge className="bg-yellow-400 text-black font-bold px-4 py-1">
                      MOST POPULAR
                    </Badge>
                  </div>
                )}
                <CardContent className="p-8 text-center">
                  <h3 className="text-2xl font-bold text-white mb-4">{plan.name}</h3>
                  <div className="mb-6">
                    <span className="text-5xl font-bold text-yellow-400">${plan.price}</span>
                    <span className="text-gray-300">/{plan.period}</span>
                  </div>
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center text-gray-300">
                        <CheckCircle className="text-yellow-400 mr-3 flex-shrink-0" size={16} />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button className={`w-full py-3 transition-all duration-300 ${
                    plan.popular
                      ? 'bg-yellow-400 hover:bg-yellow-500 text-black'
                      : 'bg-transparent border border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-black'
                  }`}>
                    Choose {plan.name}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Trainers Section */}
      <section id="trainers" className="py-20 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="text-white">Expert</span> <span className="text-yellow-400">Trainers</span>
            </h2>
            <p className="text-gray-300 text-lg max-w-2xl mx-auto">
              Meet our certified professional trainers who are dedicated to helping you achieve your fitness goals.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {trainers.map((trainer, index) => (
              <Card key={index} className="bg-black border-gray-800 hover:border-yellow-400 transition-all duration-300 transform hover:-translate-y-2 group overflow-hidden">
                <div className="relative">
                  <img 
                    src={trainer.image} 
                    alt={trainer.name}
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                  <div className="absolute bottom-4 left-4">
                    <Badge className="bg-yellow-400 text-black font-semibold">
                      {trainer.experience}
                    </Badge>
                  </div>
                </div>
                <CardContent className="p-6 text-center">
                  <h3 className="text-xl font-bold text-white mb-2">{trainer.name}</h3>
                  <p className="text-yellow-400 font-semibold mb-4">{trainer.specialty}</p>
                  <Button className="bg-transparent border border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-black transition-all duration-300">
                    Book Session
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-black">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="text-white">Member</span> <span className="text-yellow-400">Stories</span>
            </h2>
            <p className="text-gray-300 text-lg max-w-2xl mx-auto">
              Discover how Embody has transformed the lives of our valued members.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="bg-gray-900 border-gray-800 hover:border-yellow-400 transition-all duration-300 transform hover:-translate-y-2">
                <CardContent className="p-6">
                  <div className="flex mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="text-yellow-400 fill-current" size={20} />
                    ))}
                  </div>
                  <p className="text-gray-300 mb-6 italic">"{testimonial.content}"</p>
                  <div>
                    <h4 className="text-white font-bold">{testimonial.name}</h4>
                    <p className="text-yellow-400 text-sm">{testimonial.role}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gradient-to-br from-gray-900 to-black">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="text-white">Get</span> <span className="text-yellow-400">Started</span>
            </h2>
            <p className="text-gray-300 text-lg max-w-2xl mx-auto">
              Ready to begin your transformation? Contact us today and take the first step towards your premium fitness journey.
            </p>
          </div>

          <div className="max-w-2xl mx-auto">
            <Card className="bg-black border-gray-800">
              <CardContent className="p-8">
                <form className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-white font-semibold mb-2 block">First Name</label>
                      <Input className="bg-gray-900 border-gray-700 text-white focus:border-yellow-400" />
                    </div>
                    <div>
                      <label className="text-white font-semibold mb-2 block">Last Name</label>
                      <Input className="bg-gray-900 border-gray-700 text-white focus:border-yellow-400" />
                    </div>
                  </div>
                  <div>
                    <label className="text-white font-semibold mb-2 block">Email</label>
                    <Input type="email" className="bg-gray-900 border-gray-700 text-white focus:border-yellow-400" />
                  </div>
                  <div>
                    <label className="text-white font-semibold mb-2 block">Phone</label>
                    <Input className="bg-gray-900 border-gray-700 text-white focus:border-yellow-400" />
                  </div>
                  <div>
                    <label className="text-white font-semibold mb-2 block">Message</label>
                    <Textarea className="bg-gray-900 border-gray-700 text-white focus:border-yellow-400 min-h-[120px]" />
                  </div>
                  <Button className="w-full bg-yellow-400 hover:bg-yellow-500 text-black font-bold py-3 text-lg transition-all duration-300 transform hover:scale-105">
                    Send Message
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black py-12 border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="text-2xl font-bold mb-4">
                <span className="text-white">EMBODY</span>
                <span className="text-yellow-400">.</span>
              </div>
              <p className="text-gray-400 mb-4">
                Premium fitness experience designed for those who demand excellence.
              </p>
              <div className="flex space-x-4">
                <Instagram className="text-yellow-400 hover:text-white cursor-pointer transition-colors" size={24} />
                <Facebook className="text-yellow-400 hover:text-white cursor-pointer transition-colors" size={24} />
                <Twitter className="text-yellow-400 hover:text-white cursor-pointer transition-colors" size={24} />
              </div>
            </div>
            
            <div>
              <h4 className="text-white font-bold mb-4">Programs</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-yellow-400 transition-colors">Strength Training</a></li>
                <li><a href="#" className="hover:text-yellow-400 transition-colors">Elite Cardio</a></li>
                <li><a href="#" className="hover:text-yellow-400 transition-colors">Yoga & Mindfulness</a></li>
                <li><a href="#" className="hover:text-yellow-400 transition-colors">Personal Training</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-white font-bold mb-4">Membership</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-yellow-400 transition-colors">Essential</a></li>
                <li><a href="#" className="hover:text-yellow-400 transition-colors">Elite</a></li>
                <li><a href="#" className="hover:text-yellow-400 transition-colors">Platinum</a></li>
                <li><a href="#" className="hover:text-yellow-400 transition-colors">Corporate</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-white font-bold mb-4">Contact</h4>
              <ul className="space-y-2 text-gray-400">
                <li>123 Luxury Ave, City</li>
                <li>State 12345</li>
                <li>(555) 123-EMBODY</li>
                <li>hello@embody.com</li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2025 Embody. All rights reserved. | Privacy Policy | Terms of Service</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
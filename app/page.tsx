"use client"

import React, { useState, useEffect } from 'react';


import { 
  TreePine, 
  Sprout, 
  Globe, 
  Users, 
  Leaf, 
  Phone, 
  Mail, 
  MapPin, 
  Menu, 
  X, 
  ChevronRight,
  Award,
  Truck
} from 'lucide-react';

// --- Components ---





interface NavigationProps {
  activePage: string;
  setActivePage: React.Dispatch<React.SetStateAction<string>>;
  isMobileMenuOpen : boolean;
  setIsMobileMenuOpen: React.Dispatch<React.SetStateAction<boolean>>
}


interface HeroProps {
  setActivePage: React.Dispatch<React.SetStateAction<string>>;
}


interface FeatureCardProps {
  icon: React.ElementType;   // or: React.ComponentType<{ size?: number }>
  title: string;
  description: string;
}

interface ServiceCardProps {
  title: string;
  icon: React.ElementType;      
  points: string[];        
}




const Navigation = ({ activePage, setActivePage, isMobileMenuOpen, setIsMobileMenuOpen }: NavigationProps ) => {
  const navLinks = [
    { name: 'Home', id: 'home' },
    { name: 'About Us', id: 'about' },
    { name: 'Services', id: 'services' },
    { name: 'Contact', id: 'contact' },
  ];

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center">
            {/* Logo Section */}
            <div className="flex-shrink-0 flex items-center cursor-pointer" onClick={() => setActivePage('home')}>
              {/* Attempt to load the user's image, fallback to SVG if not found */}
              <div className="h-14 w-14 relative mr-3 overflow-hidden rounded-full border-2 border-[#5C4033]">
                <img 
                  src="Mesohlands.jpg" 
                  alt="Mesohlands Logo" 
                  className="h-full w-full object-cover"
                  onError={(e) => {
  const img = e.currentTarget as HTMLImageElement;
  img.style.display = 'none';

  const next = img.nextElementSibling as HTMLElement | null;
  if (next) next.style.display = 'flex';
}}

                />
                {/* Fallback Logo (SVG) */}
                <div className="absolute inset-0 bg-[#F5F5DC] hidden items-center justify-center text-[#2E8B57]" style={{ display: 'none' }}>
                  <TreePine size={32} strokeWidth={2.5} />
                </div>
                {/* Immediate fallback if img fails to load (script logic handles generic cases, but inline style ensures layout) */}
                <div className="absolute inset-0 bg-[#F5F5DC] -z-10 flex items-center justify-center text-[#2E8B57]">
                   <TreePine size={32} strokeWidth={2.5} />
                </div>
              </div>
              
              <div className="flex flex-col">
                <span className="font-serif font-bold text-xl tracking-tight text-[#3E2723]">MESOHLANDS</span>
                <span className="text-xs text-[#2E8B57] font-semibold tracking-widest uppercase">Enterprises</span>
              </div>
            </div>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => setActivePage(link.id)}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                  activePage === link.id
                    ? 'text-[#2E8B57] bg-green-50'
                    : 'text-gray-600 hover:text-[#2E8B57] hover:bg-green-50'
                }`}
              >
                {link.name}
              </button>
            ))}
            <button 
              onClick={() => setActivePage('contact')}
              className="bg-[#2E8B57] text-white px-5 py-2 rounded-full text-sm font-medium hover:bg-[#1a5232] transition-colors shadow-sm"
            >
              Get a Quote
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-[#2E8B57] focus:outline-none"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => {
                  setActivePage(link.id);
                  setIsMobileMenuOpen(false);
                }}
                className={`block w-full text-left px-3 py-2 rounded-md text-base font-medium ${
                  activePage === link.id
                    ? 'text-[#2E8B57] bg-green-50'
                    : 'text-gray-600 hover:text-[#2E8B57] hover:bg-green-50'
                }`}
              >
                {link.name}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

const Hero = ({ setActivePage }: HeroProps) => (
  <div className="relative bg-[#3E2723] overflow-hidden">
    <div className="absolute inset-0 opacity-40">
      {/* Abstract Pattern mimicking forest/leaves */}
      <svg className="h-full w-full text-[#2E8B57]" fill="currentColor" viewBox="0 0 100 100" preserveAspectRatio="none">
        <path d="M0 100 C 20 0 50 0 100 100 Z" fillOpacity="0.2" />
        <path d="M0 100 C 50 0 100 0 100 100 Z" fillOpacity="0.2" transform="translate(0, -20)" />
      </svg>
    </div>
    <div className="absolute inset-0 bg-gradient-to-r from-[#2a1c19] to-transparent"></div>
    
    <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
      <div className="md:w-2/3">
        <div className="inline-flex items-center px-3 py-1 rounded-full border border-green-500/30 bg-green-900/30 text-green-100 text-xs font-semibold uppercase tracking-wide mb-4">
          <Award size={14} className="mr-2" /> Registered Seed Merchant
        </div>
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-tight mb-6">
          Cultivating a Greener Future with <span className="text-[#4ADE80]">Quality Seeds</span>
        </h1>
        <p className="mt-4 text-xl text-gray-300 max-w-2xl mb-8 leading-relaxed">
          Specializing in the marketing, distribution, and sale of high-quality tree seeds 
         for forestry and environmental conservation.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <button 
            onClick={() => setActivePage('services')}
            className="px-8 py-3 bg-[#2E8B57] text-white font-bold rounded-lg hover:bg-[#236b42] transition-all transform hover:scale-105 shadow-lg flex items-center justify-center"
          >
            Explore Our Seeds
            <ChevronRight size={20} className="ml-2" />
          </button>
          <button 
            onClick={() => setActivePage('about')}
            className="px-8 py-3 bg-transparent border-2 border-white text-white font-bold rounded-lg hover:bg-white hover:text-[#3E2723] transition-all flex items-center justify-center"
          >
            Learn About Us
          </button>
        </div>
      </div>
    </div>
  </div>
);

const FeatureCard = ({ icon: Icon, title, description }:FeatureCardProps) => (
  <div className="bg-white p-6 rounded-xl shadow-md border-b-4 border-[#2E8B57] hover:shadow-xl transition-shadow duration-300 group">
    <div className="h-12 w-12 bg-green-50 rounded-full flex items-center justify-center mb-4 group-hover:bg-[#2E8B57] transition-colors duration-300">
      <Icon className="text-[#2E8B57] group-hover:text-white transition-colors duration-300" size={24} />
    </div>
    <h3 className="text-xl font-bold text-gray-900 mb-2">{title}</h3>
    <p className="text-gray-600 leading-relaxed">{description}</p>
  </div>
);

const Home = ({ setActivePage }: HeroProps) => (
  <div className="space-y-16 pb-16">
    <Hero setActivePage={setActivePage} />

    {/* Introduction Section */}
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center max-w-3xl mx-auto mb-12">
        <h2 className="text-3xl font-bold text-[#3E2723] mb-4">Supporting the Forestry Sector</h2>
        <p className="text-lg text-gray-600">
          We are dedicated to enhancing forestry productivity by providing a wide range of seeds that cater to the needs of environmental conservation. Our seeds are available and accessible to clients globally.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        <FeatureCard 
          icon={Sprout} 
          title="Seed Marketing" 
          description="Specialized marketing of Tree, Legume, and Bamboo seeds. We train networks to collect and process high-quality seeds." 
        />
        <FeatureCard 
          icon={Truck} 
          title="Distribution" 
          description="Efficient manual and digital distribution networks ensuring our products reach clients across all regions." 
        />
        <FeatureCard 
          icon={Leaf} 
          title="Extension Services" 
          description="Technical support, species site matching, and training on nursery establishment and seedling management." 
        />
      </div>
    </div>
  </div>
);

const About = () => (
  <div className="bg-[#F9FAFB] py-16">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="mb-16 text-center">
        <h2 className="text-base text-[#2E8B57] font-semibold tracking-wide uppercase">Who We Are</h2>
        <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl">
          Experts in Seed Science & Trade
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
        <div>
          <h3 className="text-2xl font-bold text-[#3E2723] mb-4">Leadership & Experience</h3>
          <p className="text-gray-600 mb-6 text-lg">
            Mesohlands Enterprises is led by an expert in seed science technology and trade with over <span className="font-bold text-[#2E8B57]">35 years of experience</span> in a government institution.
          </p>
          <p className="text-gray-600 text-lg">
            Our team is dedicated to advancing forestry productivity through the provision of high-quality tree seeds, serving a diverse clientele from smallholder farmers to international organizations.
          </p>
        </div>
        <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 relative overflow-hidden">
          <div className="absolute top-0 right-0 -mt-4 -mr-4 h-24 w-24 bg-[#2E8B57] opacity-10 rounded-full blur-xl"></div>
          <h4 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
            <Award className="mr-2 text-[#2E8B57]" /> Our Core Values
          </h4>
          <ul className="space-y-4">
            <li className="flex items-start">
              <div className="flex-shrink-0 h-6 w-6 rounded-full bg-green-100 flex items-center justify-center mt-1">
                <span className="text-[#2E8B57] font-bold text-xs">1</span>
              </div>
              <div className="ml-4">
                <p className="text-lg font-medium text-gray-900">Quality</p>
                <p className="text-gray-500">Ensuring seeds meet the highest international standards.</p>
              </div>
            </li>
            <li className="flex items-start">
              <div className="flex-shrink-0 h-6 w-6 rounded-full bg-green-100 flex items-center justify-center mt-1">
                <span className="text-[#2E8B57] font-bold text-xs">2</span>
              </div>
              <div className="ml-4">
                <p className="text-lg font-medium text-gray-900">Sustainability</p>
                <p className="text-gray-500">Promoting practices that protect the environment and conservation efforts.</p>
              </div>
            </li>
            <li className="flex items-start">
              <div className="flex-shrink-0 h-6 w-6 rounded-full bg-green-100 flex items-center justify-center mt-1">
                <span className="text-[#2E8B57] font-bold text-xs">3</span>
              </div>
              <div className="ml-4">
                <p className="text-lg font-medium text-gray-900">Customer Focus</p>
                <p className="text-gray-500">Committed to providing satisfactory and high-quality products.</p>
              </div>
            </li>
          </ul>
        </div>
      </div>

      {/* Mission & Vision Cards */}
      <div className="grid md:grid-cols-2 gap-8">
        <div className="bg-[#3E2723] rounded-xl p-8 text-white shadow-lg relative overflow-hidden">
           <div className="absolute top-0 right-0 p-8 opacity-10">
             <Globe size={100} />
           </div>
           <h3 className="text-2xl font-bold mb-4 z-10 relative">Our Mission</h3>
           <p className="text-gray-300 text-lg z-10 relative">
             To enhance forestry productivity and sustainability through provision of high-quality tree seeds.
           </p>
        </div>
        <div className="bg-[#2E8B57] rounded-xl p-8 text-white shadow-lg relative overflow-hidden">
           <div className="absolute top-0 right-0 p-8 opacity-10">
             <TreePine size={100} />
           </div>
           <h3 className="text-2xl font-bold mb-4 z-10 relative">Our Vision</h3>
           <p className="text-green-50 text-lg z-10 relative">
             To be a leading seed merchant recognized for marketing and distributing quality tree seeds hence contributing to global forestry.
           </p>
        </div>
      </div>
    </div>
  </div>
);

const ServiceCard = ({ title, icon: Icon, points }:ServiceCardProps) => (
  <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100">
    <div className="p-6 bg-[#2E8B57] text-white">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-bold">{title}</h3>
        <Icon size={28} className="opacity-80" />
      </div>
    </div>
    <div className="p-6">
      <ul className="space-y-3">
        {points.map((point:string, index:number) => (
          <li key={index} className="flex items-start text-gray-600">
            <ChevronRight className="flex-shrink-0 h-5 w-5 text-[#2E8B57] mt-0.5" />
            <span className="ml-2">{point}</span>
          </li>
        ))}
      </ul>
    </div>
  </div>
);

const Services = () => (
  <div className="bg-gray-50 py-16">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <h2 className="text-3xl font-bold text-[#3E2723]">Our Key Operations</h2>
        <p className="mt-4 text-xl text-gray-600">Comprehensive seed solutions for a greener planet</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <ServiceCard 
          title="Seed Marketing & Production" 
          icon={Sprout}
          points={[
            "Marketing of Tree seeds.",
            "Training individuals and groups on production.",
            "Seed collection, processing, and storage services.",
            "Contract farming for seed production."
          ]}
        />
        <ServiceCard 
          title="Global Distribution & Trade" 
          icon={Globe}
          points={[
            "Digital and manual distribution networks.",
            "Supply to clients across different regions.",
            "Import of seeds from reliable global sources.",
            "Export of seeds for international clients."
          ]}
        />
        <ServiceCard 
          title="Advisory & Extension" 
          icon={Users}
          points={[
            "Technical support for species site matching.",
            "Training on best planting practices.",
            "Seedling management guidance.",
            "Nursery establishment consultancy."
          ]}
        />
      </div>

      <div className="mt-16 bg-white p-8 rounded-2xl shadow-sm border border-gray-200">
        <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Our Clientele</h3>
        <div className="grid md:grid-cols-3 gap-6 text-center">
          <div className="p-4 bg-green-50 rounded-lg">
            <Users className="mx-auto h-8 w-8 text-[#2E8B57] mb-3" />
            <h4 className="font-semibold text-gray-900">Smallholder Farmers</h4>
          </div>
          <div className="p-4 bg-green-50 rounded-lg">
            <TreePine className="mx-auto h-8 w-8 text-[#2E8B57] mb-3" />
            <h4 className="font-semibold text-gray-900">NGOs & Forestry Enterprises</h4>
          </div>
          <div className="p-4 bg-green-50 rounded-lg">
            <Globe className="mx-auto h-8 w-8 text-[#2E8B57] mb-3" />
            <h4 className="font-semibold text-gray-900">International Organizations</h4>
          </div>
        </div>
      </div>
    </div>
  </div>
);

const Contact = () => (
  <div className="bg-white py-16">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <h2 className="text-3xl font-bold text-[#3E2723]">Get In Touch</h2>
        <p className="mt-4 text-lg text-gray-600">We'd love to hear from you. Reach out for quotes, advisory, or inquiries.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-12">
        <div className="bg-[#F9FAFB] rounded-2xl p-8 shadow-sm">
          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700">Full Name</label>
              <input type="text" id="name" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring-green-500 h-12 px-4 border" placeholder="John Doe" />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email Address</label>
              <input type="email" id="email" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring-green-500 h-12 px-4 border" placeholder="you@example.com" />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-gray-700">Message</label>
              <textarea id="message" rows={4}
               className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring-green-500 p-4 border" placeholder="How can we help you?"></textarea>
            </div>
            <button type="submit" className="w-full bg-[#2E8B57] text-white font-bold py-3 px-4 rounded-md hover:bg-[#257a4a] transition-colors shadow-md">
              Send Message
            </button>
          </form>
        </div>

        <div className="space-y-8 flex flex-col justify-center">
          <div className="flex items-start">
            <div className="flex-shrink-0">
              <div className="flex items-center justify-center h-12 w-12 rounded-full bg-green-100 text-[#2E8B57]">
                <MapPin size={24} />
              </div>
            </div>
            <div className="ml-4">
              <h4 className="text-lg font-bold text-gray-900">Physical Location</h4>
              <p className="mt-1 text-gray-600">
                KTDA Farmers Building, Along Moi Avenue<br />
                7th Floor, Suite 713<br />
                Nairobi, Kenya
              </p>
            </div>
          </div>

          <div className="flex items-start">
            <div className="flex-shrink-0">
              <div className="flex items-center justify-center h-12 w-12 rounded-full bg-green-100 text-[#2E8B57]">
                <Mail size={24} />
              </div>
            </div>
            <div className="ml-4">
              <h4 className="text-lg font-bold text-gray-900">Email & Post</h4>
              <p className="mt-1 text-gray-600">
                mesohands@gmail.com<br />
                P.O Box 51579, 00200 - City Square
              </p>
            </div>
          </div>

          <div className="bg-[#3E2723] rounded-xl p-6 text-white mt-8">
            <h4 className="font-bold text-lg mb-2">Office Hours</h4>
            <p className="text-gray-300">Mon - Fri: 8:00 AM - 5:00 PM</p>
            <p className="text-gray-300">Sat: 9:00 AM - 1:00 PM</p>
            <p className="text-gray-300">Sun: Closed</p>
          </div>
        </div>
      </div>
    </div>
  </div>
);

const Footer = ({ setActivePage }:HeroProps) => (
  <footer className="bg-[#1f1513] text-gray-300 pt-16 pb-8">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid md:grid-cols-4 gap-8 mb-12">
        <div className="col-span-1 md:col-span-1">
          <div className="flex items-center mb-4 text-white">
            <div className="h-10 w-10 bg-white rounded-full flex items-center justify-center text-[#2E8B57] mr-2">
                <TreePine size={24} />
            </div>
            <span className="font-bold text-xl tracking-tight">MESOHLANDS</span>
          </div>
          <p className="text-sm text-gray-400">
            Registered seed merchant specializing in high-quality seeds for all forestry purposes.
          </p>
        </div>
        
        <div>
          <h4 className="text-white font-bold mb-4 uppercase tracking-wider text-sm">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li><button onClick={() => setActivePage('home')} className="hover:text-[#4ADE80] transition-colors">Home</button></li>
            <li><button onClick={() => setActivePage('about')} className="hover:text-[#4ADE80] transition-colors">About Us</button></li>
            <li><button onClick={() => setActivePage('services')} className="hover:text-[#4ADE80] transition-colors">Services</button></li>
            <li><button onClick={() => setActivePage('contact')} className="hover:text-[#4ADE80] transition-colors">Contact</button></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-4 uppercase tracking-wider text-sm">Services</h4>
          <ul className="space-y-2 text-sm">
            <li className="text-gray-400">Seed Marketing</li>
            <li className="text-gray-400">Distribution</li>
            <li className="text-gray-400">Import & Export</li>
            <li className="text-gray-400">Advisory Services</li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-4 uppercase tracking-wider text-sm">Contact</h4>
          <ul className="space-y-2 text-sm">
            <li className="flex items-center"><MapPin size={14} className="mr-2" /> Moi Avenue, Nairobi</li>
            <li className="flex items-center"><Mail size={14} className="mr-2" /> mesohands@gmail.com</li>
          </ul>
        </div>
      </div>
      
      <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
        <p className="text-xs text-gray-500">
          &copy; {new Date().getFullYear()} Mesohlands Enterprises. All rights reserved.
        </p>
        <p className="text-xs text-gray-600 mt-2 md:mt-0">
          Designed for Forestry Excellence
        </p>
      </div>
    </div>
  </footer>
);

const App = () => {
  const [activePage, setActivePage] = useState('home');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Scroll to top when page changes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [activePage]);

  return (
    <div className="min-h-screen bg-white font-sans text-gray-900 selection:bg-green-100 selection:text-green-900">
      <Navigation 
        activePage={activePage} 
        setActivePage={setActivePage}
        isMobileMenuOpen={isMobileMenuOpen}
        setIsMobileMenuOpen={setIsMobileMenuOpen}
      />
      
      <main>
        {activePage === 'home' && <Home setActivePage={setActivePage} />}
        {activePage === 'about' && <About />}
        {activePage === 'services' && <Services />}
        {activePage === 'contact' && <Contact />}
      </main>

      <Footer setActivePage={setActivePage} />
    </div>
  );
};

export default App;
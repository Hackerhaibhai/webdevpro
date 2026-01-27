import { Layout, ShoppingCart, Smartphone, Globe, Code, Search, Zap, Shield, Trophy, Users, BarChart } from 'lucide-react';
import { Service, Project, PricingPlan, NavigationItem } from './types';

export const WHATSAPP_NUMBER = '7770992143';

export const NAVIGATION: NavigationItem[] = [
  { label: 'Home', path: '/' },
  { label: 'Services', path: '/services' },
  { label: 'Portfolio', path: '/portfolio' },
  { label: 'Pricing', path: '/pricing' },
  { label: 'Contact', path: '/contact' },
];

export const SERVICES: Service[] = [
  {
    id: 'web-design',
    title: 'High-Converting Web Design',
    description: 'Beautiful, premium designs psychologically crafted to turn visitors into paying customers.',
    icon: Layout,
    features: ['Modern UI/UX', 'Mobile-First', 'Conversion Focused', 'Brand Identity'],
    imageUrl: 'https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'ecommerce',
    title: 'Ecommerce Sales Engines',
    description: 'Powerful online stores that manage inventory, payments, and customers automatically.',
    icon: ShoppingCart,
    features: ['Secure Payments', 'Admin Dashboard', 'Sales Analytics', 'Auto-Invoicing'],
    imageUrl: 'https://images.unsplash.com/photo-1556742049-0cfed4f7a07d?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'seo',
    title: 'Google Ranking (SEO)',
    description: 'Get found by customers searching for your services. We dominate the search results.',
    icon: Search,
    features: ['#1 Ranking Strategy', 'Local SEO', 'Speed Optimization', 'Content Strategy'],
    imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'development',
    title: 'Custom Web Applications',
    description: 'Complex business problems solved with robust, scalable, and secure custom software.',
    icon: Code,
    features: ['React & Node.js', 'Cloud Hosting', 'API Integration', 'Secure Database'],
    imageUrl: 'https://images.unsplash.com/photo-1555099962-4199c345e5dd?auto=format&fit=crop&q=80&w=800'
  }
];

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'Luxe Fashion Store',
    category: 'Ecommerce • 200% Sales Boost',
    imageUrl: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&q=80&w=800',
    description: 'A premium fashion outlet that saw a 3x increase in mobile sales after our redesign.'
  },
  {
    id: '2',
    title: 'FinCorp Consultancy',
    category: 'Corporate • Lead Generation',
    imageUrl: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800',
    description: 'Professional corporate identity that established trust and automated appointment booking.'
  },
  {
    id: '3',
    title: 'FreshEats Delivery',
    category: 'Web App • Real-time Tracking',
    imageUrl: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&q=80&w=800',
    description: 'A lightning-fast food delivery platform handling 1000+ daily orders without a glitch.'
  },
  {
    id: '4',
    title: 'TechInsider Blog',
    category: 'Content • Ad Revenue',
    imageUrl: 'https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&q=80&w=800',
    description: 'SEO-optimized media platform that reached 50k monthly visitors in just 3 months.'
  }
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'basic',
    name: 'Business Starter',
    price: '$299',
    features: [
      '5 Page Professional Website',
      'Mobile Responsive Design',
      'Contact Form & Map',
      'Basic SEO Setup',
      'Hosting Setup Included',
      '1 Month Free Support'
    ]
  },
  {
    id: 'pro',
    name: 'Growth Business',
    price: '$599',
    recommended: true,
    features: [
      '10 Page Premium Website',
      'Custom UI/UX Design',
      'Advanced SEO (Rank Higher)',
      'Social Media Integration',
      'Speed Optimization (100/100)',
      'WhatsApp Chat Integration',
      '3 Months Premium Support'
    ]
  },
  {
    id: 'ecommerce',
    name: 'Ecommerce Empire',
    price: '$999',
    features: [
      'Unlimited Products Store',
      'Payment Gateway (Stripe/PayPal)',
      'Inventory Management System',
      'Customer Accounts & History',
      'Abandoned Cart Recovery',
      'Sales Analytics Dashboard',
      '6 Months Priority Support'
    ]
  }
];

export const TESTIMONIALS = [
  {
    name: "Sarah Johnson",
    role: "CEO, FashionHub",
    content: "Our sales doubled within a month of launching the new site. The design is absolutely stunning and the checkout is seamless.",
    stars: 5
  },
  {
    name: "Mark Thompson",
    role: "Director, TechCorp",
    content: "Professional, fast, and responsive. They understood our business needs perfectly. Highly recommended for corporate webs.",
    stars: 5
  },
  {
    name: "Anita Desai",
    role: "Founder, GreenEarth",
    content: "Best investment we made. The SEO optimization really works - we are now ranking #1 for our keywords!",
    stars: 5
  }
];

export const STATS = [
  { label: 'Projects Completed', value: '150+' },
  { label: 'Happy Clients', value: '100%' },
  { label: 'Years Experience', value: '7+' },
  { label: 'Support Available', value: '24/7' },
];
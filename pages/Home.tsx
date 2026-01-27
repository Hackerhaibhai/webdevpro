import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle, Star, Zap, Shield, Trophy, Users, Layout, Smartphone } from 'lucide-react';
import { WhatsAppButton } from '../components/WhatsAppButton';
import { SERVICES, PROJECTS, TESTIMONIALS, STATS } from '../constants';
import { SEO } from '../components/SEO';

export const Home: React.FC = () => {
  return (
    <>
      <SEO 
        title="Expert Website Developer | Ecommerce & Business Sites" 
        description="Hire a professional Website Developer. We build high-converting Ecommerce and Business websites. Fast turnaround, SEO included. Chat now!"
      />
      
      {/* Hero Section */}
      <section className="relative bg-white overflow-hidden">
        {/* Background blobs */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-[600px] h-[600px] bg-brand-50 rounded-full blur-3xl opacity-50 animate-pulse"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-[400px] h-[400px] bg-blue-50 rounded-full blur-3xl opacity-50"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-28 md:pt-32 md:pb-36 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 bg-brand-50 px-4 py-1.5 rounded-full border border-brand-100 mx-auto lg:mx-0">
                <span className="flex h-2.5 w-2.5 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-brand-500"></span>
                </span>
                <span className="text-xs font-bold text-brand-700 uppercase tracking-wide">Accepting New Projects</span>
              </div>
              
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-slate-900 leading-[1.1] tracking-tight">
                Websites That Turn <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-600 to-brand-400">Clicks Into Cash.</span>
              </h1>
              
              <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-medium">
                Stop losing customers to slow, outdated websites. We build premium, SEO-optimized digital experiences designed to grow your business revenue.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <WhatsAppButton text="Get a Free Quote" size="lg" className="w-full sm:w-auto shadow-xl shadow-brand-500/20" />
                <Link to="/portfolio" className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg font-bold border-2 border-slate-200 text-slate-700 hover:border-slate-900 hover:text-slate-900 transition-all bg-white">
                  View Our Work <ArrowRight className="w-5 h-5" />
                </Link>
              </div>

              <div className="pt-6 flex flex-wrap justify-center lg:justify-start gap-x-8 gap-y-4 text-sm font-semibold text-slate-500">
                <div className="flex items-center gap-2">
                  <Shield className="w-5 h-5 text-brand-500" /> 100% Secure
                </div>
                <div className="flex items-center gap-2">
                  <Zap className="w-5 h-5 text-brand-500" /> Super Fast Speed
                </div>
                <div className="flex items-center gap-2">
                  <Trophy className="w-5 h-5 text-brand-500" /> Award Winning Design
                </div>
              </div>
            </div>
            
            <div className="relative mx-auto lg:ml-auto w-full max-w-lg lg:max-w-none">
              <div className="relative rounded-2xl shadow-2xl bg-white p-2 border border-gray-100 transform rotate-2 hover:rotate-0 transition-all duration-700">
                <img 
                  src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=800" 
                  alt="Web Developer writing code on laptop" 
                  className="rounded-xl w-full h-auto object-cover"
                />
                {/* Floating Stats Card */}
                <div className="absolute -bottom-8 -left-8 bg-white p-4 rounded-xl shadow-xl border border-gray-50 flex items-center gap-4 animate-bounce-subtle hidden md:flex">
                   <div className="bg-green-100 p-3 rounded-full">
                     <Users className="w-6 h-6 text-green-600" />
                   </div>
                   <div>
                     <p className="text-xs text-gray-500 font-bold uppercase">Client Satisfaction</p>
                     <p className="text-xl font-black text-gray-900">100%</p>
                   </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-slate-900 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {STATS.map((stat, index) => (
              <div key={index} className="text-center">
                <p className="text-3xl md:text-4xl font-black text-white mb-1">{stat.value}</p>
                <p className="text-sm md:text-base text-slate-400 font-medium">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Value Proposition */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-sm font-bold text-brand-600 uppercase tracking-widest mb-3">Why Choose Us</h2>
            <h3 className="text-3xl md:text-5xl font-black text-slate-900 mb-6">We Don't Just Build Websites. We Build Business Assets.</h3>
            <p className="text-xl text-slate-600">Most developers just write code. We focus on design, speed, and psychology to help you sell more.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
             <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
               <div className="w-14 h-14 bg-blue-50 rounded-xl flex items-center justify-center mb-6">
                 <Layout className="w-7 h-7 text-blue-600" />
               </div>
               <h4 className="text-xl font-bold text-slate-900 mb-3">Premium Design</h4>
               <p className="text-slate-600">Stand out from competitors with a custom, high-end look that establishes instant trust with your customers.</p>
             </div>
             <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
               <div className="w-14 h-14 bg-green-50 rounded-xl flex items-center justify-center mb-6">
                 <Smartphone className="w-7 h-7 text-green-600" />
               </div>
               <h4 className="text-xl font-bold text-slate-900 mb-3">Mobile Dominance</h4>
               <p className="text-slate-600">80% of your customers are on mobile. We build mobile-first to ensure perfect performance on every device.</p>
             </div>
             <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
               <div className="w-14 h-14 bg-purple-50 rounded-xl flex items-center justify-center mb-6">
                 <Zap className="w-7 h-7 text-purple-600" />
               </div>
               <h4 className="text-xl font-bold text-slate-900 mb-3">Lightning Fast</h4>
               <p className="text-slate-600">Speed kills competition. Our sites load in under 2 seconds, boosting your Google ranking and user retention.</p>
             </div>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4">Our Core Services</h2>
              <p className="text-xl text-slate-600">Tailored digital solutions for every stage of your business growth.</p>
            </div>
            <Link to="/services" className="text-brand-600 font-bold flex items-center hover:gap-2 transition-all">
              View All Services <ArrowRight className="w-5 h-5 ml-1" />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {SERVICES.map((service) => (
              <div key={service.id} className="group bg-slate-50 p-6 rounded-2xl hover:bg-slate-900 hover:text-white transition-all duration-300 cursor-pointer">
                <service.icon className="w-10 h-10 text-brand-600 mb-6 group-hover:text-brand-400" />
                <h3 className="text-xl font-bold mb-2">{service.title}</h3>
                <p className="text-slate-500 text-sm mb-4 group-hover:text-slate-400 line-clamp-3">{service.description}</p>
                <span className="text-sm font-bold text-brand-600 group-hover:text-brand-400 flex items-center">
                  Order Now <ArrowRight className="w-4 h-4 ml-1" />
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 bg-brand-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
           <div className="text-center mb-16">
             <h2 className="text-3xl md:text-4xl font-black mb-6">Get Your Site in 3 Simple Steps</h2>
             <p className="text-brand-100 text-lg">No complex jargon. No headaches. Just results.</p>
           </div>

           <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
             {/* Connector Line */}
             <div className="hidden md:block absolute top-12 left-0 w-full h-1 bg-brand-800 -z-10"></div>

             <div className="text-center">
               <div className="w-24 h-24 bg-brand-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-xl border-4 border-brand-800">
                 <span className="text-4xl font-black">1</span>
               </div>
               <h3 className="text-xl font-bold mb-2">Discuss</h3>
               <p className="text-brand-100">Chat with us on WhatsApp to share your requirements and get a quote instantly.</p>
             </div>
             <div className="text-center">
               <div className="w-24 h-24 bg-brand-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-xl border-4 border-brand-800">
                 <span className="text-4xl font-black">2</span>
               </div>
               <h3 className="text-xl font-bold mb-2">Develop</h3>
               <p className="text-brand-100">We design and build your website, keeping you updated at every milestone.</p>
             </div>
             <div className="text-center">
               <div className="w-24 h-24 bg-white text-brand-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-xl border-4 border-brand-800">
                 <span className="text-4xl font-black">3</span>
               </div>
               <h3 className="text-xl font-bold mb-2">Launch</h3>
               <p className="text-brand-100">We go live! Your business is now open to the world 24/7/365.</p>
             </div>
           </div>

           <div className="text-center mt-16">
             <WhatsAppButton text="Start Step 1: Chat Now" className="bg-white text-brand-900 hover:bg-gray-100 border-none" size="lg" />
           </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4">Recent Success Stories</h2>
              <p className="text-lg text-slate-600">See how we've helped businesses just like yours.</p>
            </div>
            <Link to="/portfolio" className="hidden md:flex items-center gap-2 text-brand-600 font-bold hover:text-brand-700">
              View All Projects <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {PROJECTS.slice(0, 2).map((project) => (
              <div key={project.id} className="group relative rounded-2xl overflow-hidden shadow-lg bg-white border border-slate-100">
                <div className="aspect-w-16 aspect-h-9 overflow-hidden relative">
                  <div className="absolute inset-0 bg-slate-900/0 group-hover:bg-slate-900/60 transition-all duration-300 z-10 flex items-center justify-center">
                     <span className="opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 bg-white text-slate-900 px-6 py-3 rounded-full font-bold shadow-lg">View Details</span>
                  </div>
                  <img 
                    src={project.imageUrl} 
                    alt={project.title} 
                    className="w-full h-72 object-cover transform group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="p-8">
                  <span className="text-xs font-bold text-brand-600 uppercase tracking-wider mb-2 block">{project.category}</span>
                  <h3 className="text-2xl font-bold text-slate-900 mb-3">{project.title}</h3>
                  <p className="text-slate-600 mb-6">{project.description}</p>
                  <WhatsAppButton 
                    text="Get This Exact Design" 
                    message={`Hi, I loved the ${project.title} project. How much for something similar?`}
                    variant="outline" 
                    className="w-full justify-center"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="text-center mb-16">
             <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-6">What Our Clients Say</h2>
             <p className="text-xl text-slate-600">Real results from real business owners.</p>
           </div>
           
           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
             {TESTIMONIALS.map((t, i) => (
               <div key={i} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 relative">
                 <div className="flex gap-1 mb-4">
                   {[...Array(t.stars)].map((_, i) => <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />)}
                 </div>
                 <p className="text-slate-700 mb-6 italic">"{t.content}"</p>
                 <div className="flex items-center gap-3">
                   <div className="w-10 h-10 bg-brand-100 rounded-full flex items-center justify-center font-bold text-brand-700">
                     {t.name[0]}
                   </div>
                   <div>
                     <p className="font-bold text-slate-900 text-sm">{t.name}</p>
                     <p className="text-xs text-slate-500">{t.role}</p>
                   </div>
                 </div>
               </div>
             ))}
           </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 text-center relative z-10">
          <h2 className="text-4xl md:text-6xl font-black text-slate-900 mb-8 leading-tight">
            Ready to Dominate Your Market?
          </h2>
          <p className="text-xl md:text-2xl text-slate-600 mb-12 max-w-3xl mx-auto">
            Your competitors are already online. Don't let them take your customers. 
            Get a professional website today and start growing.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <WhatsAppButton text="Order Your Website Now" size="lg" className="text-lg px-10 py-5" />
            <Link to="/pricing" className="px-10 py-5 rounded-lg font-bold border-2 border-slate-200 text-slate-700 hover:border-slate-900 hover:bg-slate-50 transition-colors text-lg inline-flex items-center justify-center">
              See Pricing Plans
            </Link>
          </div>
          <p className="mt-8 text-sm text-slate-400">
            <span className="text-brand-600 font-bold">Risk Free:</span> Pay in milestones. 100% Satisfaction Guaranteed.
          </p>
        </div>
      </section>
    </>
  );
};
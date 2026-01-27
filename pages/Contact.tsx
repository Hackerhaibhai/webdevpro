import React from 'react';
import { Phone, Mail, MapPin, Clock, MessageSquare, Send } from 'lucide-react';
import { WhatsAppButton } from '../components/WhatsAppButton';
import { WHATSAPP_NUMBER } from '../constants';
import { SEO } from '../components/SEO';

export const Contact: React.FC = () => {
  return (
    <>
      <SEO 
        title="Contact Us | Start Your Project" 
        description="Contact us today for a free consultation. The fastest way to get your website project started is via WhatsApp."
      />

      <div className="bg-slate-50 py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
            
            <div className="order-2 lg:order-1">
              <span className="text-brand-600 font-bold tracking-wider uppercase text-sm mb-2 block">Get In Touch</span>
              <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-8">Let's Build Something Great Together</h1>
              <p className="text-xl text-slate-600 mb-12">
                Ready to take your business to the next level? We are online and ready to discuss your project.
              </p>
              
              <div className="space-y-8">
                <div className="flex items-start gap-6 group p-6 bg-white rounded-2xl shadow-sm border border-slate-100 hover:border-brand-500 transition-colors">
                  <div className="w-14 h-14 bg-brand-50 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                    <Phone className="w-7 h-7 text-brand-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 mb-1">WhatsApp & Phone</h3>
                    <p className="text-slate-500 mb-2">Fastest response time (usually 5 mins)</p>
                    <a href={`tel:${WHATSAPP_NUMBER}`} className="text-2xl font-black text-slate-900 hover:text-brand-600 transition-colors">
                      +91 {WHATSAPP_NUMBER}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-6 group p-6 bg-white rounded-2xl shadow-sm border border-slate-100 hover:border-brand-500 transition-colors">
                  <div className="w-14 h-14 bg-blue-50 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                    <Mail className="w-7 h-7 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 mb-1">Email Support</h3>
                    <p className="text-slate-500 mb-2">For detailed project briefs</p>
                    <a href="mailto:contact@webdevpro.com" className="text-xl font-bold text-slate-900 hover:text-brand-600 transition-colors break-all">
                      contact@webdevpro.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-6 p-6">
                  <div className="w-12 h-12 bg-slate-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Clock className="w-6 h-6 text-slate-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">Working Hours</h3>
                    <p className="text-slate-600">Mon - Sat: 9:00 AM - 8:00 PM</p>
                    <p className="text-slate-500 text-sm mt-1">Available for emergency support 24/7</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="order-1 lg:order-2 bg-white rounded-3xl p-8 md:p-12 shadow-2xl border border-slate-100 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-2 bg-brand-500"></div>
              
              <div className="text-center mb-10">
                 <div className="inline-block p-4 bg-brand-50 rounded-full mb-4 animate-pulse-slow">
                   <MessageSquare className="w-8 h-8 text-brand-600" />
                 </div>
                <h2 className="text-2xl font-black text-slate-900 mb-2">Instant Quote</h2>
                <p className="text-slate-600">Skip the forms. Chat directly with us.</p>
              </div>
              
              <div className="space-y-6">
                <WhatsAppButton 
                  text="Chat on WhatsApp Now" 
                  size="lg"
                  className="w-full justify-center py-5 text-lg shadow-xl shadow-brand-500/20"
                />
                
                <div className="relative flex py-2 items-center">
                  <div className="flex-grow border-t border-slate-200"></div>
                  <span className="flex-shrink-0 mx-4 text-slate-400 text-sm font-semibold uppercase tracking-wider">or send message</span>
                  <div className="flex-grow border-t border-slate-200"></div>
                </div>

                <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-1">Your Name</label>
                    <input type="text" className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition-all bg-slate-50 focus:bg-white" placeholder="John Doe" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-1">Phone / WhatsApp</label>
                    <input type="tel" className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition-all bg-slate-50 focus:bg-white" placeholder="+91 98765 43210" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-1">Project Details</label>
                    <textarea rows={3} className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition-all bg-slate-50 focus:bg-white" placeholder="I need a website for..."></textarea>
                  </div>
                  <button type="submit" className="w-full bg-slate-900 text-white font-bold py-4 rounded-lg hover:bg-slate-800 transition-all flex items-center justify-center gap-2 group">
                    Send Inquiry <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </form>
                <p className="text-xs text-center text-slate-400">We respect your privacy. No spam.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
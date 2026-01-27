import React from 'react';
import { CheckCircle, ArrowRight } from 'lucide-react';
import { WhatsAppButton } from '../components/WhatsAppButton';
import { SERVICES } from '../constants';
import { SEO } from '../components/SEO';

export const Services: React.FC = () => {
  return (
    <>
      <SEO 
        title="Web Design & Development Services" 
        description="Expert services in Custom Web Design, Ecommerce Development, and SEO. We build fast, secure, and beautiful websites."
      />

      <div className="bg-white py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h1 className="text-4xl md:text-6xl font-black text-slate-900 mb-8">World-Class Digital Services</h1>
            <p className="text-xl text-slate-600">
              We combine technical expertise with creative flair to deliver websites that not only look great but perform exceptionally well.
            </p>
          </div>

          <div className="space-y-24">
            {SERVICES.map((service, index) => (
              <div 
                key={service.id} 
                className={`flex flex-col lg:flex-row items-center gap-16 ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}
              >
                <div className="flex-1 space-y-8">
                  <div className="inline-flex items-center gap-2 px-4 py-2 bg-brand-50 rounded-lg text-brand-700 font-bold text-sm uppercase tracking-wider">
                    <service.icon className="w-4 h-4" /> Professional Service
                  </div>
                  
                  <h2 className="text-3xl md:text-5xl font-black text-slate-900 leading-tight">{service.title}</h2>
                  
                  <p className="text-lg text-slate-600 leading-relaxed border-l-4 border-brand-500 pl-6">
                    {service.description} We focus on creating a user-centric experience that converts visitors into loyal customers.
                  </p>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {service.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center gap-3 bg-slate-50 p-3 rounded-lg">
                        <CheckCircle className="w-5 h-5 text-brand-500 flex-shrink-0" />
                        <span className="text-slate-800 font-semibold">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-4 flex flex-col sm:flex-row gap-4">
                    <WhatsAppButton 
                      text={`Start ${service.title} Project`} 
                      message={`Hi, I'm interested in your ${service.title} service. Please provide a quote.`}
                      size="lg"
                    />
                  </div>
                </div>
                
                <div className="flex-1 w-full relative group">
                  <div className="absolute inset-0 bg-brand-600 rounded-3xl rotate-3 opacity-10 group-hover:rotate-6 transition-transform duration-500"></div>
                  <img 
                    src={service.imageUrl}
                    alt={service.title} 
                    className="w-full h-auto rounded-3xl shadow-2xl relative z-10 transform transition-transform duration-500 hover:-translate-y-2 object-cover aspect-[4/3]"
                  />
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-24 text-center">
            <h2 className="text-3xl font-black mb-8">Need something else?</h2>
            <WhatsAppButton text="Chat with an Expert" variant="outline" size="lg" />
          </div>
        </div>
      </div>
    </>
  );
};
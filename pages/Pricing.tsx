import React from 'react';
import { Check, Star, HelpCircle } from 'lucide-react';
import { WhatsAppButton } from '../components/WhatsAppButton';
import { PRICING_PLANS } from '../constants';
import { SEO } from '../components/SEO';

export const Pricing: React.FC = () => {
  return (
    <>
      <SEO 
        title="Website Development Pricing Packages" 
        description="Transparent and affordable pricing for Web Design. Choose from Business, Professional, or Ecommerce plans. No hidden fees."
      />

      <div className="bg-slate-50 py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-6">Simple, Transparent Pricing</h1>
            <p className="text-xl text-slate-600">
              High-quality web development shouldn't break the bank. Choose the plan that fits your growth stage.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
            {PRICING_PLANS.map((plan) => (
              <div 
                key={plan.id} 
                className={`relative bg-white rounded-2xl shadow-xl border-2 flex flex-col ${
                  plan.recommended 
                    ? 'border-brand-500 shadow-brand-500/20 scale-105 z-10' 
                    : 'border-transparent hover:border-brand-200'
                } transition-all duration-300`}
              >
                {plan.recommended && (
                  <div className="absolute -top-5 left-1/2 transform -translate-x-1/2 bg-brand-600 text-white px-6 py-1.5 rounded-full text-sm font-bold flex items-center gap-1 shadow-lg tracking-wide uppercase">
                    <Star className="w-4 h-4 fill-current" /> Most Popular
                  </div>
                )}
                
                <div className="p-8 pb-0">
                  <h3 className="text-xl font-bold text-slate-900 mb-2">{plan.name}</h3>
                  <div className="flex items-baseline mb-2">
                    <span className="text-5xl font-black text-slate-900 tracking-tight">{plan.price}</span>
                    <span className="text-slate-500 ml-2 font-medium">/one-time</span>
                  </div>
                  <p className="text-sm text-slate-500 mb-8">
                    {plan.id === 'ecommerce' ? 'Everything you need to sell online.' : plan.id === 'pro' ? 'Perfect for growing small businesses.' : 'Essential presence for startups.'}
                  </p>
                  <div className="w-full h-px bg-slate-100 mb-8"></div>
                </div>

                <div className="px-8 pb-8 flex-grow">
                  <ul className="space-y-4 mb-8">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <div className="bg-brand-100 rounded-full p-1 mt-0.5 flex-shrink-0">
                           <Check className="w-3 h-3 text-brand-600 stroke-[3px]" />
                        </div>
                        <span className="text-slate-700 font-medium">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-8 pt-0 mt-auto">
                  <WhatsAppButton 
                    text={plan.recommended ? "Start Now" : "Choose Plan"}
                    message={`Hi, I want to start with the ${plan.name} plan at ${plan.price}.`}
                    variant={plan.recommended ? 'primary' : 'outline'}
                    className="w-full justify-center py-4 text-base"
                  />
                  <p className="text-xs text-center text-slate-400 mt-4">No hidden fees. 50% advance to start.</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-20 bg-white rounded-3xl p-8 md:p-16 shadow-lg border border-slate-100 text-center">
            <div className="inline-block p-4 bg-blue-50 rounded-full mb-6">
               <HelpCircle className="w-8 h-8 text-blue-600" />
            </div>
            <h3 className="text-2xl md:text-3xl font-black text-slate-900 mb-4">Not sure which plan is right?</h3>
            <p className="text-lg text-slate-600 mb-8 max-w-2xl mx-auto">
              Every business is unique. We can create a custom package tailored specifically to your requirements and budget.
            </p>
            <WhatsAppButton text="Get a Custom Quote" size="lg" />
          </div>
        </div>
      </div>
    </>
  );
};
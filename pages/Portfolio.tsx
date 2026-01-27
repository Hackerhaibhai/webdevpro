import React from 'react';
import { WhatsAppButton } from '../components/WhatsAppButton';
import { PROJECTS } from '../constants';
import { SEO } from '../components/SEO';
import { ArrowUpRight } from 'lucide-react';

export const Portfolio: React.FC = () => {
  return (
    <>
      <SEO 
        title="Website Design Portfolio" 
        description="Browse our collection of high-performance websites. From ecommerce to corporate, see how we deliver excellence."
      />

      <div className="bg-slate-50 py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-20">
             <span className="text-brand-600 font-bold tracking-wider uppercase text-sm mb-2 block">Our Masterpieces</span>
            <h1 className="text-4xl md:text-6xl font-black text-slate-900 mb-6">Built for Success</h1>
            <p className="text-xl text-slate-600">
              We take pride in delivering pixel-perfect, high-converting websites. Here are some of our recent success stories.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {PROJECTS.map((project) => (
              <div key={project.id} className="group bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-slate-100 flex flex-col">
                <div className="relative overflow-hidden h-72 md:h-96 w-full cursor-pointer">
                  <div className="absolute inset-0 bg-slate-900/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center z-10 p-6 text-center backdrop-blur-sm">
                    <h3 className="text-white text-2xl font-bold mb-4">{project.title}</h3>
                    <WhatsAppButton 
                      text="I Want a Site Like This" 
                      message={`Hi, I really like the design of ${project.title}. Can you build something similar for me?`}
                      className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 shadow-xl"
                    />
                  </div>
                  <img 
                    src={project.imageUrl} 
                    alt={project.title} 
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                  />
                </div>
                
                <div className="p-8 flex flex-col flex-grow relative">
                  <div className="absolute -top-6 right-8 bg-brand-500 text-white p-3 rounded-xl shadow-lg group-hover:-translate-y-2 transition-transform duration-300">
                    <ArrowUpRight className="w-6 h-6" />
                  </div>
                  
                  <div className="mb-4">
                    <span className="inline-block px-3 py-1 bg-brand-50 text-brand-700 text-xs font-bold uppercase rounded-full mb-3">
                      {project.category.split('•')[0]}
                    </span>
                    <h2 className="text-2xl font-bold text-slate-900">{project.title}</h2>
                  </div>
                  
                  <p className="text-slate-600 mb-8 flex-grow leading-relaxed">{project.description}</p>
                  
                  <div className="pt-6 border-t border-slate-100">
                    <WhatsAppButton 
                      text="Get Quote for Similar Site" 
                      variant="outline"
                      message={`Hello, I am looking at the ${project.title} project in your portfolio and want a quote.`}
                      className="w-full justify-center"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-24 bg-slate-900 rounded-3xl p-10 md:p-20 text-center relative overflow-hidden">
             <div className="absolute top-0 right-0 w-64 h-64 bg-brand-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
             <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
             
             <div className="relative z-10">
                <h2 className="text-3xl md:text-5xl font-black text-white mb-6">Have a Unique Vision?</h2>
                <p className="text-xl text-slate-300 mb-10 max-w-2xl mx-auto">
                  We specialize in custom development. If you can dream it, we can build it. Let's discuss your custom requirements.
                </p>
                <WhatsAppButton text="Start Custom Project" size="lg" className="text-lg px-12" />
             </div>
          </div>
        </div>
      </div>
    </>
  );
};
"use client";

import React, { useState, useRef } from 'react';
import Link from 'next/link'; // Đã đổi từ react-router-dom sang next/link
import { Sparkles, Camera, MapPin, Star, Upload, ArrowRight, CheckCircle2, Instagram, Twitter, Linkedin, Heart, Search, Loader2 } from 'lucide-react';

// Lưu ý: Đảm bảo bạn đã copy folder services và file types.ts sang project mới thì 2 dòng này mới chạy
import { analyzeNailStyle } from '../services/geminiService';
import { AnalysisResult, LoadingState, WaitlistForm } from '../types';

export default function Home() {
  // State
  const [loadingState, setLoadingState] = useState<LoadingState>(LoadingState.IDLE);
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [waitlistForm, setWaitlistForm] = useState<WaitlistForm>({ email: '', role: 'customer' });
  const [subscribed, setSubscribed] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Handlers
  const handleImageUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Preview
    const reader = new FileReader();
    reader.onload = (e) => setUploadedImage(e.target?.result as string);
    reader.readAsDataURL(file);

    setLoadingState(LoadingState.ANALYZING);
    
    try {
      const result = await analyzeNailStyle(file);
      setAnalysisResult(result);
      setLoadingState(LoadingState.SUCCESS);
    } catch (error) {
      console.error(error);
      setLoadingState(LoadingState.ERROR);
    }
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call
    setTimeout(() => setSubscribed(true), 1000);
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 font-sans overflow-x-hidden selection:bg-yellow-500 selection:text-black">
      
      {/* Navigation */}
      <nav className="fixed w-full z-50 top-0 transition-all duration-300 bg-black/80 backdrop-blur-md border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-24">
           <Link href="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
              <span className="text-3xl font-serif italic font-bold bg-gradient-to-r from-yellow-200 via-yellow-400 to-yellow-200 bg-clip-text text-transparent">Maracafi</span>
              <span className="text-[10px] font-bold border border-yellow-500/50 text-yellow-400 px-2 py-0.5 rounded uppercase tracking-widest">Beta</span>
           </Link>
            <div className="hidden md:flex items-center space-x-10">
              <a href="#demo" className="text-sm font-medium text-neutral-400 hover:text-yellow-400 transition-colors uppercase tracking-wide">How it Works</a>
              <Link href="/salon-owner" className="text-sm font-medium text-neutral-400 hover:text-yellow-400 transition-colors uppercase tracking-wide">
                For Salons
              </Link>
              <button 
                onClick={() => document.getElementById('join-waitlist')?.scrollIntoView({ behavior: 'smooth' })}
                className="bg-yellow-500 text-black px-6 py-2.5 rounded-none border border-yellow-400 text-sm font-bold uppercase tracking-wider hover:bg-yellow-400 transition-all shadow-[0_0_15px_rgba(245,158,11,0.3)] hover:shadow-[0_0_25px_rgba(245,158,11,0.5)]"
              >
                Early Access
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-40 pb-24 lg:pt-56 lg:pb-40 px-4 overflow-hidden">
        {/* Abstract Golden Glow Background */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[800px] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-yellow-900/20 via-neutral-950/50 to-neutral-950 -z-10 pointer-events-none"></div>

        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
            
            {/* Hero Content */}
            <div className="flex-1 text-center lg:text-left z-10">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-yellow-500/30 bg-yellow-500/5 mb-8 backdrop-blur-sm animate-fade-in-up">
                <Sparkles className="w-4 h-4 text-yellow-400" />
                <span className="text-sm font-medium text-yellow-200 tracking-wide">Redefining Luxury Beauty in the UK</span>
              </div>
              
              <h1 className="font-serif text-5xl lg:text-7xl font-medium leading-[1.1] mb-8 text-white tracking-tight">
                Find Your Perfect <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-yellow-500 to-yellow-300 italic pr-2">Nail Style</span> with AI
              </h1>
              
              <p className="text-lg lg:text-xl text-neutral-400 mb-10 max-w-2xl mx-auto lg:mx-0 font-light leading-relaxed">
                Upload a photo of the nails you desire. Our AI curates the most prestigious salons in London capable of recreating that exact masterpiece.
              </p>

              <div className="flex flex-col sm:flex-row items-center gap-5 justify-center lg:justify-start">
                <button 
                   onClick={() => document.getElementById('demo')?.scrollIntoView({ behavior: 'smooth' })}
                   className="w-full sm:w-auto px-8 py-4 bg-yellow-500 text-black font-bold uppercase tracking-wider hover:bg-yellow-400 transition-all flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(245,158,11,0.2)]"
                >
                  <Camera className="w-5 h-5" />
                  Try AI Demo
                </button>
                <button 
                  onClick={() => document.getElementById('join-waitlist')?.scrollIntoView({ behavior: 'smooth' })}
                  className="w-full sm:w-auto px-8 py-4 bg-transparent border border-neutral-700 text-white font-medium hover:border-yellow-500 hover:text-yellow-400 transition-all flex items-center justify-center gap-2 uppercase tracking-wider text-sm"
                >
                  Join Waitlist
                </button>
              </div>
            </div>

            {/* Hero Visual */}
            <div className="flex-1 relative w-full max-w-lg lg:max-w-none">
              <div className="relative z-10 glass-card rounded-xl p-3 shadow-2xl transform rotate-2 hover:rotate-0 transition-transform duration-700 border border-white/10">
                <div className="relative overflow-hidden rounded-lg">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10"></div>
                  <img 
                    src="https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?q=80&w=2070&auto=format&fit=crop" 
                    alt="Luxury nail art" 
                    className="w-full h-[550px] object-cover filter brightness-90"
                  />
                  
                  {/* Floating Elements on Image */}
                  <div className="absolute bottom-6 left-6 z-20">
                      <p className="text-yellow-400 font-serif italic text-2xl">The Golden Hour</p>
                      <p className="text-neutral-300 text-sm font-light">Discovered in Mayfair, London</p>
                  </div>
                </div>

                {/* Floating Notification */}
                <div className="absolute top-12 -right-8 bg-neutral-900/90 backdrop-blur-xl p-4 rounded border border-yellow-500/20 shadow-2xl animate-bounce-slow hidden md:block">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-yellow-900/30 rounded flex items-center justify-center border border-yellow-500/30">
                      <CheckCircle2 className="w-6 h-6 text-yellow-500" />
                    </div>
                    <div>
                      <p className="text-[10px] text-yellow-400 uppercase tracking-widest font-bold">Match Found</p>
                      <p className="text-base font-serif text-white">98% Accuracy</p>
                    </div>
                  </div>
                </div>

                <div className="absolute bottom-12 -left-8 bg-neutral-900/90 backdrop-blur-xl p-4 rounded border border-yellow-500/20 shadow-2xl animate-bounce-slow delay-700 hidden md:block">
                   <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-neutral-800 rounded flex items-center justify-center border border-white/10">
                      <MapPin className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="text-[10px] text-neutral-400 uppercase tracking-widest font-bold">Location</p>
                      <p className="text-base font-serif text-white">Soho, London</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive AI Demo Section */}
      <section id="demo" className="py-32 bg-neutral-900 relative border-t border-white/5">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-20">
            <h2 className="font-serif text-4xl lg:text-5xl mb-4 text-white">Experience Intelligence</h2>
            <p className="text-neutral-400 text-lg font-light tracking-wide">Upload any nail inspiration. We analyze the artistry and find its master.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            
            {/* Left: Input */}
            <div className="bg-neutral-950 rounded-2xl p-8 border border-white/5 shadow-2xl h-full flex flex-col items-center justify-center min-h-[450px]">
              {uploadedImage ? (
                <div className="relative w-full h-full flex flex-col items-center animate-fade-in">
                  <div className="relative p-2 border border-yellow-500/30 rounded-xl bg-neutral-900">
                    <img src={uploadedImage} alt="Uploaded" className="w-full h-80 object-cover rounded-lg shadow-2xl opacity-90" />
                  </div>
                  <button 
                    onClick={() => {
                      setUploadedImage(null);
                      setAnalysisResult(null);
                      setLoadingState(LoadingState.IDLE);
                    }}
                    className="mt-6 text-sm text-yellow-400 hover:text-yellow-300 underline underline-offset-4 font-medium uppercase tracking-wider"
                  >
                    Upload different photo
                  </button>
                </div>
              ) : (
                <div 
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full h-80 border border-dashed border-neutral-700 rounded-xl flex flex-col items-center justify-center cursor-pointer hover:border-yellow-500 hover:bg-neutral-900 transition-all group relative overflow-hidden"
                >
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-yellow-900/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <div className="w-20 h-20 bg-neutral-900 rounded-full border border-neutral-700 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:border-yellow-500 transition-all duration-300 z-10">
                    <Upload className="w-8 h-8 text-neutral-500 group-hover:text-yellow-500 transition-colors" />
                  </div>
                  <p className="font-medium text-neutral-300 z-10">Click to upload image</p>
                  <p className="text-xs text-neutral-500 mt-2 uppercase tracking-wider z-10">JPG or PNG (Max 5MB)</p>
                </div>
              )}
              <input 
                type="file" 
                ref={fileInputRef} 
                className="hidden" 
                accept="image/*" 
                onChange={handleImageUpload}
              />
            </div>

            {/* Right: Output */}
            <div className="relative min-h-[450px]">
              {loadingState === LoadingState.ANALYZING && (
                 <div className="absolute inset-0 flex flex-col items-center justify-center bg-neutral-950/80 backdrop-blur-sm z-20 rounded-2xl border border-white/5">
                    <Loader2 className="w-12 h-12 text-yellow-500 animate-spin mb-6" />
                    <p className="font-serif italic text-2xl text-yellow-100 animate-pulse">Consulting AI Stylist...</p>
                 </div>
              )}

              {analysisResult && loadingState === LoadingState.SUCCESS ? (
                <div className="animate-fade-in space-y-6">
                  {/* AI Analysis Card */}
                  <div className="bg-neutral-800 border border-yellow-500/20 text-white p-8 rounded-xl shadow-2xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-500/10 blur-3xl rounded-full -mr-10 -mt-10"></div>
                    <div className="flex items-center gap-3 mb-6 relative z-10">
                      <Sparkles className="w-5 h-5 text-yellow-400" />
                      <h3 className="font-serif text-2xl text-yellow-100">Style Profile</h3>
                    </div>
                    <p className="text-neutral-300 font-light mb-6 text-sm leading-relaxed border-l-2 border-yellow-500 pl-4 italic">
                      "{analysisResult.styleDescription}"
                    </p>
                    <div className="flex flex-wrap gap-3 relative z-10">
                      <span className="px-4 py-1.5 bg-neutral-950 rounded border border-neutral-700 text-xs text-yellow-200 uppercase tracking-wide">{analysisResult.technique}</span>
                      {analysisResult.colors.map((c, i) => (
                        <span key={i} className="px-4 py-1.5 bg-neutral-950 rounded border border-neutral-700 text-xs text-neutral-300 flex items-center gap-2 uppercase tracking-wide">
                           <span className="w-2 h-2 rounded-full ring-1 ring-white/20" style={{ backgroundColor: c }}></span> {c}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Recommendations */}
                  <div>
                    <h4 className="text-xs font-bold text-yellow-500 uppercase tracking-[0.2em] mb-6">Curated Salons in London</h4>
                    <div className="space-y-4">
                      {analysisResult.recommendedSalons.map((salon) => (
                        <div key={salon.id} className="bg-neutral-900 border border-white/5 p-5 rounded-lg hover:border-yellow-500/40 transition-all flex items-start justify-between group">
                          <div>
                            <h5 className="font-serif font-bold text-lg text-white group-hover:text-yellow-400 transition-colors">{salon.name}</h5>
                            <div className="flex items-center gap-2 text-neutral-500 text-xs mt-2 uppercase tracking-wide">
                              <MapPin className="w-3 h-3" />
                              {salon.location}
                            </div>
                            <div className="mt-4 flex gap-2">
                              {salon.specialties.map((spec, i) => (
                                <span key={i} className="text-[10px] uppercase font-bold bg-neutral-800 text-neutral-400 border border-neutral-700 px-2 py-1 rounded">
                                  {spec}
                                </span>
                              ))}
                            </div>
                          </div>
                          <div className="text-right">
                             <div className="flex items-center justify-end gap-1 text-yellow-500 mb-2">
                               <Star className="w-4 h-4 fill-current" />
                               <span className="font-bold text-white text-lg">{salon.rating}</span>
                             </div>
                             <p className="text-[10px] font-bold text-black bg-yellow-500 px-2 py-1 rounded inline-block uppercase tracking-wide">
                               {salon.matchScore}% Match
                             </p>
                             <p className="text-neutral-400 text-xs mt-3 font-serif italic">{salon.priceRange}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="h-full border border-neutral-800 bg-neutral-900/50 rounded-2xl flex flex-col items-center justify-center p-8 text-center">
                   <div className="w-20 h-20 bg-neutral-800 rounded-full flex items-center justify-center mb-6 border border-white/5">
                      <Search className="w-8 h-8 text-neutral-600" />
                   </div>
                   <h3 className="font-serif text-2xl text-neutral-300">Awaiting Inspiration</h3>
                   <p className="text-neutral-500 text-sm mt-3 max-w-xs leading-relaxed">Upload an image to unlock our curated network of elite nail artists.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Dual Value Proposition */}
      <section id="business" className="py-32 bg-black text-white relative overflow-hidden">
        {/* Decorative Lines */}
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-yellow-500/20 to-transparent"></div>
        <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-yellow-500/20 to-transparent"></div>

        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="grid md:grid-cols-2 gap-16 lg:gap-32">
            
            {/* For Customers */}
            <div className="space-y-8">
              <div className="w-14 h-14 bg-neutral-900 rounded flex items-center justify-center border border-yellow-500/20 shadow-[0_0_15px_rgba(245,158,11,0.1)]">
                <Heart className="w-6 h-6 text-yellow-500" />
              </div>
              <div>
                <h3 className="text-4xl font-serif mb-2">For The Connoisseur</h3>
                <div className="w-20 h-1 bg-yellow-500 mb-6"></div>
              </div>
              <p className="text-neutral-400 text-xl font-light italic leading-relaxed">
                "Never settle for a design you don't love. Demand perfection."
              </p>
              <ul className="space-y-6 pt-4">
                {[
                  "Visual Search tailored for high-end art",
                  "Booking with verified master artists",
                  "Transparent pricing for luxury services"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-4 text-neutral-300 group">
                    <CheckCircle2 className="w-5 h-5 text-yellow-500 group-hover:scale-110 transition-transform" />
                    <span className="text-sm uppercase tracking-wider">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* For Salon Owners */}
            <div className="space-y-8 md:border-l md:border-neutral-800 md:pl-16">
               <div className="w-14 h-14 bg-neutral-900 rounded flex items-center justify-center border border-yellow-500/20 shadow-[0_0_15px_rgba(245,158,11,0.1)]">
                <Sparkles className="w-6 h-6 text-yellow-200" />
              </div>
              <div>
                <h3 className="text-4xl font-serif mb-2">For The Atelier</h3>
                 <div className="w-20 h-1 bg-yellow-200 mb-6"></div>
              </div>
              <p className="text-neutral-400 text-xl font-light italic leading-relaxed">
                "Curate your clientele. Get matched with patrons who seek your specific artistry."
              </p>
              <ul className="space-y-6 pt-4">
                {[
                  "Attract clients seeking your signature style",
                  "AI pre-consultation reduces appointment time",
                  "Fill premium slots with smart matching"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-4 text-neutral-300 group">
                    <CheckCircle2 className="w-5 h-5 text-yellow-200 group-hover:scale-110 transition-transform" />
                     <span className="text-sm uppercase tracking-wider">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

          </div>
        </div>
      </section>

      {/* CTA / Waitlist */}
      <section id="join-waitlist" className="py-32 bg-neutral-900 relative">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-yellow-900/10 via-neutral-900 to-neutral-900"></div>
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <h2 className="font-serif text-5xl lg:text-7xl mb-8 text-white">Join the Inner Circle</h2>
          <p className="text-xl text-neutral-400 mb-12 font-light">Secure your place on the waiting list for our exclusive London launch.</p>
          
          {subscribed ? (
            <div className="bg-yellow-900/20 border border-yellow-500/30 text-yellow-100 p-8 rounded inline-block animate-fade-in backdrop-blur-md">
              <div className="flex flex-col items-center gap-4">
                 <div className="w-12 h-12 bg-yellow-500 rounded-full flex items-center justify-center text-black">
                    <CheckCircle2 className="w-6 h-6" />
                 </div>
                 <span className="font-serif text-2xl italic">Welcome to Maracafi</span>
                 <span className="text-sm uppercase tracking-wider text-yellow-400">We will be in touch shortly.</span>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubscribe} className="max-w-md mx-auto space-y-8">
              <div className="flex bg-neutral-950 p-2 border border-neutral-700 focus-within:border-yellow-500 transition-all shadow-lg">
                <input 
                  type="email" 
                  required
                  placeholder="Enter your email address" 
                  className="flex-1 bg-transparent border-none outline-none px-6 text-white placeholder:text-neutral-600 font-light"
                  value={waitlistForm.email}
                  onChange={(e) => setWaitlistForm({...waitlistForm, email: e.target.value})}
                />
                <button 
                  type="submit"
                  className="bg-yellow-500 text-black px-8 py-4 font-bold uppercase tracking-wider hover:bg-yellow-400 transition-colors flex items-center gap-2"
                >
                  Join <ArrowRight className="w-4 h-4" />
                </button>
              </div>
              <div className="flex justify-center gap-8">
                <label className="flex items-center gap-3 cursor-pointer group">
                  <div className={`w-4 h-4 rounded-full border flex items-center justify-center transition-colors ${waitlistForm.role === 'customer' ? 'border-yellow-500' : 'border-neutral-600'}`}>
                    {waitlistForm.role === 'customer' && <div className="w-2 h-2 bg-yellow-500 rounded-full" />}
                  </div>
                  <input 
                    type="radio" 
                    name="role" 
                    value="customer" 
                    className="hidden" 
                    checked={waitlistForm.role === 'customer'}
                    onChange={() => setWaitlistForm({...waitlistForm, role: 'customer'})}
                  />
                  <span className={`text-xs uppercase tracking-widest ${waitlistForm.role === 'customer' ? 'text-yellow-500' : 'text-neutral-500 group-hover:text-neutral-300'}`}>I'm a Customer</span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer group">
                  <div className={`w-4 h-4 rounded-full border flex items-center justify-center transition-colors ${waitlistForm.role === 'business' ? 'border-yellow-500' : 'border-neutral-600'}`}>
                    {waitlistForm.role === 'business' && <div className="w-2 h-2 bg-yellow-500 rounded-full" />}
                  </div>
                  <input 
                    type="radio" 
                    name="role" 
                    value="business" 
                    className="hidden"
                    checked={waitlistForm.role === 'business'}
                    onChange={() => setWaitlistForm({...waitlistForm, role: 'business'})}
                  />
                  <span className={`text-xs uppercase tracking-widest ${waitlistForm.role === 'business' ? 'text-yellow-500' : 'text-neutral-500 group-hover:text-neutral-300'}`}>I'm a Salon Owner</span>
                </label>
              </div>
            </form>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black border-t border-white/10 py-16">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-center md:text-left">
            <span className="font-serif font-bold text-2xl text-white block mb-2">Maracafi</span>
            <p className="text-neutral-600 text-xs uppercase tracking-widest">© {new Date().getFullYear()} Maracafi Ltd. London.</p>
          </div>
          <div className="flex gap-8">
            <a href="#" className="text-neutral-500 hover:text-yellow-500 transition-colors transform hover:-translate-y-1"><Instagram className="w-5 h-5" /></a>
            <a href="#" className="text-neutral-500 hover:text-yellow-500 transition-colors transform hover:-translate-y-1"><Twitter className="w-5 h-5" /></a>
            <a href="#" className="text-neutral-500 hover:text-yellow-500 transition-colors transform hover:-translate-y-1"><Linkedin className="w-5 h-5" /></a>
          </div>
        </div>
      </footer>
    </div>
  );
}
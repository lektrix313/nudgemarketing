import { useState } from 'react';
import { motion } from 'framer-motion';
import { Menu, X, ArrowRight, CheckCircle2, ChevronRight, Mail, Globe, Phone } from 'lucide-react';

// --- Shiny Text Component ---
const ShinyText = ({ text, baseColor = '#A855F7', shineColor = '#ffffff', animationDuration = 3 }: { text: string; baseColor?: string; shineColor?: string; animationDuration?: number; }) => (
  <motion.span
    className="inline-block bg-clip-text text-transparent pb-2"
    style={{
      backgroundImage: `linear-gradient(100deg, ${baseColor} 35%, ${shineColor} 50%, ${baseColor} 65%)`,
      backgroundSize: '200% auto',
    }}
    animate={{ backgroundPosition: ['200% center', '-200% center'] }}
    transition={{ repeat: Infinity, duration: animationDuration, ease: 'linear' }}
  >
    {text}
  </motion.span>
);

// --- Fade In Scroll Component ---
const FadeIn = ({ children, delay = 0 }: { children: React.ReactNode, delay?: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.7, delay }}
  >
    {children}
  </motion.div>
);

export default function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const scrollTo = (id: string) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative min-h-screen bg-black text-white selection:bg-purple-500/30 overflow-x-hidden">
      
      {/* Background Video */}
      <video autoPlay loop muted playsInline className="fixed inset-0 w-full h-full object-cover opacity-20 z-0 pointer-events-none">
        <source src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260328_105406_16f4600d-7a92-4292-b96e-b19156c7830a.mp4" type="video/mp4" />
      </video>

      {/* Navigation Bar */}
      <div className="fixed top-0 inset-x-0 z-50 px-4 sm:px-6 lg:px-8 pt-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center cursor-pointer bg-black/50 backdrop-blur-md px-6 py-1 md:py-2 rounded-full border border-white/10" onClick={() => scrollTo('home')}>
            <img src="/logo.png" alt="Nudge Marketing" className="h-[4.5rem] md:h-[5.5rem] w-auto object-contain py-1" />
          </div>

          <div className="hidden lg:flex items-center gap-8 border border-white/10 rounded-full px-8 py-3 bg-black/50 backdrop-blur-md">
            {['About', 'Workshops', 'Fractional', 'Why Nudge'].map((link) => (
              <a key={link} href={`#${link.toLowerCase().replace(' ', '-')}`} className="text-sm text-white/80 hover:text-white transition-colors cursor-pointer">
                {link}
              </a>
            ))}
            <a href="#contact" className="text-sm text-white hover:text-purple-400 transition-colors flex items-center gap-1 group cursor-pointer font-medium">
              Contact us <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>

          <button className="lg:hidden text-white bg-black/50 backdrop-blur-md p-3 rounded-full border border-white/10" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="fixed top-24 left-4 right-4 bg-gray-900 border border-gray-700 rounded-2xl p-4 flex flex-col gap-4 lg:hidden z-50 shadow-2xl">
          {['About', 'Workshops', 'Fractional', 'Why Nudge', 'Contact'].map((link) => (
            <a key={link} href={`#${link.toLowerCase().replace(' ', '-')}`} onClick={() => setIsMobileMenuOpen(false)} className="text-white/80 hover:text-white text-left px-4 py-2 hover:bg-white/5 rounded-lg text-sm">
              {link}
            </a>
          ))}
        </div>
      )}

      {/* --- PAGE 1: HERO SECTION --- */}
      <section id="home" className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-screen flex flex-col justify-center pt-32 pb-20">
        <FadeIn>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 w-full mb-16 border-l-2 border-purple-500 pl-6">
            <p className="text-white/80 text-lg max-w-md leading-relaxed">
              We deliver structured workshops and fractional support that give your team clarity and direction to keep you moving forward.
            </p>
            <p className="text-white text-lg lg:text-right font-medium">
              Senior marketing strategy —<br className="hidden lg:block"/> without the full-time cost.
            </p>
          </div>
        </FadeIn>

        <FadeIn delay={0.2}>
          <div className="flex flex-col w-full">
            <p className="uppercase text-purple-400 text-sm tracking-[0.2em] font-bold mb-6">
              Workshops. Fractional Support. Real Results.
            </p>
            
            <h1 className="text-6xl sm:text-8xl lg:text-[10rem] font-medium tracking-tighter leading-[0.85] mb-12 flex flex-col">
              <span className="text-white">Brand Strategy</span>
              <span className="text-white">& Positioning</span>
              <div className="flex flex-wrap items-baseline gap-4 lg:gap-8 mt-2">
                <span className="text-white/50 text-3xl sm:text-5xl lg:text-7xl">that moves businesses</span>
                <ShinyText text="forward." />
              </div>
            </h1>

            <a href="#contact" className="bg-white text-black hover:bg-gray-200 rounded-full px-8 py-4 flex items-center justify-center gap-3 group transition-all w-fit mt-8">
              <span className="text-base font-bold">Book a Discovery Call</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-all" />
            </a>
          </div>
        </FadeIn>
      </section>

      {/* --- PAGE 2: WHAT IS NUDGE --- */}
      <section id="about" className="relative z-10 py-32 bg-black border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <h2 className="text-6xl md:text-8xl font-medium tracking-tighter mb-16 text-white/20">What is <span className="text-white">Nudge?</span></h2>
          </FadeIn>
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            <div className="lg:col-span-7">
              <FadeIn delay={0.2}>
                <p className="text-2xl md:text-3xl text-white/80 leading-relaxed font-light mb-8">
                  It's not always possible for businesses to access senior marketing thinking. Overheads don't allow for full time resource. Agencies are often too expensive. Freelancers need a clear brief.
                </p>
                <p className="text-3xl md:text-4xl text-purple-400 font-medium mb-8">
                  Doing nothing costs more.
                </p>
                <p className="text-xl text-white/60 leading-relaxed">
                  Nudge fills the gap. Offering structured workshops that give your team clarity and direction, backed by fractional support to keep you moving.
                </p>
              </FadeIn>
            </div>
            
            <div className="lg:col-span-5 space-y-4">
              <FadeIn delay={0.4}>
                <div className="p-8 rounded-3xl bg-gray-900/40 border border-white/5">
                  <h4 className="text-2xl text-white font-medium mb-2">Workshops</h4>
                  <p className="text-white/60">Fixed format. Real deliverables.</p>
                </div>
              </FadeIn>
              <FadeIn delay={0.5}>
                <div className="p-8 rounded-3xl bg-gray-900/40 border border-white/5">
                  <h4 className="text-2xl text-white font-medium mb-2">Fractional</h4>
                  <p className="text-white/60">Part-time Marketing Lead.</p>
                </div>
              </FadeIn>
              <FadeIn delay={0.6}>
                <div className="p-8 rounded-3xl bg-gray-900/40 border border-white/5">
                  <h4 className="text-2xl text-white font-medium mb-2">Bespoke</h4>
                  <p className="text-white/60">Tailored to your challenge.</p>
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* --- PAGE 3-7: MASSIVE WORKSHOP SECTIONS --- */}
      <section id="workshops" className="relative z-10 py-32 bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
          <FadeIn>
            <h2 className="text-5xl md:text-7xl font-medium tracking-tighter mb-6">Our <ShinyText text="workshops." /></h2>
            <p className="text-2xl text-white/60 max-w-2xl font-light">Four formats. Every one ends with a deliverable you can use the next day.</p>
          </FadeIn>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          {/* Workshop 01 */}
          <FadeIn>
            <div className="rounded-[3rem] bg-gray-900/60 border border-white/10 p-8 md:p-16 lg:p-20 flex flex-col lg:flex-row gap-16 overflow-hidden relative group hover:border-purple-500/50 transition-colors">
              <div className="absolute top-0 right-0 p-8 text-[10rem] font-bold text-white/[0.02] leading-none pointer-events-none group-hover:text-purple-500/[0.05] transition-colors">01</div>
              
              <div className="flex-1 relative z-10">
                <span className="inline-block px-4 py-1.5 rounded-full bg-purple-500/20 text-purple-400 text-sm font-bold tracking-widest mb-6">01</span>
                <h3 className="text-4xl md:text-5xl font-medium mb-6">Brand & Marketing Strategy</h3>
                <p className="text-xl text-white/60 italic mb-12 max-w-xl">"Get crystal clear on who you are, who you're for, and what makes you different."</p>
                
                <ul className="space-y-6">
                  {['Brand positioning & purpose', 'Target audience definition', 'Competitor landscape review', 'Core messaging framework'].map((item) => (
                    <li key={item} className="flex items-center gap-4 text-lg text-white/90">
                      <div className="w-2 h-2 bg-purple-500 rounded-full" /> {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:w-[400px] flex flex-col justify-end relative z-10">
                <div className="bg-black/50 rounded-3xl p-8 border border-white/5 space-y-8">
                  <div>
                    <div className="text-sm text-purple-400 uppercase tracking-widest font-bold mb-2">Deliverable</div>
                    <div className="text-2xl font-medium">Concise brand strategy document</div>
                  </div>
                  <div className="grid grid-cols-2 gap-4 pt-8 border-t border-white/10">
                    <div>
                      <div className="text-xs text-white/40 uppercase mb-1">Format</div>
                      <div className="text-sm">Full Day<br/>Up to 5 people</div>
                    </div>
                    <div>
                      <div className="text-xs text-white/40 uppercase mb-1">Investment</div>
                      <div className="text-xl font-medium text-purple-400">£1,249</div>
                    </div>
                  </div>
                  <div className="bg-white/5 p-4 rounded-xl text-sm text-white/60">
                    Ideal for businesses ready to clarify their position before investing in marketing activity.
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>

          {/* Workshop 02 */}
          <FadeIn>
            <div className="rounded-[3rem] bg-gray-900/60 border border-white/10 p-8 md:p-16 lg:p-20 flex flex-col lg:flex-row gap-16 overflow-hidden relative group hover:border-purple-500/50 transition-colors">
              <div className="absolute top-0 right-0 p-8 text-[10rem] font-bold text-white/[0.02] leading-none pointer-events-none group-hover:text-purple-500/[0.05] transition-colors">02</div>
              
              <div className="flex-1 relative z-10">
                <span className="inline-block px-4 py-1.5 rounded-full bg-purple-500/20 text-purple-400 text-sm font-bold tracking-widest mb-6">02</span>
                <h3 className="text-4xl md:text-5xl font-medium mb-6">Comms & Campaign Planning</h3>
                <p className="text-xl text-white/60 italic mb-12 max-w-xl">"Turn your strategy into a clear, actionable plan that your team can execute."</p>
                
                <ul className="space-y-6">
                  {['Campaign objectives & KPIs', 'Channel selection & prioritisation', 'Content planning & calendar', 'Budget allocation guidance'].map((item) => (
                    <li key={item} className="flex items-center gap-4 text-lg text-white/90">
                      <div className="w-2 h-2 bg-purple-500 rounded-full" /> {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:w-[400px] flex flex-col justify-end relative z-10">
                <div className="bg-black/50 rounded-3xl p-8 border border-white/5 space-y-8">
                  <div>
                    <div className="text-sm text-purple-400 uppercase tracking-widest font-bold mb-2">Deliverable</div>
                    <div className="text-2xl font-medium">90-day comms plan, ready to execute</div>
                  </div>
                  <div className="grid grid-cols-2 gap-4 pt-8 border-t border-white/10">
                    <div>
                      <div className="text-xs text-white/40 uppercase mb-1">Format</div>
                      <div className="text-sm">Full Day<br/>Up to 5 people</div>
                    </div>
                    <div>
                      <div className="text-xs text-white/40 uppercase mb-1">Investment</div>
                      <div className="text-xl font-medium text-purple-400">£1,249</div>
                    </div>
                  </div>
                  <div className="bg-white/5 p-4 rounded-xl text-sm text-white/60">
                    Great as a follow-on from the Brand & Marketing Strategy workshop, or as a standalone session.
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>

          {/* Workshop 03 */}
          <FadeIn>
            <div className="rounded-[3rem] bg-gray-900/60 border border-white/10 p-8 md:p-16 lg:p-20 flex flex-col lg:flex-row gap-16 overflow-hidden relative group hover:border-purple-500/50 transition-colors">
              <div className="absolute top-0 right-0 p-8 text-[10rem] font-bold text-white/[0.02] leading-none pointer-events-none group-hover:text-purple-500/[0.05] transition-colors">03</div>
              
              <div className="flex-1 relative z-10">
                <span className="inline-block px-4 py-1.5 rounded-full bg-purple-500/20 text-purple-400 text-sm font-bold tracking-widest mb-6">03</span>
                <h3 className="text-4xl md:text-5xl font-medium mb-6">Product & Portfolio Strategy</h3>
                <p className="text-xl text-white/60 italic mb-12 max-w-xl">"Bring clarity to what you offer, who it's for, and how it all fits together."</p>
                
                <ul className="space-y-6">
                  {['Product & portfolio audit', 'Product-market fit', 'Pricing architecture', 'Gap analysis & building the future funnel'].map((item) => (
                    <li key={item} className="flex items-center gap-4 text-lg text-white/90">
                      <div className="w-2 h-2 bg-purple-500 rounded-full" /> {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:w-[400px] flex flex-col justify-end relative z-10">
                <div className="bg-black/50 rounded-3xl p-8 border border-white/5 space-y-8">
                  <div>
                    <div className="text-sm text-purple-400 uppercase tracking-widest font-bold mb-2">Deliverable</div>
                    <div className="text-2xl font-medium">Portfolio map & plan for delivery</div>
                  </div>
                  <div className="grid grid-cols-2 gap-4 pt-8 border-t border-white/10">
                    <div>
                      <div className="text-xs text-white/40 uppercase mb-1">Format</div>
                      <div className="text-sm">Full-day<br/>Up to 5 people</div>
                    </div>
                    <div>
                      <div className="text-xs text-white/40 uppercase mb-1">Investment</div>
                      <div className="text-xl font-medium text-purple-400">£1,749</div>
                    </div>
                  </div>
                  <div className="bg-white/5 p-4 rounded-xl text-sm text-white/60">
                    Pairs naturally with the Brand & Marketing Strategy workshop if you need clarity on the who and what.
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>

          {/* Workshop 04 - Premium */}
          <FadeIn>
            <div className="rounded-[3rem] bg-gradient-to-br from-purple-900/40 to-black border border-purple-500/30 p-8 md:p-16 lg:p-20 flex flex-col lg:flex-row gap-16 overflow-hidden relative shadow-[0_0_50px_rgba(168,85,247,0.1)]">
              <div className="absolute top-0 right-0 p-8 text-[10rem] font-bold text-purple-500/10 leading-none pointer-events-none">04</div>
              
              <div className="flex-1 relative z-10">
                <div className="flex items-center gap-4 mb-6">
                  <span className="inline-block px-4 py-1.5 rounded-full bg-purple-500 text-white text-sm font-bold tracking-widest">04</span>
                  <span className="text-purple-400 font-bold tracking-widest uppercase text-sm">Premium Edition</span>
                </div>
                <h3 className="text-4xl md:text-5xl font-medium mb-6 text-white">Bespoke Workshop</h3>
                <p className="text-xl text-white/70 italic mb-12 max-w-xl">"For businesses with a specific challenge that needs a tailored solution. We design the workshop around you, your team, your goals, your moments."</p>
                
                <div className="space-y-8">
                  {[
                    { title: 'Pre-workshop discovery call', desc: 'We understand your challenge before we build anything.' },
                    { title: 'Fully tailored materials', desc: 'No off-the-shelf exercises. Everything is built for you.' },
                    { title: 'Custom deliverable', desc: 'You define the output. We make sure you leave with it.' },
                    { title: 'Post-session action plan', desc: "A clear next-steps document so momentum doesn't stop." }
                  ].map((item) => (
                    <div key={item.title} className="flex items-start gap-4">
                      <div className="w-8 h-8 rounded-full bg-purple-500/20 flex items-center justify-center shrink-0 mt-1">
                        <CheckCircle2 className="w-4 h-4 text-purple-400" />
                      </div>
                      <div>
                        <h4 className="text-lg font-medium text-white mb-1">{item.title}</h4>
                        <p className="text-white/60">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:w-[400px] flex flex-col justify-center relative z-10">
                <div className="bg-purple-950/50 rounded-3xl p-10 border border-purple-500/30 text-center space-y-6 backdrop-blur-md">
                  <div className="text-sm text-purple-300 uppercase tracking-widest font-bold">Premium Investment</div>
                  <div className="text-5xl font-bold text-white">£2,500+</div>
                  <div className="text-sm text-white/60 pb-6 border-b border-purple-500/20">
                    Half or full-day · Fully tailored
                  </div>
                  <p className="text-xs text-purple-200/60 leading-relaxed">
                    Price quotes after briefing and reflects discovery, custom materials & planning time.
                  </p>
                </div>
              </div>
            </div>
          </FadeIn>

        </div>
      </section>

      {/* --- PAGE 8: FRACTIONAL SUPPORT --- */}
      <section id="fractional" className="relative z-10 py-32 bg-black border-y border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            
            <FadeIn>
              <div>
                <h2 className="text-5xl md:text-7xl font-medium tracking-tighter mb-8">Fractional <br/>Support.</h2>
                <p className="text-2xl text-white/60 font-light mb-12">
                  Not ready for a full-time marketing hire? Nudge acts as your part-time Marketing Lead at a fraction of the cost.
                </p>

                <ul className="space-y-6">
                  {[
                    'Marketing strategy & roadmap', 
                    'Campaign oversight & management', 
                    'Agency & supplier briefing', 
                    'Content direction & brand consistency', 
                    'Board-level reporting & recommendations'
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-4 text-xl text-white/90 bg-white/5 p-4 rounded-2xl border border-white/5 hover:border-purple-500/30 transition-colors">
                      <CheckCircle2 className="w-6 h-6 text-purple-500 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>

            <FadeIn delay={0.2}>
              <div className="bg-gray-900 border border-white/10 rounded-[3rem] p-10 md:p-16 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-96 h-96 bg-purple-600/20 rounded-full blur-[100px] pointer-events-none"></div>
                
                <h3 className="text-sm text-purple-400 uppercase tracking-widest font-bold mb-12">How it works</h3>
                
                <div className="space-y-10">
                  <div className="border-l-2 border-purple-500 pl-6">
                    <div className="text-sm text-white/40 uppercase mb-2">Typical engagement</div>
                    <div className="text-2xl font-medium text-white">Fixed no. days per week/month</div>
                  </div>
                  
                  <div className="border-l-2 border-purple-500 pl-6">
                    <div className="text-sm text-white/40 uppercase mb-2">Contract type</div>
                    <div className="text-2xl font-medium text-white">Rolling monthly retainer</div>
                  </div>
                  
                  <div className="border-l-2 border-purple-500 pl-6">
                    <div className="text-sm text-white/40 uppercase mb-2">Investment</div>
                    <div className="text-4xl font-bold text-white">£750 <span className="text-xl text-white/40 font-normal">/ day</span></div>
                  </div>
                </div>

                <div className="mt-12 pt-8 border-t border-white/10">
                  <div className="text-sm text-white/40 uppercase mb-2">Best suited for</div>
                  <div className="text-xl font-medium text-white mb-6">Teams that need to move from planning to execution quickly</div>
                  <div className="bg-purple-500/10 text-purple-300 p-4 rounded-xl text-sm italic border border-purple-500/20">
                    "Many clients start with a workshop and transition to ongoing support."
                  </div>
                </div>
              </div>
            </FadeIn>

          </div>
        </div>
      </section>

      {/* --- PAGE 9: WHY NUDGE --- */}
      <section id="why-nudge" className="relative z-10 py-32 bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <h2 className="text-5xl md:text-7xl font-medium tracking-tighter mb-16 text-center">Why Nudge?</h2>
          </FadeIn>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <FadeIn delay={0.1}>
              <div className="p-12 md:p-16 rounded-[3rem] bg-gray-900/50 border border-white/5 hover:border-purple-500/30 transition-all h-full">
                <h3 className="text-3xl font-medium mb-6 text-white">vs. Full-service agencies</h3>
                <p className="text-xl text-white/60 leading-relaxed font-light">Faster, more personal. No long contracts or creative retainers you don't need.</p>
              </div>
            </FadeIn>

            <FadeIn delay={0.2}>
              <div className="p-12 md:p-16 rounded-[3rem] bg-gray-900/50 border border-white/5 hover:border-purple-500/30 transition-all h-full">
                <h3 className="text-3xl font-medium mb-6 text-white">vs. Generalist freelancers</h3>
                <p className="text-xl text-white/60 leading-relaxed font-light">A defined workshop methodology built off real market expertise, to deliver clear forward-thinking strategy.</p>
              </div>
            </FadeIn>

            <FadeIn delay={0.3}>
              <div className="p-12 md:p-16 rounded-[3rem] bg-gray-900/50 border border-white/5 hover:border-purple-500/30 transition-all h-full">
                <h3 className="text-3xl font-medium mb-6 text-white">vs. Doing nothing</h3>
                <p className="text-xl text-white/60 leading-relaxed font-light">Every workshop ends with a tangible deliverable you can use the very next day.</p>
              </div>
            </FadeIn>

            <FadeIn delay={0.4}>
              <div className="p-12 md:p-16 rounded-[3rem] bg-purple-900/20 border border-purple-500/30 shadow-[0_0_30px_rgba(168,85,247,0.1)] h-full">
                <h3 className="text-3xl font-medium mb-6 text-purple-400">Senior thinking, realistic price</h3>
                <p className="text-xl text-white/80 leading-relaxed font-light">You get a Marketing Lead's strategic brain without the fixed salary.</p>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* --- PAGE 10: CONTACT --- */}
      <section id="contact" className="relative z-10 py-32 bg-black border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 rounded-[3rem] overflow-hidden border border-white/10">
              
              <div className="bg-gray-900 p-12 md:p-16 xl:p-20 flex flex-col justify-center">
                <h3 className="text-4xl md:text-5xl font-medium mb-8">Ready to give your brand a <span className="text-purple-400">nudge?</span></h3>
                <p className="text-xl text-white/80 mb-12 font-light">Book a free 30-minute discovery call using the calendar, or reach out directly.</p>
                
                <div className="space-y-6 mb-16">
                  <a href="mailto:littlenudgemarketing@gmail.com" className="flex items-center gap-6 p-6 rounded-2xl bg-black border border-white/10 hover:border-purple-500 transition-all group">
                    <Mail className="w-6 h-6 text-white/50 group-hover:text-purple-400 transition-colors shrink-0" />
                    <span className="text-lg md:text-xl text-white/90 font-medium break-all">littlenudgemarketing@gmail.com</span>
                  </a>
                  
                  <a href="https://littlenudge.co.uk" target="_blank" rel="noreferrer" className="flex items-center gap-6 p-6 rounded-2xl bg-black border border-white/10 hover:border-purple-500 transition-all group">
                    <Globe className="w-6 h-6 text-white/50 group-hover:text-purple-400 transition-colors shrink-0" />
                    <span className="text-lg md:text-xl text-white/90 font-medium">littlenudge.co.uk</span>
                  </a>

                  <a href="tel:07960423976" className="flex items-center gap-6 p-6 rounded-2xl bg-black border border-white/10 hover:border-purple-500 transition-all group">
                    <Phone className="w-6 h-6 text-white/50 group-hover:text-purple-400 transition-colors shrink-0" />
                    <span className="text-lg md:text-xl text-white/90 font-medium">07960 423976</span>
                  </a>
                </div>

                <div className="space-y-2 text-sm text-white/40 pt-8 border-t border-white/10 mt-auto">
                  <p>Workshops from £1,249 · Fractional from £750/month</p>
                  <p>Bespoke packages from £2,000</p>
                </div>
              </div>

              <div className="bg-black w-full min-h-[700px] bg-gradient-to-br from-black to-gray-950 flex flex-col justify-center border-t lg:border-t-0 lg:border-l border-white/10 p-2 sm:p-4 lg:p-0">
                <iframe
                  src="https://calendly.com/littlenudgemarking/30min?hide_event_type_details=1&hide_gdpr_banner=1&theme=dark&background_color=000000&text_color=ffffff&primary_color=a855f7"
                  width="100%"
                  height="100%"
                  frameBorder="0"
                  className="w-full h-full min-h-[650px] lg:min-h-[750px] rounded-3xl lg:rounded-none"
                  title="Schedule a Discovery Call"
                ></iframe>
              </div>

            </div>
          </FadeIn>
        </div>
      </section>

    </div>
  );
}

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  BarChart3, 
  Store, 
  Package, 
  Zap, 
  ShieldCheck, 
  Users, 
  Smartphone, 
  ChevronRight, 
  CheckCircle2, 
  Menu, 
  X, 
  ArrowRight,
  TrendingDown,
  AlertCircle,
  Clock,
  Briefcase,
  PieChart,
  Coffee,
  ShoppingBag,
  Utensils,
  Gem,
  Plus,
  Download
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Features', href: '#features' },
    { name: 'Solutions', href: '#industries' },
    { name: 'Pricing', href: '#pricing' },
    { name: 'Case Studies', href: '#testimonials' },
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'glass py-3 shadow-sm' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="bg-brand-600 p-1.5 rounded-lg">
            <Zap className="w-6 h-6 text-white" />
          </div>
          <span className="text-xl font-display font-bold tracking-tight">Ant POS</span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-sm font-medium text-slate-600 hover:text-brand-600 transition-colors"
            >
              {link.name}
            </a>
          ))}
          <button className="text-sm font-medium text-slate-600 hover:text-brand-600 transition-colors flex items-center gap-2 px-3 py-1.5 rounded-lg hover:bg-brand-50">
            <Download size={16} />
            <span>Brochure</span>
          </button>
          <button className="bg-brand-600 text-white px-5 py-2 rounded-full text-sm font-semibold hover:bg-brand-700 transition-all shadow-md hover:shadow-lg active:scale-95">
            Book Demo
          </button>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-white shadow-xl p-6 md:hidden border-t"
          >
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  className="text-lg font-medium text-slate-800"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <button className="bg-brand-600 text-white w-full py-3 rounded-xl font-semibold">
                Start Free Trial
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const DashboardMockup = () => {
  return (
    <div className="relative w-full max-w-4xl mx-auto mt-16 perspective-1000">
      <motion.div 
        initial={{ opacity: 0, y: 40, rotateX: 10 }}
        animate={{ opacity: 1, y: 0, rotateX: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="glass-dark rounded-2xl overflow-hidden shadow-2xl border border-slate-700/50"
      >
        {/* Mockup Header */}
        <div className="bg-slate-900 border-b border-slate-800 px-4 py-3 flex items-center justify-between">
          <div className="flex gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500/50" />
            <div className="w-3 h-3 rounded-full bg-amber-500/50" />
            <div className="w-3 h-3 rounded-full bg-emerald-500/50" />
          </div>
          <div className="text-[10px] uppercase tracking-widest text-slate-500 font-mono">Ant POS · Enterprise Cloud</div>
          <div className="w-8" />
        </div>
        
        {/* Mockup Content */}
        <div className="grid grid-cols-12 h-[450px]">
          {/* Sidebar */}
          <div className="col-span-2 border-r border-slate-800 bg-slate-900/50 p-4 flex flex-col gap-4">
            {[LayoutDashboard, BarChart3, Store, Package, Users].map((Icon, i) => (
              <div key={i} className={`w-full aspect-square rounded-xl flex items-center justify-center ${i === 0 ? 'bg-brand-600/20 text-brand-400' : 'text-slate-600'}`}>
                <Icon size={20} />
              </div>
            ))}
          </div>
          
          {/* Main Area */}
          <div className="col-span-10 p-6 bg-slate-950 flex flex-col gap-6">
            <div className="flex justify-between items-end">
              <div>
                <h3 className="text-slate-400 text-xs font-mono mb-1 uppercase tracking-tighter">Daily Revenue</h3>
                <div className="text-2xl font-bold text-white font-display">$12,482.50</div>
              </div>
              <div className="flex gap-2">
                <div className="h-2 w-8 bg-brand-500 rounded-full" />
                <div className="h-2 w-4 bg-slate-800 rounded-full" />
              </div>
            </div>
            
            <div className="grid grid-cols-3 gap-4 h-full">
              <div className="col-span-2 bg-slate-900/40 rounded-xl border border-slate-800 p-4">
                <div className="flex justify-between mb-4">
                  <div className="text-[10px] text-slate-500 font-mono uppercase tracking-widest">Sales Trend</div>
                  <div className="text-[10px] text-emerald-400 font-mono">+12.5%</div>
                </div>
                <div className="flex items-end gap-1 h-32">
                  {[40, 70, 45, 90, 65, 80, 55, 95, 75, 85].map((h, i) => (
                    <motion.div 
                      key={i} 
                      initial={{ height: 0 }}
                      animate={{ height: `${h}%` }}
                      transition={{ delay: 0.5 + i * 0.05 }}
                      className="flex-1 bg-gradient-to-t from-brand-600/20 to-brand-500 rounded-t-sm"
                    />
                  ))}
                </div>
              </div>
              <div className="col-span-1 flex flex-col gap-4">
                <div className="bg-slate-900/40 rounded-xl border border-slate-800 p-4 flex-1">
                   <div className="text-[10px] text-slate-500 font-mono uppercase mb-4">Stock Alerts</div>
                   <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <div className="text-[10px] text-slate-300">Latte Beans</div>
                        <div className="w-2 h-2 rounded-full bg-red-500" />
                      </div>
                      <div className="flex justify-between items-center">
                        <div className="text-[10px] text-slate-300">Paper Cups</div>
                        <div className="w-2 h-2 rounded-full bg-amber-500" />
                      </div>
                   </div>
                </div>
                <div className="bg-brand-600 rounded-xl p-4 flex flex-col justify-center">
                   <div className="text-[10px] text-white/70 uppercase">New Order</div>
                   <div className="text-white text-lg font-bold font-display">Check Out</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
      
      {/* Floating UI Elements */}
      <motion.div 
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-10 -right-10 glass p-4 rounded-2xl shadow-xl border border-white/40 hidden lg:block"
      >
        <div className="flex items-center gap-3">
          <div className="bg-emerald-100 p-2 rounded-full">
            <TrendingDown className="w-5 h-5 text-emerald-600 rotate-180" />
          </div>
          <div>
            <div className="text-[10px] text-slate-500 font-bold uppercase">Profit Spike</div>
            <div className="text-sm font-bold text-slate-900">+$2,400 today</div>
          </div>
        </div>
      </motion.div>

      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute bottom-10 -left-12 glass p-4 rounded-2xl shadow-xl border border-white/40 hidden lg:block"
      >
        <div className="flex items-center gap-3">
          <div className="bg-indigo-100 p-2 rounded-full text-indigo-600">
            <Store size={20} />
          </div>
          <div>
            <div className="text-[10px] text-slate-500 font-bold uppercase">Multi-Outlet</div>
            <div className="text-sm font-bold text-slate-900">4 branches active</div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full -z-10 bg-[radial-gradient(circle_at_50%_0%,rgba(59,130,246,0.08)_0%,transparent_50%)]" />
      
      <div className="max-w-7xl mx-auto px-6 text-center">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.5 }}
        >
          <span className="inline-block px-4 py-1.5 bg-brand-50 text-brand-700 rounded-full text-xs font-bold tracking-wide uppercase mb-6 border border-brand-100">
            Next-Gen Restaurant & Retail Cloud
          </span>
          <h1 className="text-5xl md:text-7xl font-display font-bold tracking-tight text-slate-900 mb-8 max-w-4xl mx-auto leading-[1.1]">
            Smart Cloud POS System for <span className="text-brand-600">Modern Businesses</span>
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto mb-10 leading-relaxed">
            Eliminate operational stress with faster billing, automated inventory, real-time reporting, and seamless multi-outlet control. Scalable for startups, essential for enterprise.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="w-full sm:w-auto bg-brand-600 text-white px-8 py-4 rounded-full text-base font-bold shadow-xl shadow-brand-500/20 hover:bg-brand-700 hover:-translate-y-1 transition-all flex items-center justify-center gap-2 group">
              Book Free Demo <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="w-full sm:w-auto bg-white text-slate-900 border border-slate-200 px-8 py-4 rounded-full text-base font-bold hover:bg-slate-50 transition-all">
              Start Free Trial
            </button>
          </div>
        </motion.div>

        <DashboardMockup />
      </div>
    </section>
  );
};

const TrustedBy = () => {
  const brands = ["Aura Dining", "RetailHub", "Nexus Coffee", "Urban Mart", "Luxe Salon", "Global Foods"];
  return (
    <div className="py-12 border-y bg-slate-50/50">
      <div className="max-w-7xl mx-auto px-6">
        <p className="text-center text-xs font-bold text-slate-400 uppercase tracking-widest mb-8">Trusted by 5,000+ businesses across Singapore</p>
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-20 opacity-40 grayscale">
          {brands.map((brand, i) => (
             <div key={i} className="text-xl font-display font-bold italic tracking-tighter">{brand}</div>
          ))}
        </div>
      </div>
    </div>
  );
};

const ProblemsSection = () => {
  const problems = [
    { title: "Slow Billing", desc: "Long queues leading to customer frustration and lost sales during peak hours.", icon: Clock },
    { title: "Inventory Blind Spots", desc: "Unexpected stock-outs or overstocking tying up your critical business capital.", icon: AlertCircle },
    { title: "Multi-Outlet Chaos", desc: "Disconnected data making it nearly impossible to manage multiple branches efficiently.", icon: LayoutDashboard },
    { title: "Revenue Leakage", desc: "Lack of transparency leading to staff-related losses and accounting discrepancies.", icon: TrendingDown },
    { title: "Reporting Delays", desc: "Waiting for manual end-of-day reports instead of getting live business insights.", icon: BarChart3 },
    { title: "Operational Stress", desc: "Growth brings complexity that feels unmanageable without the right tech infrastructure.", icon: Zap },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-5xl font-display font-bold tracking-tight text-slate-900 mb-4">Stop firefighting. <span className="text-slate-400">Start scaling.</span></h2>
            <p className="text-slate-600 text-lg">Traditional POS systems are holding you back. Ant POS solves the operational friction that kills growth.</p>
          </div>
          <a href="#" className="flex items-center gap-2 text-brand-600 font-bold hover:gap-3 transition-all">
            See the solution <ArrowRight size={18} />
          </a>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {problems.map((p, i) => (
            <div key={i} className="group p-8 rounded-2xl bg-slate-50 hover:bg-slate-900 transition-all duration-500 hover:-translate-y-2">
              <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mb-6 shadow-sm group-hover:bg-brand-600 transition-colors">
                <p.icon className="w-6 h-6 text-brand-600 group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-xl font-bold mb-3 group-hover:text-white transition-colors">{p.title}</h3>
              <p className="text-slate-500 group-hover:text-slate-400 transition-colors">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const FeatureHighlight = ({ icon: Icon, title, titleAccent, desc, features, side = 'left', image: ImageComp }) => {
  return (
    <section className="py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className={`flex flex-col lg:flex-row items-center gap-16 ${side === 'right' ? 'lg:flex-row-reverse' : ''}`}>
           <div className="flex-1 max-w-lg">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand-50 text-brand-600 rounded-lg text-xs font-bold uppercase mb-4 tracking-wider">
                <Icon size={14} /> {titleAccent}
              </div>
              <h2 className="text-4xl font-display font-bold text-slate-900 mb-6 leading-tight">{title}</h2>
              <p className="text-slate-600 text-lg mb-8">{desc}</p>
              <div className="space-y-4">
                {features.map((f, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <CheckCircle2 size={18} className="text-brand-600" />
                    <span className="font-semibold text-slate-800">{f}</span>
                  </div>
                ))}
              </div>
              <button className="mt-10 px-8 py-3 bg-slate-900 text-white rounded-full font-bold hover:bg-brand-600 transition-all">
                Learn how it works
              </button>
           </div>
           <div className="flex-1 w-full relative">
              <div className="absolute -inset-4 bg-brand-400/10 rounded-full blur-3xl -z-10" />
              {ImageComp}
           </div>
        </div>
      </div>
    </section>
  );
};

const InventoryVisual = () => (
  <div className="p-8 bg-slate-900 rounded-3xl border border-white/5 shadow-2xl relative h-[400px]">
     <div className="flex justify-between items-center mb-10">
        <h4 className="text-white font-display font-bold">Stock Monitoring</h4>
        <div className="text-[10px] text-slate-500 font-mono flex items-center gap-2">
           <div className="w-2 h-2 rounded-full bg-brand-500 animate-pulse" /> SCANNING LIVE
        </div>
     </div>
     <div className="space-y-6">
        {[
          { name: "Organic Flour", stock: 85, status: "Healthy", color: "bg-emerald-500" },
          { name: "Coffee Beans (Mild)", stock: 12, status: "Critically Low", color: "bg-red-500" },
          { name: "Whole Milk", stock: 45, status: "Low Stock", color: "bg-amber-500" },
        ].map((item, i) => (
          <div key={i} className="space-y-2">
             <div className="flex justify-between text-xs">
                <span className="text-slate-300 font-medium">{item.name}</span>
                <span className={`font-bold ${item.color.replace('bg-', 'text-')}`}>{item.status}</span>
             </div>
             <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${item.stock}%` }}
                  transition={{ delay: i * 0.2 }}
                  className={`h-full ${item.color}`}
                />
             </div>
          </div>
        ))}
     </div>
     <div className="absolute bottom-8 left-8 right-8 p-4 bg-brand-600/10 border border-brand-600/20 rounded-xl text-center">
        <p className="text-[10px] text-brand-400 font-bold uppercase tracking-widest">Auto-Reorder Triggered for beans</p>
     </div>
  </div>
);

const BillingVisual = () => (
  <div className="glass p-6 rounded-3xl shadow-xl h-[400px] flex flex-col gap-4 border-white/50">
     <div className="flex justify-between items-center pb-4 border-b">
        <h4 className="font-bold text-slate-900">Active Order #4202</h4>
        <div className="text-xs font-bold text-slate-400">Table 12</div>
     </div>
     <div className="flex-1 space-y-3 py-4">
        <div className="flex justify-between items-center">
           <div className="text-sm">2x Truffle Fries</div>
           <div className="text-sm font-bold">$24.00</div>
        </div>
        <div className="flex justify-between items-center text-slate-500">
           <div className="text-sm italic">Add: Extra Dip</div>
           <div className="text-sm font-bold">+$1.50</div>
        </div>
        <div className="flex justify-between items-center">
           <div className="text-sm">1x Wagyu Sando</div>
           <div className="text-sm font-bold">$32.00</div>
        </div>
     </div>
     <div className="bg-slate-900 rounded-2xl p-6 text-white text-center">
        <div className="text-xs text-slate-400 mb-1">Total Amount</div>
        <div className="text-3xl font-display font-bold">$57.50</div>
        <div className="mt-6 flex gap-2">
           <div className="flex-1 py-3 bg-brand-600 rounded-xl text-sm font-bold">Card</div>
           <div className="flex-1 py-3 bg-slate-800 rounded-xl text-sm font-bold">Cash</div>
        </div>
     </div>
  </div>
);

const Testimonials = () => {
  const list = [
    { name: "John Tan", role: "Owner, Nexus Coffee", text: "Ant POS transformed our morning rush. What used to take 1 minute per checkout now takes 15 seconds. The multi-outlet view is a lifesaver." },
    { name: "Sarah Lim", role: "Manager, Luxe Salon", text: "The staff management features are the best we've seen. Visibility into performance keeps our team motivated and accountable." },
    { name: "David Chen", role: "Founder, RetailHub", text: "Scaling to our 5th branch was only possible because of the centralized control Ant POS provides. It's the brain of our operation." },
  ];
  return (
    <section className="py-24 bg-white" id="testimonials">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-display font-bold text-center mb-16">Loved by visionaries</h2>
        <div className="grid md:grid-cols-3 gap-8">
           {list.map((t, i) => (
             <div key={i} className="p-8 rounded-3xl bg-slate-50 border border-slate-100 italic relative">
               <p className="text-slate-700 mb-10 leading-relaxed">"{t.text}"</p>
               <div className="flex items-center gap-3">
                 <div className="w-10 h-10 bg-slate-200 rounded-full" />
                 <div>
                    <h5 className="font-bold text-slate-900 text-sm not-italic">{t.name}</h5>
                    <p className="text-slate-500 text-xs not-italic">{t.role}</p>
                 </div>
               </div>
             </div>
           ))}
        </div>
      </div>
    </section>
  );
};
const MultiOutletVisual = () => (
  <div className="p-8 bg-slate-50 rounded-3xl border border-slate-200 shadow-inner relative overflow-hidden h-[400px]">
     <div className="grid grid-cols-2 gap-4 h-full relative z-10">
        {[1, 2, 3, 4].map((i) => (
          <motion.div 
            key={i} 
            whileHover={{ scale: 1.05 }}
            className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 flex flex-col justify-between"
          >
            <div className="flex justify-between items-start">
               <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Outlet 0{i}</div>
               <div className="bg-emerald-100 text-emerald-600 px-1.5 py-0.5 rounded text-[8px] font-bold">LIVE</div>
            </div>
            <div>
               <div className="text-sm font-bold text-slate-900 leading-none mb-1">Central Plaza Branch</div>
               <div className="w-full bg-slate-100 h-1 rounded-full overflow-hidden mt-2">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${30 + i * 15}%` }}
                    className="h-full bg-brand-500" 
                  />
               </div>
            </div>
          </motion.div>
        ))}
     </div>
     <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-brand-600 rounded-full shadow-2xl z-20 flex items-center justify-center border-8 border-slate-50">
        <Store size={40} className="text-white" />
     </div>
  </div>
);

const AIAnalyticsVisual = () => (
  <div className="glass-dark p-8 rounded-3xl h-[400px] flex flex-col justify-between">
    <div className="flex justify-between">
      <div className="text-white/40 font-mono text-xs uppercase tracking-[0.2em] mb-4">Neural Analysis Phase 4.2</div>
      <div className="text-brand-400 text-xs font-bold flex items-center gap-1">
        <Plus size={10} /> Intelligence Active
      </div>
    </div>
    
    <div className="flex items-center justify-center flex-1">
       <div className="relative">
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="w-48 h-48 border border-white/10 rounded-full"
          />
          <motion.div 
            animate={{ rotate: -360 }}
            transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 w-48 h-48 border-2 border-brand-500/30 border-dashed rounded-full"
          />
          <div className="absolute inset-0 flex flex-col items-center justify-center">
             <div className="text-3xl font-display font-bold text-white leading-none">94%</div>
             <div className="text-[10px] text-brand-400 font-bold uppercase tracking-widest mt-1">Confidence</div>
          </div>
       </div>
    </div>
    
    <div className="bg-slate-800/50 p-4 rounded-xl border border-white/5">
       <p className="text-xs text-white/80 italic font-medium leading-relaxed">
         "Prediction: Weekend rush expected 20% higher than average. Recommend increasing staff at Branch B by 2."
       </p>
    </div>
  </div>
);

const FeaturesGrid = () => {
  const list = [
    { title: "Offline Mode", icon: ShieldCheck, desc: "Never stop selling. Ant POS works offline and syncs automatically when internet is back." },
    { title: "Real-time Reporting", icon: BarChart3, desc: "Watch your sales as they happen. Access business metrics from any device, anywhere." },
    { title: "Staff Management", icon: Users, desc: "Track performance, manage shifts, and prevent unauthorized actions with granular access controls." },
    { title: "Mobile Ready", icon: Smartphone, desc: "Turn any tablet or phone into a powerful billing station for tableside ordering." },
  ];
  return (
    <section className="py-24 bg-slate-950 text-white" id="features">
       <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-20">
             <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">Built for mission-critical operations</h2>
             <p className="text-slate-400 text-lg">Every feature is designed to solve a real physical-world operational challenge.</p>
          </div>
          <div className="grid md:grid-cols-4 gap-8">
            {list.map((f, i) => (
              <div key={i} className="flex flex-col">
                <div className="w-12 h-12 bg-brand-600 rounded-2xl flex items-center justify-center mb-6">
                  <f.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-3">{f.title}</h3>
                <p className="text-slate-400 leading-relaxed text-sm">{f.desc}</p>
              </div>
            ))}
          </div>
       </div>
    </section>
  );
};

const IndustriesSection = () => {
  const industries = [
    { title: "Restaurants & Bars", icon: Utensils, img: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=400" },
    { title: "Cafes & Bakeries", icon: Coffee, img: "https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=400" },
    { title: "Retail Stores", icon: ShoppingBag, img: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=400" },
    { title: "Salons & Spas", icon: Gem, img: "https://images.unsplash.com/photo-1560750588-73207b1ef5b8?auto=format&fit=crop&w=400" },
  ];
  return (
    <section className="py-24 bg-white" id="industries">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-display font-bold text-center mb-16">Perfect for every vertical</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {industries.map((ind, i) => (
             <div key={i} className="group relative rounded-3xl overflow-hidden aspect-[4/5] cursor-pointer">
                <img src={ind.img} alt={ind.title} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent" />
                <div className="absolute bottom-0 left-0 w-full p-8">
                   <div className="w-10 h-10 bg-brand-600 rounded-xl flex items-center justify-center mb-4">
                      <ind.icon className="w-5 h-5 text-white" />
                   </div>
                   <h3 className="text-2xl font-bold text-white">{ind.title}</h3>
                </div>
             </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const FAQs = () => {
  const questions = [
    { q: "Does Ant POS work without internet?", a: "Yes, our offline mode lets you continue billing. Data syncs automatically once your connection is restored." },
    { q: "Can I manage multiple outlets from one account?", a: "Absolutely. Our multi-outlet management allows global control of settings, pricing, and consolidated reporting." },
    { q: "What hardware is compatible?", a: "We support iPad, Android tablets, Windows desktops, and most standard thermal printers and barcode scanners." },
    { q: "Is our business data secure?", a: "We use bank-level encryption and automated daily backups on enterprise-grade cloud infrastructure." },
  ];
  return (
    <section className="py-24 bg-slate-50">
       <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-4xl font-display font-bold text-center mb-12">Common Questions</h2>
          <div className="space-y-4">
             {questions.map((item, i) => (
                <div key={i} className="bg-white p-6 rounded-2xl border border-slate-200">
                   <h4 className="text-lg font-bold mb-2 flex items-center justify-between">
                     {item.q}
                   </h4>
                   <p className="text-slate-600 leading-relaxed">{item.a}</p>
                </div>
             ))}
          </div>
       </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-slate-950 text-white pt-20 pb-10">
       <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-12 mb-20">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="bg-brand-600 p-1.5 rounded-lg">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-display font-bold tracking-tight">Ant POS</span>
            </div>
            <p className="text-slate-400 max-w-sm mb-8 leading-relaxed italic">
              Simplifying operations for modern businesses with cloud-based intelligence and operational expertise. Built in Singapore, scaling globally.
            </p>
            <div className="flex gap-4">
               {/* Social placeholders */}
               {[1, 2, 3].map(i => <div key={i} className="w-8 h-8 bg-slate-800 rounded-full" />)}
            </div>
          </div>
          <div>
            <h4 className="font-bold mb-6 uppercase text-xs tracking-widest text-slate-500">Product</h4>
            <ul className="space-y-4 text-slate-400 text-sm">
               <li>Cloud POS</li>
               <li>Multi-Outlet</li>
               <li>Inventory Control</li>
               <li>AI Analytics</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6 uppercase text-xs tracking-widest text-slate-500">Contact</h4>
            <ul className="space-y-4 text-slate-400 text-sm">
               <li>help@antpos.com</li>
               <li>+65 6123 4567</li>
               <li>CBD Building, Level 12<br />Singapore 018989</li>
            </ul>
          </div>
       </div>
       <div className="max-w-7xl mx-auto px-6 pt-10 border-t border-slate-900 flex flex-col md:row items-center justify-between gap-4 text-slate-500 text-xs">
          <p>© 2026 Ant POS Pte Ltd. All rights reserved.</p>
          <div className="flex gap-8">
             <a href="#">Privacy Policy</a>
             <a href="#">Terms of Service</a>
          </div>
       </div>
    </footer>
  );
}

// --- Main App ---

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <TrustedBy />
      <ProblemsSection />
      
      <FeatureHighlight 
        icon={LayoutDashboard}
        titleAccent="Centralization"
        title="Manage your entire empire from one screen"
        desc="Stop jumping between systems. Ant POS gives you a bird's eye view of all branches, stock movements, and staff performance in absolute real-time."
        features={["Global Price Control", "Consolidated Reports", "Branch-wise P&L", "Centralized Inventory"]}
        image={<MultiOutletVisual />}
      />

      <FeatureHighlight 
        icon={BarChart3}
        side="right"
        titleAccent="AI Analytics"
        title="Predict tomorrow, today"
        desc="Our built-in AI doesn't just show you what happened—it tells you what's coming. From demand forecasting to inventory optimization, scale with data-driven confidence."
        features={["Demand Forecasting", "Waste Analysis", "Customer Behavior Insights", "Staff Scheduling AI"]}
        image={<AIAnalyticsVisual />}
      />

      <FeatureHighlight 
        icon={Package}
        titleAccent="Inventory"
        title="Inventory that manages itself"
        desc="Automated stock level tracking across all outlets. Get low-stock alerts before they become emergencies and optimize your capital allocation with dead-stock analysis."
        features={["Automated Low-Stock Alerts", "Recipe Management", "Supplier Integration", "Waste & Leakage Tracking"]}
        image={<InventoryVisual />}
      />

      <FeatureHighlight 
        icon={Zap}
        side="right"
        titleAccent="Efficiency"
        title="The fastest checkout experience in the game"
        desc="Our billing interface is optimized for speed. Reduce average checkout time by 40% and keep your queues moving during the most intense rush hours."
        features={["Split-Bill in 2 Seconds", "QR Order Integration", "Multi-Payment Support", "Fast-Action Hotkeys"]}
        image={<BillingVisual />}
      />

      <FeaturesGrid />
      <IndustriesSection />
      <Testimonials />
      
      <section className="py-24 bg-brand-600 text-white overflow-hidden relative" id="pricing">
         <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
         <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
            <h2 className="text-4xl md:text-6xl font-display font-bold mb-8">Ready to grow without the stress?</h2>
            <p className="text-brand-100 text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
              Join thousands of businesses who have reclaimed their time and improved their margins with Ant POS.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
               <button className="w-full sm:w-auto bg-white text-brand-600 px-10 py-5 rounded-full text-lg font-bold shadow-2xl hover:scale-105 active:scale-95 transition-all">
                  Book My Free Demo
               </button>
               <button className="w-full sm:w-auto border-2 border-white text-white px-10 py-5 rounded-full text-lg font-bold hover:bg-white/10 transition-all">
                  Contact Sales
               </button>
            </div>
            <div className="mt-12 flex items-center justify-center gap-8 text-sm font-medium text-brand-100 opacity-80">
               <div className="flex items-center gap-2">
                 <CheckCircle2 size={16} /> No credit card required
               </div>
               <div className="flex items-center gap-2">
                 <CheckCircle2 size={16} /> Set up in 15 minutes
               </div>
            </div>
         </div>
      </section>

      <FAQs />
      <Footer />
    </div>
  );
}

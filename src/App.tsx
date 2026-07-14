/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Heart, 
  MapPin, 
  Activity, 
  BookOpen, 
  Utensils, 
  Sparkles, 
  ChevronRight, 
  Menu, 
  X, 
  Mail, 
  Phone, 
  Calendar, 
  FileText, 
  ArrowUpRight, 
  Award, 
  CheckCircle2, 
  Info,
  ShieldCheck,
  UserCheck,
  Users,
  Building2,
  ExternalLink,
  FileSpreadsheet,
  FileCheck
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { metadata, programs, team, serviceAreas, galleryItems, getImageOverlayText } from './data';
import { base64Images } from './images';
import InteractiveMap from './components/InteractiveMap';
import DonationPanel from './components/DonationPanel';
import GallerySection from './components/GallerySection';

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const activePrograms = programs;
  const activeGalleryItems = galleryItems;

  const [selectedProgram, setSelectedProgram] = useState<typeof programs[0] | null>(null);
  const [complianceDoc, setComplianceDoc] = useState<'cin' | '80g' | '12a' | 'darpan' | null>(null);
  const [complianceTab, setComplianceTab] = useState<'mca' | 'darpan' | 'csr'>('mca');
  
  // Contact Form States
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [formSubmitted, setFormSubmitted] = useState(false);

  // Scroll spy to highlight current active navigation link
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 120;
      const sections = ['home', 'about', 'programs', 'areas', 'gallery', 'donate', 'contact'];
      
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => {
      setName('');
      setEmail('');
      setMessage('');
      setFormSubmitted(false);
    }, 4000);
  };

  const handleNavClick = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of the sticky navbar
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  // Map program ID to a lucide icon
  const getProgramIcon = (id: string) => {
    switch (id) {
      case 'medical':
        return <Activity className="w-6 h-6 text-emerald-700" />;
      case 'nutrition':
        return <Utensils className="w-6 h-6 text-emerald-700" />;
      case 'education':
        return <BookOpen className="w-6 h-6 text-emerald-700" />;
      case 'marriage':
        return <Sparkles className="w-6 h-6 text-emerald-700" />;
      default:
        return <Heart className="w-6 h-6 text-emerald-700" />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50/50 text-gray-800 font-sans selection:bg-emerald-800 selection:text-white" id="root-container">
      
      {/* 1. STICKY HEADER */}
      <header className="fixed top-0 left-0 right-0 z-40 glass-nav border-b border-gray-100 transition-all shadow-sm" id="main-header">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          
          {/* Logo & Brand Name */}
          <button 
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-3 group text-left cursor-pointer"
            id="logo-button"
          >
            <div className="w-11 h-11 bg-gradient-to-br from-emerald-800 to-emerald-950 rounded-xl flex items-center justify-center text-white shadow-md shadow-emerald-900/10 transition-transform group-hover:scale-105">
              <Heart className="w-6 h-6 text-amber-400 fill-amber-400/20" />
            </div>
            <div>
              <span className="block text-lg font-bold text-emerald-950 font-display tracking-tight leading-none">
                Soulrays
              </span>
              <span className="text-[10px] uppercase font-bold tracking-widest text-emerald-800 font-sans block mt-0.5">
                Social Foundation
              </span>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8 font-semibold text-sm text-gray-700" id="desktop-nav">
            {['About', 'Programs', 'Areas We Serve', 'Gallery', 'Donate', 'Contact'].map((item) => {
              const id = item.toLowerCase().replace(/ /g, '-').replace('we-serve', '');
              return (
                <button
                  key={item}
                  onClick={() => handleNavClick(id)}
                  id={`nav-link-${id}`}
                  className={`hover:text-emerald-800 transition-all cursor-pointer relative py-2 ${
                    activeSection === id ? 'text-emerald-800 font-bold' : ''
                  }`}
                >
                  {item}
                  {activeSection === id && (
                    <motion.span 
                      layoutId="activeIndicator"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-amber-500 rounded-full"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Desktop Right Action */}
          <div className="hidden lg:flex items-center gap-4">
            <button
              onClick={() => handleNavClick('donate')}
              className="bg-amber-500 hover:bg-amber-600 text-emerald-950 font-extrabold px-5 py-2.5 rounded-xl transition-all shadow-sm shadow-amber-500/10 cursor-pointer text-sm"
              id="header-donate-btn"
            >
              Donate Now
            </button>
          </div>

          {/* Mobile Hamburguer */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 lg:hidden text-emerald-950 hover:bg-emerald-50 rounded-lg transition-all cursor-pointer"
            id="mobile-hamburger-btn"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden border-t border-gray-100 bg-white/95 backdrop-blur-md overflow-hidden"
              id="mobile-nav-drawer"
            >
              <div className="px-4 pt-3 pb-6 space-y-2 font-semibold">
                {['About', 'Programs', 'Areas We Serve', 'Gallery', 'Donate', 'Contact'].map((item) => {
                  const id = item.toLowerCase().replace(/ /g, '-').replace('we-serve', '');
                  return (
                    <button
                      key={item}
                      onClick={() => handleNavClick(id)}
                      id={`mobile-nav-link-${id}`}
                      className={`block w-full text-left px-4 py-3 rounded-xl transition-all ${
                        activeSection === id 
                          ? 'bg-emerald-50 text-emerald-900 border-l-4 border-emerald-800' 
                          : 'text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      {item}
                    </button>
                  );
                })}
                <div className="pt-4 border-t border-gray-100 px-4">
                  <button
                    onClick={() => handleNavClick('donate')}
                    className="w-full bg-emerald-800 hover:bg-emerald-900 text-white font-bold py-3 px-4 rounded-xl text-center shadow-md cursor-pointer text-sm"
                    id="mobile-donate-btn"
                  >
                    💖 Support Our Work
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* 2. HERO SECTION */}
      <section className="relative pt-32 pb-20 sm:pb-28 overflow-hidden bg-gradient-to-b from-emerald-50/50 via-white to-gray-50/30" id="home">
        {/* Dynamic Watermark Background Grid */}
        <div className="absolute inset-0 bg-[radial-gradient(#15803d08_1.5px,transparent_1.5px)] [background-size:20px_20px] pointer-events-none"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Hero Copy */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 bg-emerald-50 border border-emerald-100 px-4 py-1.5 rounded-full text-xs font-semibold text-emerald-800 tracking-wide mx-auto lg:mx-0">
                <span className="flex h-2 w-2 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-600"></span>
                </span>
                Assam Government Section 8 Non-Profit
              </div>

              <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-emerald-950 font-display tracking-tight leading-none">
                Serving Rural Assam with <span className="text-emerald-800 underline decoration-amber-500/80 decoration-4 underline-offset-4">Dignity</span>, Health and Hope.
              </h1>

              <p className="text-md sm:text-lg text-gray-600 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                A grassroots Section 8 non-profit company registered in March 2025. Empowering marginalized and backward families in rural Nagaon and Hojai districts with nutrition, medical care, and digital literacy.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-2">
                <button
                  onClick={() => handleNavClick('donate')}
                  className="bg-amber-500 hover:bg-amber-600 text-emerald-950 font-extrabold px-8 py-4 rounded-xl transition-all shadow-md hover:shadow-lg hover:shadow-amber-500/10 cursor-pointer flex items-center justify-center gap-2 text-sm uppercase tracking-wide"
                  id="hero-donate-cta"
                >
                  Donate Securely
                  <Heart className="w-4 h-4 fill-emerald-950" />
                </button>
                <button
                  onClick={() => handleNavClick('programs')}
                  className="bg-white hover:bg-gray-50 text-emerald-900 border border-gray-200 hover:border-emerald-700 font-bold px-8 py-4 rounded-xl transition-all shadow-sm cursor-pointer flex items-center justify-center gap-1 text-sm"
                  id="hero-work-cta"
                >
                  Our Impact Programs
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              {/* Minimal stats row */}
              <div className="grid grid-cols-3 gap-4 pt-8 border-t border-gray-100 max-w-lg mx-auto lg:mx-0 text-left">
                <div>
                  <p className="text-3xl font-extrabold text-emerald-900 font-display">11+</p>
                  <p className="text-xs font-semibold text-gray-500 tracking-wide uppercase mt-1">Villages Served</p>
                </div>
                <div>
                  <p className="text-3xl font-extrabold text-emerald-900 font-display">4</p>
                  <p className="text-xs font-semibold text-gray-500 tracking-wide uppercase mt-1">Core Programs</p>
                </div>
                <div>
                  <p className="text-3xl font-extrabold text-emerald-900 font-display">2025</p>
                  <p className="text-xs font-semibold text-gray-500 tracking-wide uppercase mt-1">Founded</p>
                </div>
              </div>
            </div>

            {/* Hero Image Block */}
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                {/* Visual backdrops */}
                <div className="absolute -inset-2 bg-gradient-to-tr from-amber-500 to-emerald-700 rounded-3xl opacity-15 blur-xl"></div>
                
                {/* Prime Hero Image - Brahmaputra Landscape representing Assam */}
                <div className="relative rounded-3xl overflow-hidden border-4 border-white shadow-2xl aspect-4/3 bg-emerald-950">
                  <img
                    src={base64Images["/ngo_images/WhatsApp_Image_2026-07-13_at_3.07.39_PM.jpeg"] || "/ngo_images/WhatsApp_Image_2026-07-13_at_3.07.39_PM.jpeg"}
                    alt="Scenic view of rural Assam village at sunrise"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />

                  {/* Watermark Overlay */}
                  <div className="absolute top-4 right-4 z-10 bg-emerald-950/85 backdrop-blur-sm px-3 py-1.5 rounded-xl text-[10px] sm:text-xs font-bold text-white tracking-widest border border-emerald-500/20 shadow-md flex items-center gap-2 uppercase font-mono">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse"></span>
                    <span className="text-amber-400 font-extrabold">{getImageOverlayText("/ngo_images/WhatsApp_Image_2026-07-13_at_3.07.39_PM.jpeg").company}</span>
                    <span className="text-emerald-500">•</span>
                    <span>{getImageOverlayText("/ngo_images/WhatsApp_Image_2026-07-13_at_3.07.39_PM.jpeg").location}</span>
                  </div>
                  
                  {/* Floating Overlay Badge representing mission */}
                  <div className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-md p-4 rounded-2xl border border-emerald-50 shadow-lg flex items-center gap-3">
                    <div className="p-2.5 bg-emerald-100 rounded-xl text-emerald-800">
                      <Award className="w-5 h-5" id="award-icon" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 font-bold uppercase tracking-wider">Compliance Guarantee</p>
                      <p className="text-xs font-bold text-emerald-950 leading-tight">
                        80G & 12A Provisional Registration Active
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
          </div>
        </div>
      </section>

      {/* 3. ABOUT SECTION */}
      <section className="py-20 bg-white relative" id="about">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-4 mb-16">
            <span className="text-xs font-bold text-emerald-800 uppercase tracking-widest bg-emerald-50 px-3.5 py-1.5 rounded-full">
              Who We Are
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 font-display tracking-tight">
              A grassroots collective working in remote central Assam
            </h2>
            <div className="w-16 h-1.5 bg-amber-500 mx-auto rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            {/* About Narrative */}
            <div className="space-y-6">
              <h3 className="text-xl sm:text-2xl font-bold text-emerald-950 font-display">
                Incorporated as a Section 8 Company to provide absolute compliance, transparency, and rural grassroots service.
              </h3>
              
              <p className="text-gray-600 leading-relaxed">
                <strong className="bg-amber-100/60 text-emerald-950 font-extrabold px-1.5 py-0.5 rounded">Soulrays Social Foundation</strong> was incorporated on <strong className="bg-amber-100/60 text-emerald-950 font-extrabold px-1.5 py-0.5 rounded">26 March 2025</strong> in Nagaon, Assam. Operating as a Section 8 licensed non-profit, we work directly across underdeveloped tribal, riverine, and tea-garden villages in the Nagaon-Hojai sectors. Our core motive is simple: to make sure that poverty does not strip rural families of their fundamental human right to health, nutritious food, digital education, and social dignity.
              </p>

              <p className="text-gray-600 leading-relaxed">
                Our founders, <strong className="bg-amber-100/60 text-emerald-950 font-extrabold px-1.5 py-0.5 rounded">Pradip Sarkar</strong> and <strong className="bg-amber-100/60 text-emerald-950 font-extrabold px-1.5 py-0.5 rounded">Papri Sarkar</strong>, designed the organization from the ground up to solve immediate critical problems—from combating local childhood anemia via hot nutritious mid-day meals, to operating computer literacy labs, to eliminating debts for BPL families conducting dignified marriages.
              </p>

              <div className="p-4 bg-emerald-50/60 rounded-2xl border border-emerald-100 flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                <p className="text-xs text-emerald-900 font-semibold leading-relaxed">
                  Every program is monitored directly by our directors with digital check-ins, local community verification, and audited accounting to maximize relief delivery.
                </p>
              </div>
            </div>

            {/* About Visual Bento Grid & Stat Block */}
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gradient-to-br from-emerald-800 to-emerald-900 p-6 rounded-2xl text-white shadow-md">
                  <Users className="w-8 h-8 text-amber-400 mb-3" />
                  <h4 className="text-3xl font-extrabold font-display leading-none">11+</h4>
                  <p className="text-xs text-emerald-100/80 font-semibold tracking-wide uppercase mt-2">Active Villages</p>
                  <p className="text-[10px] text-emerald-200/60 mt-1 leading-normal">Deep support across Nagaon & Hojai regions</p>
                </div>

                <div className="bg-emerald-50 p-6 rounded-2xl border border-emerald-100">
                  <Award className="w-8 h-8 text-emerald-800 mb-3" />
                  <h4 className="text-3xl font-extrabold text-emerald-900 font-display leading-none">80G</h4>
                  <p className="text-xs text-emerald-800 font-bold tracking-wide uppercase mt-2">Tax Exemption</p>
                  <p className="text-[10px] text-gray-500 mt-1 leading-normal">Prov. registered under AY 2026-27 to 2028-29</p>
                </div>
              </div>

              {/* Mini trust checklist banner */}
              <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-3.5">
                <h4 className="text-sm font-bold text-gray-900 uppercase tracking-wider">Our Core Commitments</h4>
                <div className="space-y-2.5">
                  {[
                    "Community-First local leadership and volunteers",
                    "Absolute regulatory compliance (MCA, Darpan, PAN)",
                    "Prov. Income Tax registrations 12A & 80G",
                    "Direct field impact pictures shared with donors"
                  ].map((text, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-gray-600 font-semibold">
                      <span className="w-1.5 h-1.5 bg-amber-500 rounded-full"></span>
                      <span>{text}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3.5 CSR COMPLIANCE & REGULATORY AUDIT HUB */}
      <section className="py-20 bg-stone-50/50 border-y border-stone-200/50 relative" id="csr-compliance">
        <div className="absolute inset-0 bg-[radial-gradient(#05966904_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="max-w-3xl mx-auto text-center space-y-4 mb-16">
            <span className="text-xs font-bold text-emerald-800 uppercase tracking-widest bg-emerald-100/80 px-3.5 py-1.5 rounded-full">
              CSR & Regulatory Compliance
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 font-display tracking-tight">
              Corporate Social Responsibility Audit & Compliance
            </h2>
            <p className="text-sm text-gray-600 leading-relaxed max-w-xl mx-auto">
              Soulrays Social Foundation maintains 100% regulatory compliance with the Government of India. Verified records are available below for corporate due diligence, board audits, and CSR grant approvals.
            </p>
            <div className="w-16 h-1.5 bg-amber-500 mx-auto rounded-full"></div>
          </div>

          {/* Compliance Credentials Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
            
            <div className="bg-white p-6 rounded-2xl border border-gray-150/80 shadow-xs hover:shadow-md transition-all">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-700 mb-4">
                <Award className="w-5 h-5" />
              </div>
              <span className="text-[10px] uppercase font-bold text-emerald-800 tracking-wider">MCA CSR REGISTRATION</span>
              <h3 className="text-md font-mono font-bold text-gray-900 mt-1 select-all">{metadata.csrNumber}</h3>
              <p className="text-xs text-gray-500 mt-2 leading-relaxed">
                Approved by Ministry of Corporate Affairs under Section 135 of Companies Act, 2013 for active CSR funding.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-150/80 shadow-xs hover:shadow-md transition-all">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-700 mb-4">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <span className="text-[10px] uppercase font-bold text-emerald-800 tracking-wider">NITI AAYOG NGO DARPAN</span>
              <h3 className="text-md font-mono font-bold text-gray-900 mt-1 select-all">{metadata.darpanId}</h3>
              <p className="text-xs text-gray-500 mt-2 leading-relaxed">
                NITI Aayog Unique ID verified state-wide for child nutrition, healthcare, and skill development programs.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-150/80 shadow-xs hover:shadow-md transition-all">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-700 mb-4">
                <Building2 className="w-5 h-5" />
              </div>
              <span className="text-[10px] uppercase font-bold text-emerald-800 tracking-wider">SECTION 8 INCORPORATION</span>
              <h3 className="text-md font-mono font-bold text-gray-900 mt-1 select-all">{metadata.cin}</h3>
              <p className="text-xs text-gray-500 mt-2 leading-relaxed">
                Registered under Registrar of Companies/MCA as a licensed non-profit company with license {metadata.licenceNum}.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-150/80 shadow-xs hover:shadow-md transition-all">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-700 mb-4">
                <FileCheck className="w-5 h-5" />
              </div>
              <span className="text-[10px] uppercase font-bold text-emerald-800 tracking-wider">TAX EXEMPTION STATUS</span>
              <h3 className="text-md font-bold text-emerald-800 mt-1">12A & 80G Active</h3>
              <p className="text-xs text-gray-500 mt-2 leading-relaxed">
                Provisionally registered with Income Tax Department (AY 2026-27 to 2028-29) for standard donor tax relief.
              </p>
            </div>

          </div>

          {/* Interactive Compliance Database Profile Card */}
          <div className="bg-white rounded-3xl border border-gray-200/60 shadow-lg overflow-hidden grid grid-cols-1 lg:grid-cols-12 mb-10">
            
            {/* Sidebar Controller */}
            <div className="lg:col-span-4 bg-emerald-950 p-6 sm:p-8 text-white flex flex-col justify-between">
              <div className="space-y-6">
                <div>
                  <div className="inline-flex items-center gap-1.5 text-xs text-amber-400 font-bold tracking-wide uppercase bg-white/10 px-3 py-1 rounded-full mb-3">
                    <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse"></span>
                    Verified Govt. Portal Sync
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold font-display leading-tight">NGO Regulatory Audit Hub</h3>
                  <p className="text-xs text-emerald-200/75 mt-2 leading-relaxed">
                    Toggle the tabs to review direct transcription records retrieved from the MCA CSR registry, NITI Aayog database, and Schedule VII focus areas.
                  </p>
                </div>

                {/* Tab buttons stack */}
                <div className="space-y-2.5">
                  <button
                    onClick={() => setComplianceTab('mca')}
                    className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all font-semibold text-xs text-left border cursor-pointer ${
                      complianceTab === 'mca'
                        ? 'bg-amber-500 border-amber-500 text-emerald-950 shadow-md'
                        : 'bg-emerald-900/40 border-emerald-850/40 hover:bg-emerald-900/70 text-emerald-100'
                    }`}
                  >
                    <Building2 className="w-4 h-4 shrink-0" />
                    <span>MCA CSR Portal Profile</span>
                  </button>

                  <button
                    onClick={() => setComplianceTab('darpan')}
                    className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all font-semibold text-xs text-left border cursor-pointer ${
                      complianceTab === 'darpan'
                        ? 'bg-amber-500 border-amber-500 text-emerald-950 shadow-md'
                        : 'bg-emerald-900/40 border-emerald-850/40 hover:bg-emerald-900/70 text-emerald-100'
                    }`}
                  >
                    <ShieldCheck className="w-4 h-4 shrink-0" />
                    <span>NITI Aayog NGO-DARPAN</span>
                  </button>

                  <button
                    onClick={() => setComplianceTab('csr')}
                    className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all font-semibold text-xs text-left border cursor-pointer ${
                      complianceTab === 'csr'
                        ? 'bg-amber-500 border-amber-500 text-emerald-950 shadow-md'
                        : 'bg-emerald-900/40 border-emerald-850/40 hover:bg-emerald-900/70 text-emerald-100'
                    }`}
                  >
                    <FileSpreadsheet className="w-4 h-4 shrink-0" />
                    <span>Schedule VII Alignment Matrix</span>
                  </button>
                </div>
              </div>

              {/* Verified Legal Seal */}
              <div className="mt-8 pt-6 border-t border-emerald-800/50 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full border border-emerald-800/80 flex items-center justify-center bg-emerald-900/20 text-amber-400 shrink-0">
                  <FileCheck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-[10px] font-bold text-gray-400 tracking-wider uppercase">CSR AUDIT READY</h4>
                  <p className="text-xs font-semibold text-white mt-0.5">Section 8 Licensed Non-Profit</p>
                </div>
              </div>
            </div>

            {/* Tab Details Content */}
            <div className="lg:col-span-8 p-6 sm:p-8 bg-white flex flex-col justify-between">
              
              <AnimatePresence mode="wait">
                <motion.div
                  key={complianceTab}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.15 }}
                  className="space-y-6"
                >
                  {/* MCA TAB */}
                  {complianceTab === 'mca' && (
                    <div className="space-y-4">
                      <div className="border-b border-gray-100 pb-3 flex items-center justify-between">
                        <h4 className="text-xs font-extrabold text-emerald-900 uppercase tracking-widest">
                          Ministry of Corporate Affairs Verified Profile
                        </h4>
                        <span className="text-[10px] font-bold bg-green-50 text-green-700 px-2 py-0.5 rounded border border-green-200">
                          Status: Active
                        </span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
                        <div className="space-y-1">
                          <span className="text-[10px] font-bold text-gray-400 uppercase">Official Legal Name</span>
                          <p className="text-xs font-bold text-gray-900">{metadata.name}</p>
                        </div>
                        
                        <div className="space-y-1">
                          <span className="text-[10px] font-bold text-gray-400 uppercase">CSR Registration No</span>
                          <p className="text-xs font-mono font-bold text-gray-900 select-all">{metadata.csrNumber}</p>
                        </div>

                        <div className="space-y-1">
                          <span className="text-[10px] font-bold text-gray-400 uppercase">Corporate Identity No (CIN)</span>
                          <p className="text-xs font-mono font-bold text-gray-900 select-all">{metadata.cin}</p>
                        </div>

                        <div className="space-y-1">
                          <span className="text-[10px] font-bold text-gray-400 uppercase">Date of Incorporation</span>
                          <p className="text-xs font-semibold text-gray-900">26 March 2025</p>
                        </div>

                        <div className="space-y-1">
                          <span className="text-[10px] font-bold text-gray-400 uppercase">Industry Class & Type</span>
                          <p className="text-xs font-semibold text-gray-900">Section 8 Company (Non-Profit Company Limited by Shares)</p>
                        </div>

                        <div className="space-y-1">
                          <span className="text-[10px] font-bold text-gray-400 uppercase">Permanent Account Number (PAN)</span>
                          <p className="text-xs font-mono font-bold text-gray-900 select-all">{metadata.pan}</p>
                        </div>

                        <div className="space-y-1">
                          <span className="text-[10px] font-bold text-gray-400 uppercase">Registered Portal Username</span>
                          <p className="text-xs font-semibold text-emerald-800 font-mono">{metadata.username}</p>
                        </div>

                        <div className="space-y-1">
                          <span className="text-[10px] font-bold text-gray-400 uppercase">Official CSR Email</span>
                          <p className="text-xs font-semibold text-gray-900 select-all">{metadata.csrEmail}</p>
                        </div>
                      </div>

                      <div className="bg-stone-50 p-3.5 rounded-xl border border-stone-200/60 mt-4 flex items-start gap-2.5">
                        <Info className="w-4 h-4 text-emerald-800 shrink-0 mt-0.5" />
                        <p className="text-[10px] text-gray-500 leading-normal">
                          In accordance with the MCA guidelines, this non-profit Section 8 company is incorporated to promote social welfare, education, healthcare, and rural empowerment. All funds are deployed solely toward charitable objects, verified by audited governance.
                        </p>
                      </div>
                    </div>
                  )}

                  {/* DARPAN TAB */}
                  {complianceTab === 'darpan' && (
                    <div className="space-y-4">
                      <div className="border-b border-gray-100 pb-3 flex items-center justify-between">
                        <h4 className="text-xs font-extrabold text-emerald-900 uppercase tracking-widest">
                          NITI Aayog NGO-DARPAN Portal Transcript
                        </h4>
                        <span className="text-[10px] font-bold bg-green-50 text-green-700 px-2 py-0.5 rounded border border-green-200">
                          DARPAN Registered
                        </span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
                        <div className="space-y-1">
                          <span className="text-[10px] font-bold text-gray-400 uppercase">NGO-DARPAN Unique ID</span>
                          <p className="text-xs font-mono font-bold text-gray-900 select-all">{metadata.darpanId}</p>
                        </div>

                        <div className="space-y-1">
                          <span className="text-[10px] font-bold text-gray-400 uppercase">DARPAN ID Registration Date</span>
                          <p className="text-xs font-semibold text-gray-900">17 April 2025</p>
                        </div>

                        <div className="space-y-1">
                          <span className="text-[10px] font-bold text-gray-400 uppercase">State of Registration</span>
                          <p className="text-xs font-semibold text-gray-900">Assam (ROC - Registrar of Companies)</p>
                        </div>

                        <div className="space-y-1 text-left">
                          <span className="text-[10px] font-bold text-gray-400 uppercase">Operational Territory</span>
                          <p className="text-xs font-bold text-emerald-800">State: Assam (All Districts Authorized)</p>
                        </div>

                        <div className="sm:col-span-2 space-y-1">
                          <span className="text-[10px] font-bold text-gray-400 uppercase">Primary Sectors (NITI Verified)</span>
                          <p className="text-xs font-semibold text-gray-700 leading-relaxed">
                            Children, Education & Literacy, Health & Family Welfare, Human Rights, Women's Development & Empowerment.
                          </p>
                        </div>

                        <div className="sm:col-span-2 space-y-1">
                          <span className="text-[10px] font-bold text-gray-400 uppercase">Secondary Activity Scope (DARPAN Registered)</span>
                          <p className="text-[11px] text-gray-500 leading-relaxed font-mono">
                            Sports, Tourism, Tribal Affairs, Vocational Training, Water Resources, Skill Development, Animal Welfare, Rural Development & Poverty Alleviation.
                          </p>
                        </div>

                        <div className="sm:col-span-2 space-y-1.5 border-t border-gray-100 pt-3">
                          <span className="text-[10px] font-bold text-gray-400 uppercase">Office Bearers & Registered Trustees</span>
                          <div className="grid grid-cols-3 gap-2 text-center mt-1">
                            <div className="bg-emerald-50/50 p-2 rounded-lg border border-emerald-100/60">
                              <span className="block text-[10px] font-bold text-gray-950">Pradip Sarkar</span>
                              <span className="block text-[8px] text-emerald-800 font-bold uppercase mt-0.5">President</span>
                            </div>
                            <div className="bg-emerald-50/50 p-2 rounded-lg border border-emerald-100/60">
                              <span className="block text-[10px] font-bold text-gray-950">Papri Sarkar</span>
                              <span className="block text-[8px] text-emerald-800 font-bold uppercase mt-0.5">Secretary</span>
                            </div>
                            <div className="bg-emerald-50/50 p-2 rounded-lg border border-emerald-100/60">
                              <span className="block text-[10px] font-bold text-gray-950">Renu Bala Das</span>
                              <span className="block text-[8px] text-emerald-800 font-bold uppercase mt-0.5">Treasurer</span>
                            </div>
                          </div>
                        </div>

                        <div className="sm:col-span-2 space-y-1 text-left">
                          <span className="text-[10px] font-bold text-gray-400 uppercase">Registered Office Coordinates</span>
                          <p className="text-xs font-semibold text-gray-600 font-mono leading-relaxed">{metadata.address}</p>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* CSR TAB */}
                  {complianceTab === 'csr' && (
                    <div className="space-y-4">
                      <div className="border-b border-gray-100 pb-3 flex items-center justify-between">
                        <h4 className="text-xs font-extrabold text-emerald-900 uppercase tracking-widest">
                          Schedule VII Alignment Matrix (Companies Act 2013)
                        </h4>
                        <span className="text-[10px] font-bold bg-amber-50 text-amber-800 px-2 py-0.5 rounded border border-amber-200">
                          CSR Eligible
                        </span>
                      </div>

                      <div className="space-y-3 max-h-[300px] overflow-y-auto pr-1">
                        
                        <div className="p-3.5 bg-stone-50 rounded-xl border border-stone-150/60 flex items-start gap-3">
                          <div className="w-2.5 h-2.5 bg-amber-500 rounded-full mt-1 shrink-0"></div>
                          <div>
                            <span className="text-[10px] font-bold text-gray-400 uppercase block">MCA SCHEDULE VII clause (i) • Health, Malnutrition & Hunger</span>
                            <p className="text-xs font-bold text-gray-900 mt-0.5">Eradicating Hunger, Malnutrition & Healthcare Programs</p>
                            <p className="text-[11px] text-gray-600 mt-1 leading-normal">
                              Directly maps to our <strong className="text-emerald-900 font-semibold">Medical Camps</strong> (free diagnosis, health check-ups, diagnostics, medicines) and <strong className="text-emerald-900 font-semibold">Nutritious Meals</strong> (serving hot, nutritious lunches to combat childhood malnutrition and anemia in Assam villages).
                            </p>
                          </div>
                        </div>

                        <div className="p-3.5 bg-stone-50 rounded-xl border border-stone-150/60 flex items-start gap-3">
                          <div className="w-2.5 h-2.5 bg-amber-500 rounded-full mt-1 shrink-0"></div>
                          <div>
                            <span className="text-[10px] font-bold text-gray-400 uppercase block">MCA SCHEDULE VII clause (ii) • Education & Livelihood Skills</span>
                            <p className="text-xs font-bold text-gray-900 mt-0.5">Promoting Education & Vocational Digital Skills</p>
                            <p className="text-[11px] text-gray-600 mt-1 leading-normal">
                              Directly maps to our <strong className="text-emerald-900 font-semibold">Youth Digital Literacy Hub</strong> (conducting basic IT courses and coding lessons) and primary school distribution drives (donating school bags, educational kits, notebooks).
                            </p>
                          </div>
                        </div>

                        <div className="p-3.5 bg-stone-50 rounded-xl border border-stone-150/60 flex items-start gap-3">
                          <div className="w-2.5 h-2.5 bg-amber-500 rounded-full mt-1 shrink-0"></div>
                          <div>
                            <span className="text-[10px] font-bold text-gray-400 uppercase block">MCA SCHEDULE VII clause (iii) • Women Empowerment & Gender Equality</span>
                            <p className="text-xs font-bold text-gray-900 mt-0.5">Promoting Gender Equality & Empowering Underprivileged Women</p>
                            <p className="text-[11px] text-gray-600 mt-1 leading-normal">
                              Directly maps to our <strong className="text-emerald-900 font-semibold">Dignity Support Schemes</strong> (providing essential wedding items and support to low-income, Below Poverty Line (BPL) families to prevent child marriage and promote rural dignity).
                            </p>
                          </div>
                        </div>

                      </div>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>

              {/* Action Button Links to Transcripts */}
              <div className="mt-8 pt-5 border-t border-gray-150/60 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-2 text-xs text-gray-500">
                  <Info className="w-4 h-4 text-emerald-800 shrink-0" />
                  <span>Click to inspect verified transcripts of original Government certificates:</span>
                </div>
                <div className="flex flex-wrap gap-2 w-full sm:w-auto">
                  <button
                    onClick={() => setComplianceDoc('cin')}
                    className="px-3 py-1.5 bg-gray-100 hover:bg-emerald-50 hover:text-emerald-900 text-gray-700 text-[10px] font-bold rounded-lg border border-gray-200 transition-all cursor-pointer flex items-center gap-1 shrink-0"
                  >
                    View CIN License <ArrowUpRight className="w-3 h-3" />
                  </button>
                  <button
                    onClick={() => setComplianceDoc('darpan')}
                    className="px-3 py-1.5 bg-gray-100 hover:bg-emerald-50 hover:text-emerald-900 text-gray-700 text-[10px] font-bold rounded-lg border border-gray-200 transition-all cursor-pointer flex items-center gap-1 shrink-0"
                  >
                    View DARPAN Registry <ArrowUpRight className="w-3 h-3" />
                  </button>
                  <button
                    onClick={() => setComplianceDoc('80g')}
                    className="px-3 py-1.5 bg-gray-100 hover:bg-emerald-50 hover:text-emerald-900 text-gray-700 text-[10px] font-bold rounded-lg border border-gray-200 transition-all cursor-pointer flex items-center gap-1 shrink-0"
                  >
                    View 80G Certificate <ArrowUpRight className="w-3 h-3" />
                  </button>
                </div>
              </div>

            </div>
          </div>

          {/* CSR Partner Call to Action Panel */}
          <div className="bg-gradient-to-br from-emerald-900 to-emerald-950 p-6 sm:p-8 rounded-3xl border border-emerald-800 text-white flex flex-col sm:flex-row items-center justify-between gap-6 shadow-md">
            <div className="space-y-1 text-center sm:text-left">
              <h4 className="text-md sm:text-lg font-bold font-display tracking-tight">Initiate a Corporate Social Responsibility Partnership</h4>
              <p className="text-xs text-emerald-200/80 leading-relaxed max-w-xl">
                We design tailored CSR interventions matching Schedule VII directives, complete with robust reporting frameworks, GPS field tags, and audited impact statements.
              </p>
            </div>
            <a 
              href="#contact"
              className="px-5 py-2.5 bg-amber-500 hover:bg-amber-600 text-emerald-950 text-xs font-bold rounded-xl transition-all shadow-md shrink-0 flex items-center gap-2"
            >
              Contact CSR Officer <ChevronRight className="w-4 h-4" />
            </a>
          </div>

        </div>
      </section>

      {/* 4. IMPACT PROGRAMS SECTION */}
      <section className="py-20 bg-gray-50 relative" id="programs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="max-w-3xl mx-auto text-center space-y-4 mb-16">
            <span className="text-xs font-bold text-emerald-800 uppercase tracking-widest bg-emerald-100 px-3.5 py-1.5 rounded-full">
              What We Do
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 font-display tracking-tight">
              Our 4 Core Empowerment Programs
            </h2>
            <p className="text-sm text-gray-600 leading-relaxed max-w-xl mx-auto">
              Through consistent, localized action, we serve our neighboring rural communities across Nagaon and Hojai sectors with dignity and hope.
            </p>
            <div className="w-16 h-1.5 bg-amber-500 mx-auto rounded-full"></div>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {activePrograms.map((prog) => (
              <motion.div
                whileHover={{ y: -6 }}
                key={prog.id}
                className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  {/* Image Container with Referrer Policy */}
                  <div className="aspect-4/3 relative bg-gray-100 overflow-hidden">
                    <img
                      src={prog.image}
                      alt={prog.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                    />
                    <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-md p-2 rounded-xl border border-gray-100 shadow-sm z-10">
                      {getProgramIcon(prog.id)}
                    </div>
                    {/* Watermark Overlay */}
                    <div className="absolute top-3 right-3 z-10 bg-emerald-950/85 backdrop-blur-sm px-2 py-1 rounded-lg text-[9px] font-bold text-white tracking-wider border border-emerald-500/20 shadow-sm flex items-center gap-1 uppercase font-mono">
                      <span className="w-1 h-1 rounded-full bg-amber-400 animate-pulse"></span>
                      <span className="text-amber-400 font-extrabold">{getImageOverlayText(prog.image).company}</span>
                      <span className="text-emerald-500">•</span>
                      <span>{getImageOverlayText(prog.image).location}</span>
                    </div>
                  </div>

                  <div className="p-5">
                    <h3 className="text-md font-bold text-gray-900 font-display tracking-tight mb-2">
                      {prog.title}
                    </h3>
                    <p className="text-xs text-gray-600 leading-relaxed">
                      {prog.description}
                    </p>
                  </div>
                </div>

                <div className="p-5 border-t border-gray-50 bg-gray-50/50 flex items-center justify-between">
                  <button
                    onClick={() => setSelectedProgram(prog)}
                    className="text-xs font-bold text-emerald-800 hover:text-emerald-950 flex items-center gap-1 transition-all cursor-pointer"
                  >
                    Read Details
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                  <span className="text-[10px] bg-emerald-100 text-emerald-900 font-extrabold px-2 py-0.5 rounded-md uppercase tracking-wider">
                    {prog.impactStat}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* Program Deep-Dive Modal */}
      <AnimatePresence>
        {selectedProgram && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              className="bg-white rounded-3xl overflow-hidden max-w-2xl w-full border border-gray-100 shadow-2xl relative max-h-[90vh] flex flex-col"
            >
              {/* Image Banner */}
              <div className="relative aspect-video w-full bg-emerald-950 shrink-0">
                <img
                  src={selectedProgram.image}
                  alt={selectedProgram.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <button
                  onClick={() => setSelectedProgram(null)}
                  className="absolute top-4 right-4 bg-black/60 hover:bg-black/80 p-2 rounded-full text-white cursor-pointer transition-all border border-white/15 z-10"
                >
                  <X className="w-4 h-4" />
                </button>
                <div className="absolute bottom-4 left-4 bg-emerald-900/90 backdrop-blur-sm px-4 py-2 rounded-xl text-white text-xs font-bold border border-emerald-700/50">
                  Impact: {selectedProgram.impactStat}
                </div>
                {/* Watermark Overlay */}
                <div className="absolute bottom-4 right-4 z-10 bg-emerald-950/85 backdrop-blur-sm px-3 py-1.5 rounded-xl text-[10px] font-bold text-white tracking-widest border border-emerald-500/20 shadow-md flex items-center gap-2 uppercase font-mono">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse"></span>
                  <span className="text-amber-400 font-extrabold">{getImageOverlayText(selectedProgram.image).company}</span>
                  <span className="text-emerald-500">•</span>
                  <span>{getImageOverlayText(selectedProgram.image).location}</span>
                </div>
              </div>

              {/* Scrollable Content */}
              <div className="p-6 overflow-y-auto space-y-4">
                <h3 className="text-xl sm:text-2xl font-bold text-emerald-950 font-display">
                  {selectedProgram.title}
                </h3>
                
                <div className="flex gap-4 items-center bg-emerald-50/50 px-4 py-3 rounded-xl border border-emerald-100 text-xs text-emerald-900 font-bold">
                  <div>
                    <span className="block text-[9px] uppercase tracking-wider text-emerald-600 font-extrabold">Active Beneficiaries</span>
                    <span className="text-sm font-black">{selectedProgram.beneficiaries}</span>
                  </div>
                  <div className="w-px h-6 bg-emerald-200"></div>
                  <div>
                    <span className="block text-[9px] uppercase tracking-wider text-emerald-600 font-extrabold">Geographic Area</span>
                    <span className="text-sm font-black">Nagaon & Hojai, Assam</span>
                  </div>
                </div>

                <p className="text-sm text-gray-700 leading-relaxed font-medium">
                  {selectedProgram.longDescription}
                </p>

                <div className="border-t border-gray-100 pt-4 flex gap-4 justify-between items-center text-xs">
                  <p className="text-gray-500 font-semibold italic">
                    Want to support this specific program?
                  </p>
                  <button
                    onClick={() => {
                      setSelectedProgram(null);
                      handleNavClick('donate');
                    }}
                    className="bg-amber-500 hover:bg-amber-600 text-emerald-950 font-extrabold px-4 py-2 rounded-xl transition-all shadow-sm"
                  >
                    Donate to Program
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 5. AREAS WE SERVE */}
      <section className="py-20 bg-white relative" id="areas">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="max-w-3xl mx-auto text-center space-y-4 mb-16">
            <span className="text-xs font-bold text-emerald-800 uppercase tracking-widest bg-emerald-50 px-3.5 py-1.5 rounded-full">
              Areas We Serve
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 font-display tracking-tight">
              Our Village Networks across Nagaon & Hojai
            </h2>
            <p className="text-sm text-gray-600 leading-relaxed max-w-xl mx-auto">
              We work in the trenches of central Assam, ensuring basic nutritional security, modern computer education, and health camps.
            </p>
            <div className="w-16 h-1.5 bg-amber-500 mx-auto rounded-full"></div>
          </div>

          <InteractiveMap />

        </div>
      </section>

      {/* 6. PHOTO GALLERY */}
      <section className="py-20 bg-gray-50 relative border-t border-gray-100" id="gallery">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="max-w-3xl mx-auto text-center space-y-4 mb-16">
            <span className="text-xs font-bold text-emerald-800 uppercase tracking-widest bg-emerald-100 px-3.5 py-1.5 rounded-full">
              Field Gallery
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 font-display tracking-tight">
              Assam Grassroots Activity Photos
            </h2>
            <p className="text-sm text-gray-600 leading-relaxed max-w-xl mx-auto">
              Actual photos demonstrating medical checkup vans, nutrition community kitchen cooking, BPL bridal support, and computer classrooms.
            </p>
            <div className="w-16 h-1.5 bg-amber-500 mx-auto rounded-full"></div>
          </div>

          <GallerySection items={activeGalleryItems} />

        </div>
      </section>

      {/* 7. GET INVOLVED / SECURE DONATE PANEL */}
      <section className="py-20 bg-white relative" id="donate">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="max-w-3xl mx-auto text-center space-y-4 mb-16">
            <span className="text-xs font-bold text-emerald-800 uppercase tracking-widest bg-emerald-50 px-3.5 py-1.5 rounded-full">
              Donation Hub
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 font-display tracking-tight">
              Your Support Drives Immediate Impact
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 max-w-lg mx-auto font-medium">
              Contributions are eligible for tax exemption under <strong className="bg-amber-100/60 text-emerald-950 font-extrabold px-1.5 py-0.5 rounded">Section 80G</strong> (provisionally registered). Scan with any UPI application (GPay, PhonePe, Paytm, BHIM) to make a direct bank settlement.
            </p>
            <div className="w-16 h-1.5 bg-amber-500 mx-auto rounded-full"></div>
          </div>

          <DonationPanel />

        </div>
      </section>

      {/* TEAM SECTION (Optional Warm Addition) */}
      <section className="py-20 bg-gray-50/50 relative border-t border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="max-w-3xl mx-auto text-center space-y-4 mb-16">
            <span className="text-xs font-bold text-emerald-800 uppercase tracking-widest bg-emerald-100 px-3.5 py-1.5 rounded-full">
              Leadership
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 font-display tracking-tight">
              Founders & Trustees
            </h2>
            <p className="text-sm text-gray-600 max-w-md mx-auto">
              Our registered Section 8 executive body steering field activities with financial and legal compliance.
            </p>
            <div className="w-16 h-1.5 bg-amber-500 mx-auto rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {team.map((member, idx) => (
              <div key={idx} className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
                <div>
                  <div className="w-12 h-12 bg-emerald-50 text-emerald-800 rounded-xl flex items-center justify-center mb-4">
                    <UserCheck className="w-6 h-6" />
                  </div>
                  
                  <h4 className="text-lg font-bold text-gray-900 font-display leading-none">{member.name}</h4>
                  <p className="text-xs font-bold text-amber-700 tracking-wide uppercase mt-1.5">{member.role}</p>
                  
                  {member.din && (
                    <div className="flex gap-2 text-[10px] font-mono text-gray-400 mt-2">
                      <span>DIN: {member.din}</span>
                      <span>•</span>
                      <span>Appointed: {member.appointed}</span>
                    </div>
                  )}

                  <p className="text-xs text-gray-600 mt-4 leading-relaxed font-medium">
                    {member.bio}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 8. REGISTRATION & TRANSPARENCY (Donation trust) */}
      <section className="py-12 bg-emerald-950 text-emerald-100 relative overflow-hidden" id="compliance">
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff04_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-6">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-2 text-xs sm:text-sm font-bold tracking-wide text-amber-400">
            <ShieldCheck className="w-5 h-5" />
            <span>Ministry of Corporate Affairs Registered Section 8 Company (AS/2025)</span>
          </div>

          <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4 text-left pt-2">
            
            <div className="bg-emerald-900/40 p-4 rounded-xl border border-emerald-800/30">
              <span className="block text-[9px] uppercase tracking-wider text-emerald-400 font-bold">CIN Identifier</span>
              <span className="block text-xs font-mono font-bold text-white mt-1 select-all">{metadata.cin}</span>
              <button 
                onClick={() => setComplianceDoc('cin')}
                className="text-[10px] text-amber-400 hover:underline font-semibold mt-2 flex items-center gap-0.5 cursor-pointer"
              >
                Inspect License <ArrowUpRight className="w-3 h-3" />
              </button>
            </div>

            <div className="bg-emerald-900/40 p-4 rounded-xl border border-emerald-800/30">
              <span className="block text-[9px] uppercase tracking-wider text-emerald-400 font-bold">NITI Darpan ID</span>
              <span className="block text-xs font-mono font-bold text-white mt-1 select-all">{metadata.darpanId}</span>
              <button 
                onClick={() => setComplianceDoc('darpan')}
                className="text-[10px] text-amber-400 hover:underline font-semibold mt-2 flex items-center gap-0.5 cursor-pointer"
              >
                Inspect Record <ArrowUpRight className="w-3 h-3" />
              </button>
            </div>

            <div className="bg-emerald-900/40 p-4 rounded-xl border border-emerald-800/30">
              <span className="block text-[9px] uppercase tracking-wider text-emerald-400 font-bold">Income Tax 80G</span>
              <span className="block text-xs font-bold text-white mt-1">Prov. Exempted</span>
              <button 
                onClick={() => setComplianceDoc('80g')}
                className="text-[10px] text-amber-400 hover:underline font-semibold mt-2 flex items-center gap-0.5 cursor-pointer"
              >
                Inspect 10AC <ArrowUpRight className="w-3 h-3" />
              </button>
            </div>

            <div className="bg-emerald-900/40 p-4 rounded-xl border border-emerald-800/30">
              <span className="block text-[9px] uppercase tracking-wider text-emerald-400 font-bold">Income Tax 12A</span>
              <span className="block text-xs font-bold text-white mt-1">Prov. Registered</span>
              <button 
                onClick={() => setComplianceDoc('12a')}
                className="text-[10px] text-amber-400 hover:underline font-semibold mt-2 flex items-center gap-0.5 cursor-pointer"
              >
                Inspect 10AC <ArrowUpRight className="w-3 h-3" />
              </button>
            </div>

          </div>

          <p className="text-[10px] text-emerald-300/60 max-w-xl mx-auto font-medium">
            *Soulrays Social Foundation PAN: <strong className="text-emerald-100">{metadata.pan}</strong> • TAN: <strong className="text-emerald-100">{metadata.tan}</strong> • Section 8 Licence: <strong className="text-emerald-100">{metadata.licenceNum}</strong>. Verified in absolute compliance with Central Registrations, MCA.
          </p>
        </div>
      </section>

      {/* 9. CONTACT SECTION */}
      <section className="py-20 bg-white relative" id="contact">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Contact details */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <span className="text-xs font-bold text-emerald-800 uppercase tracking-widest bg-emerald-50 px-3.5 py-1.5 rounded-full">
                  Contact Us
                </span>
                <h2 className="text-3xl font-bold text-gray-900 font-display tracking-tight mt-4">
                  Get in touch with our team
                </h2>
                <div className="w-12 h-1 bg-amber-500 rounded-full mt-3"></div>
              </div>

              <p className="text-sm text-gray-600 leading-relaxed font-medium">
                Whether you wish to sponsor a medical camp, distribute mid-day meals in your family's name, or set up a computer learning kiosk, we are here to assist.
              </p>

              <div className="space-y-4 pt-4">
                <div className="flex items-start gap-3.5 text-sm">
                  <div className="p-2.5 bg-emerald-50 rounded-xl text-emerald-800 shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">Registered Office Address</h4>
                    <p className="text-gray-600 mt-1 leading-relaxed text-xs">
                      {metadata.address}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 text-sm">
                  <div className="p-2.5 bg-emerald-50 rounded-xl text-emerald-800 shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">Email Address</h4>
                    <a href={`mailto:${metadata.email}`} className="text-emerald-800 font-semibold text-xs hover:underline mt-1 block">
                      {metadata.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 text-sm">
                  <div className="p-2.5 bg-emerald-50 rounded-xl text-emerald-800 shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">Phone Number</h4>
                    <a href={`tel:${metadata.phone}`} className="text-emerald-800 font-bold text-xs hover:underline mt-1 block">
                      {metadata.phone}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Simple Contact Form */}
            <div className="lg:col-span-7 bg-gray-50/50 p-6 sm:p-10 rounded-3xl border border-gray-100 shadow-sm relative">
              <h3 className="text-lg font-bold text-emerald-950 font-display mb-2">Send us a direct message</h3>
              <p className="text-xs text-gray-500 mb-6 font-medium">Fill the form and we will revert back within 24 business hours.</p>
              
              <form onSubmit={handleContactSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-emerald-900 mb-1">Full Name</label>
                    <input
                      type="text"
                      required
                      placeholder="Your Name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl border border-gray-200 text-sm focus:outline-emerald-700 bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-emerald-900 mb-1">Email Address</label>
                    <input
                      type="email"
                      required
                      placeholder="name@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl border border-gray-200 text-sm focus:outline-emerald-700 bg-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-emerald-900 mb-1">Your Message</label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Tell us what you would like to ask or support..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-emerald-700 bg-white"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="bg-emerald-800 hover:bg-emerald-900 text-white font-bold py-3 px-6 rounded-xl transition-all shadow-md w-full sm:w-auto cursor-pointer text-sm"
                  id="contact-submit-btn"
                >
                  Send Message
                </button>
              </form>

              <AnimatePresence>
                {formSubmitted && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="absolute inset-0 bg-white/95 backdrop-blur-sm flex flex-col items-center justify-center text-center p-6 rounded-3xl"
                  >
                    <div className="w-12 h-12 bg-emerald-100 text-emerald-800 rounded-full flex items-center justify-center mb-4">
                      <CheckCircle2 className="w-8 h-8 text-emerald-700" />
                    </div>
                    <h4 className="text-lg font-bold text-emerald-950 font-display">Message Sent Successfully!</h4>
                    <p className="text-xs text-gray-500 max-w-sm mt-1 leading-relaxed">
                      Thank you for writing, <strong>{name}</strong>! Pradip Sarkar and the executive body of Soulrays Social Foundation will reply to your mail shortly.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

          </div>

        </div>
      </section>

      {/* 10. COMPREHENSIVE FOOTER */}
      <footer className="bg-emerald-950 text-emerald-100 border-t border-emerald-900/50 pt-16 pb-8 text-sm" id="footer">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            
            {/* Logo and brief summary */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-amber-500 rounded-xl flex items-center justify-center text-emerald-950">
                  <Heart className="w-5.5 h-5.5 fill-emerald-950" />
                </div>
                <div>
                  <span className="block text-md font-bold text-white font-display tracking-tight leading-none">
                    Soulrays
                  </span>
                  <span className="text-[9px] uppercase font-bold tracking-widest text-amber-400 block mt-0.5">
                    Social Foundation
                  </span>
                </div>
              </div>
              <p className="text-xs text-emerald-200/70 leading-relaxed font-medium">
                Serving underprivileged riverine and backward villages of Nagaon and Hojai districts, central Assam, with nutrition, health checkups, and computer literacy.
              </p>
            </div>

            {/* Quick Navigation Links */}
            <div>
              <h4 className="text-white font-bold uppercase tracking-wider text-xs mb-4">Explore</h4>
              <ul className="space-y-2.5 text-xs font-semibold text-emerald-200/80">
                {['About', 'Programs', 'Areas', 'Gallery', 'Donate', 'Contact'].map((item) => (
                  <li key={item}>
                    <button
                      onClick={() => handleNavClick(item === 'Areas' ? 'areas' : item.toLowerCase())}
                      className="hover:text-amber-400 transition-all cursor-pointer"
                    >
                      {item}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Compliance Info */}
            <div>
              <h4 className="text-white font-bold uppercase tracking-wider text-xs mb-4">Transparency</h4>
              <ul className="space-y-2.5 text-xs text-emerald-200/80 font-medium">
                <li>CIN: <span className="text-white font-mono">{metadata.cin}</span></li>
                <li>Darpan ID: <span className="text-white font-mono">{metadata.darpanId}</span></li>
                <li>80G Exemption: <span className="text-amber-400">AY 2026-27 to 2028-29</span></li>
                <li>12A Registration: <span className="text-amber-400">AY 2026-27 to 2028-29</span></li>
                <li>Licence Number: <span className="text-white font-mono">{metadata.licenceNum}</span></li>
              </ul>
            </div>

            {/* Contact Details */}
            <div>
              <h4 className="text-white font-bold uppercase tracking-wider text-xs mb-4">Registered Office</h4>
              <p className="text-xs text-emerald-200/70 leading-relaxed font-medium">
                {metadata.address}
              </p>
              <p className="text-xs font-bold text-amber-400 mt-3">
                {metadata.phone}
              </p>
              <p className="text-xs text-emerald-100 font-semibold mt-1">
                {metadata.email}
              </p>
            </div>

          </div>

          {/* Legal notes & Copyright bar */}
          <div className="border-t border-emerald-900/60 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-emerald-200/60 font-semibold">
            <p>
              © 2026 Soulrays Social Foundation. Section 8 Non-Profit Corporation. All Rights Reserved.
            </p>
            <p className="text-center sm:text-right leading-relaxed max-w-sm sm:max-w-none">
              Donations are provisionally registered under Section 80G of the Indian Income Tax Act.
            </p>
          </div>

        </div>
      </footer>

      {/* COMPLIANCE OFFICIAL DOCUMENTS DRAWER / MODAL POPUP */}
      <AnimatePresence>
        {complianceDoc && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              className="bg-stone-50 text-neutral-900 rounded-2xl overflow-hidden max-w-2xl w-full border-4 border-stone-200 shadow-2xl relative max-h-[90vh] flex flex-col font-serif"
            >
              {/* Header */}
              <div className="bg-stone-800 text-stone-100 p-4 shrink-0 flex items-center justify-between font-sans">
                <div className="flex items-center gap-2">
                  <FileText className="w-5 h-5 text-amber-500" />
                  <span className="text-sm font-bold tracking-tight uppercase">Ministry / Department Document Transcription</span>
                </div>
                <button
                  onClick={() => setComplianceDoc(null)}
                  className="p-1.5 bg-white/10 hover:bg-white/20 rounded-lg text-white transition-all cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Certificate Canvas */}
              <div className="p-6 sm:p-10 overflow-y-auto space-y-6">
                
                {complianceDoc === 'cin' && (
                  <div className="space-y-4 border-2 border-stone-300 p-6 rounded-xl bg-white relative">
                    <div className="absolute top-4 right-4 bg-emerald-50 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded border border-emerald-200 uppercase font-sans">
                      Verify on mca.gov.in
                    </div>
                    
                    <div className="text-center pb-4 border-b border-stone-200">
                      <h4 className="text-lg font-bold uppercase tracking-tight text-stone-900">Government of India</h4>
                      <h5 className="text-sm font-bold uppercase tracking-wide text-stone-700">Ministry of Corporate Affairs</h5>
                      <p className="text-[10px] text-stone-500 font-sans italic">Central Registration Centre</p>
                      <h3 className="text-md font-bold mt-3 border-y-2 border-stone-400 py-2.5 bg-stone-50 text-stone-850">
                        Certificate of Incorporation
                      </h3>
                      <p className="text-[9px] text-stone-500 font-sans leading-relaxed mt-2">
                        [Pursuant to sub-section (2) of section 7 and sub-section (1) of section 8 of the Companies Act, 2013 (18 of 2013) and rule 18 of the Companies (Incorporation) Rules, 2014]
                      </p>
                    </div>

                    <p className="text-xs leading-relaxed text-justify">
                      I hereby certify that <strong className="bg-amber-100/60 text-stone-900 font-extrabold px-1.5 py-0.5 rounded">SOULRAYS SOCIAL FOUNDATION</strong> is incorporated on this <strong className="bg-amber-100/60 text-stone-900 font-extrabold px-1.5 py-0.5 rounded">TWENTY SIXTH day of MARCH TWO THOUSAND TWENTY FIVE (26/03/2025)</strong> under the Companies Act, 2013 (18 of 2013) and that the company is Company limited by shares.
                    </p>

                    <div className="border-t border-stone-200 pt-4 space-y-2 text-xs font-sans font-semibold">
                      <div className="flex justify-between">
                        <span className="text-stone-500">Corporate Identity Number (CIN):</span>
                        <span className="text-stone-950 font-mono font-bold select-all">{metadata.cin}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-stone-500">Permanent Account Number (PAN):</span>
                        <span className="text-stone-950 font-mono font-bold select-all">{metadata.pan}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-stone-500">Tax Deduction Number (TAN):</span>
                        <span className="text-stone-950 font-mono font-bold select-all">{metadata.tan}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-stone-500">License Number:</span>
                        <span className="text-stone-950 font-mono font-bold select-all">{metadata.licenceNum}</span>
                      </div>
                    </div>

                    <div className="pt-6 flex justify-between items-end border-t border-dashed border-stone-200">
                      <div className="text-[9px] text-stone-400 font-sans leading-none">
                        CRC Manesar, Haryana<br />
                        Date: 2025.03.26
                      </div>
                      <div className="text-right font-sans">
                        <span className="block text-xs font-bold text-stone-800">DS Ministry of Corporate Affairs</span>
                        <span className="text-[9px] text-stone-500 block mt-1">Registrar of Companies</span>
                      </div>
                    </div>
                  </div>
                )}

                {complianceDoc === '80g' && (
                  <div className="space-y-4 border-2 border-stone-300 p-6 rounded-xl bg-white relative">
                    <div className="absolute top-4 right-4 bg-emerald-50 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded border border-emerald-200 uppercase font-sans">
                      FORM NO. 10AC
                    </div>
                    
                    <div className="text-center pb-4 border-b border-stone-200">
                      <h4 className="text-md font-bold uppercase tracking-tight text-stone-900">Income Tax Department</h4>
                      <h5 className="text-xs font-bold uppercase text-stone-700">Ministry of Finance, Government of India</h5>
                      <h3 className="text-sm font-bold mt-2.5 border-y border-stone-300 py-2 bg-stone-50">
                        Order for Provisional Approval under Section 80G
                      </h3>
                    </div>

                    <div className="space-y-2 text-xs font-sans font-semibold">
                      <div className="grid grid-cols-2 border-b border-stone-100 py-1">
                        <span className="text-stone-500">Unique Registration Number (URN):</span>
                        <span className="text-stone-900 font-mono font-bold">ABPCS7063QF20251</span>
                      </div>
                      <div className="grid grid-cols-2 border-b border-stone-100 py-1">
                        <span className="text-stone-500">Section & Sub-section:</span>
                        <span className="text-stone-900">Clause (iv) of first proviso to sub-section (5) of section 80G</span>
                      </div>
                      <div className="grid grid-cols-2 border-b border-stone-100 py-1">
                        <span className="text-stone-500">Date of Provisional Approval:</span>
                        <span className="text-stone-900">17-06-2025</span>
                      </div>
                      <div className="grid grid-cols-2 border-b border-stone-100 py-1">
                        <span className="text-stone-500">Assessment Years:</span>
                        <span className="text-amber-700 font-bold">From AY 2026-27 to AY 2028-29</span>
                      </div>
                    </div>

                    <p className="text-[11px] text-stone-600 leading-relaxed text-justify italic">
                      "After considering the application of the applicant and material available on record, the applicant is hereby granted provisional approval with effect from the assessment year mentioned at serial no 8 above subject to the conditions."
                    </p>
                  </div>
                )}

                {complianceDoc === '12a' && (
                  <div className="space-y-4 border-2 border-stone-300 p-6 rounded-xl bg-white relative">
                    <div className="absolute top-4 right-4 bg-emerald-50 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded border border-emerald-200 uppercase font-sans">
                      FORM NO. 10AC
                    </div>
                    
                    <div className="text-center pb-4 border-b border-stone-200">
                      <h4 className="text-md font-bold uppercase tracking-tight text-stone-900">Income Tax Department</h4>
                      <h5 className="text-xs font-bold uppercase text-stone-700">Ministry of Finance, Government of India</h5>
                      <h3 className="text-sm font-bold mt-2.5 border-y border-stone-300 py-2 bg-stone-50">
                        Order for Provisional Registration under Section 12A
                      </h3>
                    </div>

                    <div className="space-y-2 text-xs font-sans font-semibold">
                      <div className="grid grid-cols-2 border-b border-stone-100 py-1">
                        <span className="text-stone-500">Unique Registration Number (URN):</span>
                        <span className="text-stone-900 font-mono font-bold">ABPCS7063QE20251</span>
                      </div>
                      <div className="grid grid-cols-2 border-b border-stone-100 py-1">
                        <span className="text-stone-500">Section & Sub-section:</span>
                        <span className="text-stone-900">Sub-clause (vi) of clause (ac) of sub-section (1) of section 12A</span>
                      </div>
                      <div className="grid grid-cols-2 border-b border-stone-100 py-1">
                        <span className="text-stone-500">Date of Registration:</span>
                        <span className="text-stone-900">17-06-2025</span>
                      </div>
                      <div className="grid grid-cols-2 border-b border-stone-100 py-1">
                        <span className="text-stone-500">Assessment Years:</span>
                        <span className="text-amber-700 font-bold">From AY 2026-27 to AY 2028-29</span>
                      </div>
                    </div>

                    <p className="text-[11px] text-stone-600 leading-relaxed text-justify italic">
                      "The applicant is provisionally registered as a charitable institution under the Indian Income Tax Act 1961 with effect from June 2025."
                    </p>
                  </div>
                )}

                {complianceDoc === 'darpan' && (
                  <div className="space-y-4 border-2 border-stone-300 p-6 rounded-xl bg-white relative font-sans text-xs">
                    <div className="absolute top-4 right-4 bg-emerald-50 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded border border-emerald-200 uppercase">
                      Active Portal
                    </div>
                    
                    <div className="text-center pb-4 border-b border-stone-200 font-serif">
                      <h4 className="text-md font-bold uppercase text-stone-900">NITI Aayog, Government of India</h4>
                      <h3 className="text-sm font-bold mt-2 border-y border-stone-300 py-2 bg-stone-50">
                        NGO DARPAN Registration Record
                      </h3>
                    </div>

                    <div className="space-y-3 font-semibold">
                      <div className="flex justify-between py-1 border-b border-stone-50">
                        <span className="text-stone-500">DARPAN Unique ID:</span>
                        <span className="text-stone-900 font-mono font-bold select-all">{metadata.darpanId}</span>
                      </div>
                      <div className="flex justify-between py-1 border-b border-stone-50">
                        <span className="text-stone-500">Registration Date:</span>
                        <span className="text-stone-900">17-04-2025</span>
                      </div>
                      <div className="flex justify-between py-1 border-b border-stone-50">
                        <span className="text-stone-500">Organization Name:</span>
                        <span className="text-stone-900 font-serif">SOULRAYS SOCIAL FOUNDATION</span>
                      </div>
                      <div className="flex justify-between py-1 border-b border-stone-50">
                        <span className="text-stone-500">Registered Office Coordinates:</span>
                        <span className="text-stone-900 font-mono">26.350258, 92.703002</span>
                      </div>
                      <div className="flex justify-between py-1 border-b border-stone-50">
                        <span className="text-stone-500">Primary Contact Email:</span>
                        <span className="text-stone-900">{metadata.email}</span>
                      </div>
                    </div>

                    <div className="bg-emerald-50/50 p-3 rounded-lg border border-emerald-100 mt-2 text-[10px] leading-relaxed text-emerald-950 font-medium">
                      <strong>NITI Aayog Verification Status:</strong> The NGO is fully declared and linked on the central DARPAN portal. This ID is mandatory for receiving central grants or coordinating official governmental welfare acts.
                    </div>
                  </div>
                )}

              </div>

              {/* Footer */}
              <div className="bg-stone-100 p-4 shrink-0 flex justify-end font-sans">
                <button
                  onClick={() => setComplianceDoc(null)}
                  className="bg-stone-800 hover:bg-stone-900 text-white font-bold py-2 px-4 rounded-xl text-xs transition-all cursor-pointer"
                >
                  Close Inspection
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}


import { Navigation } from './components/Navigation';
import { GlassmorphicCard } from './components/GlassmorphicCard';
import { BehanceProjects } from './components/BehanceProjects';
import { 
  Mail,
  Linkedin,
  ExternalLink,
  Award,
  Star,
  TrendingUp,
  Users,
  Zap,
  Briefcase,
  Palette,
  Mic,
  Sparkles,
  Instagram
} from 'lucide-react';
import profileImage from 'figma:asset/c56aa53e450d09d18391244e0047da8237d4c7b8.png';

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-neutral-950 via-stone-950 to-black text-white overflow-hidden">
      <Navigation />
      
      {/* Hero Section */}
      <section id="about" className="relative min-h-screen flex items-center justify-center px-6 pt-32 pb-20">
        {/* Subtle gradient orbs */}
        <div className="absolute top-40 left-20 w-[500px] h-[500px] bg-amber-900/10 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-40 right-20 w-[500px] h-[500px] bg-stone-700/10 rounded-full blur-[120px]"></div>
        
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center relative z-10">
          {/* Left side - Text content */}
          <div className="order-2 md:order-1">
            <div className="mb-8">
              <div 
                className="inline-block backdrop-blur-2xl bg-white/5 border border-amber-900/20 rounded-2xl px-6 py-3 mb-6"
                style={{ backdropFilter: 'blur(24px)' }}
              >
                <span className="text-amber-200/60 tracking-widest uppercase">Portfolio 2025</span>
              </div>
            </div>
            
            <h1 className="text-5xl md:text-7xl mb-6 tracking-tight">
              <span className="bg-gradient-to-r from-amber-200 via-stone-300 to-neutral-100 bg-clip-text text-transparent">
                PRAMOD
              </span>
              <br />
              <span className="bg-gradient-to-r from-neutral-100 via-stone-300 to-amber-200 bg-clip-text text-transparent">
                LAKSHAN
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl mb-4 text-amber-100/70 max-w-xl tracking-wide">
              Designer & Integrated Content Specialist
            </p>
            
            <p className="text-lg mb-12 text-neutral-300/50 max-w-xl">
              Crafting visual stories and sonic experiences that resonate
            </p>
            
            <div className="flex flex-wrap gap-4 mb-12">
              <a 
                href="#projects" 
                className="px-8 py-4 bg-gradient-to-r from-amber-600 to-amber-800 text-white rounded-full hover:from-amber-500 hover:to-amber-700 transition-all shadow-xl shadow-amber-900/30"
              >
                View Portfolio
              </a>
              <a 
                href="#contact" 
                className="px-8 py-4 backdrop-blur-2xl bg-white/10 border border-amber-900/30 rounded-full hover:bg-white/15 transition-all"
                style={{ backdropFilter: 'blur(24px)' }}
              >
                Get in Touch
              </a>
            </div>

            <div className="flex items-center gap-3 text-neutral-400/60">
              <Mail size={16} />
              <span className="text-sm">pramod970520@gmail.com</span>
            </div>
          </div>

          {/* Right side - Profile Image */}
          <div className="order-1 md:order-2 flex justify-center md:justify-end">
            <div className="relative w-full max-w-md">
              <div 
                className="relative backdrop-blur-2xl bg-gradient-to-br from-amber-900/20 to-stone-900/20 border border-amber-900/30 rounded-3xl overflow-hidden shadow-2xl"
                style={{ backdropFilter: 'blur(24px)' }}
              >
                <img
                  src={profileImage}
                  alt="Pramod Lakshan"
                  className="w-full h-auto object-cover"
                />
                {/* Chrome overlay effect */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Knowledge & Design Mastery */}
      <section id="expertise" className="relative px-6 py-32">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl mb-4 tracking-tight">
              Core Knowledge & Design Mastery
            </h2>
            <p className="text-neutral-400/50 max-w-2xl mx-auto">
              Comprehensive expertise acquired through intensive self-study and practical application
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Advanced Visual Design */}
            <GlassmorphicCard>
              <div className="mb-6">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-amber-700/20 border border-amber-700/30 rounded-full mb-4">
                  <Palette size={16} className="text-amber-400" />
                  <span className="text-sm text-amber-300">2022 – Present</span>
                </div>
                <h3 className="text-2xl mb-3">Advanced Visual Design Specialization</h3>
                <p className="text-neutral-400/60 mb-6">Self-Directed</p>
                <p className="text-neutral-300/70 mb-6">
                  Comprehensive mastery of industry-standard design theory, principles, and commercial workflow acquired through intensive self-study and practical application.
                </p>
                <div className="space-y-2">
                  <p className="text-sm text-neutral-300/80">
                    <span className="text-amber-400">Core Disciplines:</span> Advanced Typography, Color Theory for Print & Digital, Digital Layout Systems, and Digital & Print Production Management.
                  </p>
                </div>
              </div>
            </GlassmorphicCard>

            {/* Commercial Branding */}
            <GlassmorphicCard>
              <div className="mb-6">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-stone-700/20 border border-stone-700/30 rounded-full mb-4">
                  <Briefcase size={16} className="text-stone-400" />
                  <span className="text-sm text-stone-300">Acquired 2023</span>
                </div>
                <h3 className="text-2xl mb-3">Commercial Branding & Identity Expertise</h3>
                <p className="text-neutral-400/60 mb-6">Independent Training</p>
                <p className="text-neutral-300/70 mb-6">
                  Intensive independent training focused on developing scalable visual identities for global businesses.
                </p>
                <div className="space-y-2">
                  <p className="text-sm text-neutral-300/80">
                    <span className="text-stone-400">Expertise:</span> Creation of comprehensive logo systems, visual identity guidelines, and brand application across diverse media platforms.
                  </p>
                </div>
              </div>
            </GlassmorphicCard>

            {/* Pre-Press & Production */}
            <GlassmorphicCard>
              <div className="mb-6">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-neutral-700/20 border border-neutral-700/30 rounded-full mb-4">
                  <Sparkles size={16} className="text-neutral-400" />
                  <span className="text-sm text-neutral-300">Applied since 2021</span>
                </div>
                <h3 className="text-2xl mb-3">Pre-Press & Digital Production Specialization</h3>
                <p className="text-neutral-400/60 mb-6">Practical Application</p>
                <p className="text-neutral-300/70 mb-6">
                  In-depth practical study and application of digital file preparation, quality control, and export standards for commercial projects.
                </p>
                <div className="space-y-2">
                  <p className="text-sm text-neutral-300/80">
                    <span className="text-amber-500">Focus:</span> Ensuring color accuracy (CMYK/RGB conversion), correct file structure, and technical readiness for vendor handover.
                  </p>
                </div>
              </div>
            </GlassmorphicCard>

            {/* Sublimation */}
            <GlassmorphicCard>
              <div className="mb-6">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-amber-800/20 border border-amber-800/30 rounded-full mb-4">
                  <Zap size={16} className="text-amber-400" />
                  <span className="text-sm text-amber-300">Applied since 2023</span>
                </div>
                <h3 className="text-2xl mb-3">Sublimation & Digital Transfer Technology</h3>
                <p className="text-neutral-400/60 mb-6">Specialized Knowledge</p>
                <p className="text-neutral-300/70">
                  Specialized knowledge in creating and preparing high-fidelity assets specifically for sublimation and heat-transfer processes.
                </p>
              </div>
            </GlassmorphicCard>
          </div>
        </div>
      </section>

      {/* About Me */}
      <section id="skills" className="relative px-6 py-32 bg-black/20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl mb-4 tracking-tight">
              About Me
            </h2>
            <p className="text-neutral-400/50 max-w-2xl mx-auto">
              A passionate designer blending creativity with technical excellence
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <GlassmorphicCard>
              <h3 className="text-2xl mb-6 text-amber-300">Design Philosophy</h3>
              <p className="text-neutral-300/70 leading-relaxed mb-4">
                I believe in creating designs that not only look beautiful but serve a purpose. My approach combines advanced typography, color theory, and digital production expertise to deliver visual solutions that resonate with audiences and drive results.
              </p>
              <p className="text-neutral-300/70 leading-relaxed">
                Through intensive self-study and over 480 real-world projects, I've developed a comprehensive understanding of both digital and print design, specializing in brand identity, packaging design, and production-ready file preparation.
              </p>
            </GlassmorphicCard>

            <GlassmorphicCard>
              <h3 className="text-2xl mb-6 text-stone-300">Technical Expertise</h3>
              <p className="text-neutral-300/70 leading-relaxed mb-4">
                My toolkit spans industry-standard software including Adobe Illustrator, Photoshop, and modern platforms like Canva. I'm proficient in pre-press production, ensuring perfect color accuracy through CMYK/RGB conversion, and specializing in sublimation printing techniques for merchandise and apparel.
              </p>
              <p className="text-neutral-300/70 leading-relaxed">
                Beyond visual design, I bring audio production capabilities with FL Studio and Ableton Live, creating integrated multimedia experiences that combine stunning visuals with professional sound design.
              </p>
            </GlassmorphicCard>

            <GlassmorphicCard>
              <h3 className="text-2xl mb-6 text-neutral-300">AI & Innovation</h3>
              <p className="text-neutral-300/70 leading-relaxed mb-4">
                I'm at the forefront of AI-assisted design, leveraging tools like Midjourney, Stable Diffusion, and DALL-E to accelerate concept development. Through advanced prompt engineering, I've reduced client approval timelines by 40% while maintaining the highest quality standards.
              </p>
              <p className="text-neutral-300/70 leading-relaxed">
                This integration of AI doesn't replace creativity—it amplifies it, allowing me to explore more concepts, iterate faster, and deliver exceptional results within tight deadlines.
              </p>
            </GlassmorphicCard>

            <GlassmorphicCard>
              <h3 className="text-2xl mb-6 text-amber-400">Client-Focused Approach</h3>
              <p className="text-neutral-300/70 leading-relaxed mb-4">
                With a proven track record on platforms like Fiverr and Upwork, I've maintained top-rated status and 5-star satisfaction ratings across hundreds of international projects. My clients appreciate my visual storytelling abilities, creative problem-solving skills, and commitment to collaborative partnerships.
              </p>
              <p className="text-neutral-300/70 leading-relaxed">
                I'm fluent in English and Sinhala, enabling me to work effectively with diverse global teams while bringing a unique cultural perspective to every project.
              </p>
            </GlassmorphicCard>
          </div>
        </div>
      </section>

      {/* Professional Experience */}
      <section id="experience" className="relative px-6 py-32">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl mb-4 tracking-tight">
              Professional Experience
            </h2>
            <p className="text-neutral-400/50 max-w-2xl mx-auto">
              Freelance & Contract Work
            </p>
          </div>

          <div className="space-y-8">
            {/* Designer - Fiverr & Upwork */}
            <GlassmorphicCard>
              <div className="mb-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-2xl mb-2">Designer (Freelance)</h3>
                    <p className="text-neutral-400/60">Fiverr & Upwork Platforms</p>
                  </div>
                  <div className="text-right">
                    <p className="text-neutral-400/60">2021 – Present</p>
                  </div>
                </div>
              </div>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <div className="mt-1">
                    <Star size={18} className="text-amber-400" />
                  </div>
                  <p className="text-neutral-300/80">
                    Successfully managed and executed over <span className="text-amber-400">480 high-value design projects</span> (average contract exceeding $150) for international clients, maintaining top-rated status and 5-star client satisfaction across major platforms.
                  </p>
                </li>
                <li className="flex items-start gap-3">
                  <div className="mt-1">
                    <Zap size={18} className="text-stone-400" />
                  </div>
                  <p className="text-neutral-300/80">
                    Integrated professional AI image and video generation tools (Midjourney, Stable Diffusion) into concept development, reducing client approval timelines by <span className="text-stone-400">40%</span> through rapid visual prototyping.
                  </p>
                </li>
                <li className="flex items-start gap-3">
                  <div className="mt-1">
                    <Mic size={18} className="text-neutral-400" />
                  </div>
                  <p className="text-neutral-300/80">
                    Provided integrated creative solutions by designing visuals and simultaneously preparing optimized, clear audio for video projects and promotional ads.
                  </p>
                </li>
                <li className="flex items-start gap-3">
                  <div className="mt-1">
                    <TrendingUp size={18} className="text-amber-500" />
                  </div>
                  <p className="text-neutral-300/80">
                    Contributed visual collateral and marketing materials for product launches, resulting in up to a <span className="text-amber-500">35% increase in pre-order engagement</span> for multiple clients.
                  </p>
                </li>
                <li className="flex items-start gap-3">
                  <div className="mt-1">
                    <Briefcase size={18} className="text-neutral-400/60" />
                  </div>
                  <p className="text-neutral-300/80">
                    Managed the full design lifecycle from concept creation and client pitching through revision cycles and final delivery.
                  </p>
                </li>
                <li className="flex items-start gap-3">
                  <div className="mt-1">
                    <Sparkles size={18} className="text-neutral-400/60" />
                  </div>
                  <p className="text-neutral-300/80">
                    Developed high-resolution final files and documentation (spec sheets) ready for both digital deployment and pre-press vendor handover.
                  </p>
                </li>
              </ul>
            </GlassmorphicCard>

            {/* Branding & Marketing Designer */}
            <GlassmorphicCard>
              <div className="mb-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-2xl mb-2">Branding & Marketing Designer</h3>
                    <p className="text-neutral-400/60">Fiverr Platform</p>
                  </div>
                </div>
              </div>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <div className="mt-1">
                    <TrendingUp size={18} className="text-amber-400" />
                  </div>
                  <p className="text-neutral-300/80">
                    Designed and optimized sales support materials, including high-impact pitch decks and marketing flyers, resulting in a <span className="text-amber-400">12% improvement in lead conversion rates</span>.
                  </p>
                </li>
                <li className="flex items-start gap-3">
                  <div className="mt-1">
                    <Sparkles size={18} className="text-stone-400" />
                  </div>
                  <p className="text-neutral-300/80">
                    Leveraged advanced prompt engineering to generate complex background textures and abstract assets, which were composited and refined in Photoshop for final creative output.
                  </p>
                </li>
                <li className="flex items-start gap-3">
                  <div className="mt-1">
                    <Palette size={18} className="text-neutral-400" />
                  </div>
                  <p className="text-neutral-300/80">
                    Specialized in creating high-fidelity, color-accurate assets for merchandise, apparel, and promotional items requiring sublimation printing.
                  </p>
                </li>
                <li className="flex items-start gap-3">
                  <div className="mt-1">
                    <Users size={18} className="text-neutral-400/60" />
                  </div>
                  <p className="text-neutral-300/80">
                    Collaborated closely with copywriters and marketing managers to translate complex campaign goals into effective visual solutions.
                  </p>
                </li>
                <li className="flex items-start gap-3">
                  <div className="mt-1">
                    <Briefcase size={18} className="text-neutral-400/60" />
                  </div>
                  <p className="text-neutral-300/80">
                    Managed pre-press file preparation (CMYK conversion, bleeds, margins) to ensure perfect color accuracy and quality control for vendor printing.
                  </p>
                </li>
              </ul>
            </GlassmorphicCard>

            {/* Junior Design Associate */}
            <GlassmorphicCard>
              <div className="mb-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-2xl mb-2">Junior Design Associate (Contract)</h3>
                    <p className="text-neutral-400/60">Local Design & Merchandising Firm</p>
                  </div>
                  <div className="text-right">
                    <p className="text-neutral-400/60">6-Month Term</p>
                  </div>
                </div>
              </div>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <div className="mt-1">
                    <Briefcase size={18} className="text-amber-400" />
                  </div>
                  <p className="text-neutral-300/80">
                    Provided dedicated design support for a team managing 8 key corporate social media accounts, focusing on rapid asset creation and adaptation.
                  </p>
                </li>
                <li className="flex items-start gap-3">
                  <div className="mt-1">
                    <TrendingUp size={18} className="text-stone-400" />
                  </div>
                  <p className="text-neutral-300/80">
                    Created compelling visual content, including campaign banners, engaging social assets, and retouched photography, increasing average post engagement by <span className="text-stone-400">18%</span>.
                  </p>
                </li>
                <li className="flex items-start gap-3">
                  <div className="mt-1">
                    <Sparkles size={18} className="text-neutral-400" />
                  </div>
                  <p className="text-neutral-300/80">
                    Gained specialized hands-on experience in preparing production-ready files for physical goods (mugs, apparel) using sublimation printing techniques.
                  </p>
                </li>
                <li className="flex items-start gap-3">
                  <div className="mt-1">
                    <Palette size={18} className="text-neutral-400/60" />
                  </div>
                  <p className="text-neutral-300/80">
                    Adhered strictly to client brand guidelines while developing new, innovative visual directions for seasonal campaigns.
                  </p>
                </li>
              </ul>
            </GlassmorphicCard>

            {/* Audio & Post-Production Specialist */}
            <GlassmorphicCard>
              <div className="mb-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-2xl mb-2">Audio & Post-Production Specialist</h3>
                    <p className="text-neutral-400/60">Independent Work</p>
                  </div>
                  <div className="text-right">
                    <p className="text-neutral-400/60">2021 �� Present</p>
                  </div>
                </div>
              </div>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <div className="mt-1">
                    <Mic size={18} className="text-amber-400" />
                  </div>
                  <p className="text-neutral-300/80">
                    Mastered end-to-end audio post-production for digital marketing content (ads, podcasts, explainer videos), ensuring broadcast-ready quality and sonic consistency.
                  </p>
                </li>
                <li className="flex items-start gap-3">
                  <div className="mt-1">
                    <Zap size={18} className="text-stone-400" />
                  </div>
                  <p className="text-neutral-300/80">
                    Applied advanced digital signal processing (DSP) and mixing techniques to optimize voiceovers and sound effects for video and digital advertising campaigns.
                  </p>
                </li>
                <li className="flex items-start gap-3">
                  <div className="mt-1">
                    <Sparkles size={18} className="text-neutral-400" />
                  </div>
                  <p className="text-neutral-300/80">
                    Utilized advanced digital audio workstations (DAWs) to optimize sonic quality and adhere to industry standard loudness levels.
                  </p>
                </li>
                <li className="flex items-start gap-3">
                  <div className="mt-1">
                    <Briefcase size={18} className="text-neutral-400/60" />
                  </div>
                  <p className="text-neutral-300/80">
                    Managed the full production workflow, including project intake, creative consultation, final mix delivery, and revision cycles.
                  </p>
                </li>
              </ul>
            </GlassmorphicCard>
          </div>
        </div>
      </section>

      {/* Portfolio Projects */}
      <section id="projects" className="relative px-6 py-32">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl mb-4 tracking-tight">
              Portfolio
            </h2>
            <p className="text-neutral-400/50 max-w-2xl mx-auto mb-8">
              Explore my latest work from Behance
            </p>
            <a 
              href="https://www.behance.net/promodsubasinghe" 
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 backdrop-blur-2xl bg-white/5 border border-amber-900/30 rounded-full hover:bg-white/10 transition-all"
              style={{ backdropFilter: 'blur(24px)' }}
            >
              View Full Portfolio on Behance
              <ExternalLink size={16} />
            </a>
          </div>

          <BehanceProjects />
        </div>
      </section>

      {/* Awards */}
      <section className="relative px-6 py-32">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl mb-4 tracking-tight">
              Awards & Recognition
            </h2>
          </div>

          <GlassmorphicCard className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-amber-500 to-amber-700 rounded-full mb-6">
              <Award className="text-white" size={32} />
            </div>
            <h3 className="text-2xl mb-3">Top Seller Recognition</h3>
            <p className="text-neutral-400/60 mb-2">Fiverr Platform</p>
            <p className="text-neutral-300/80">
              Sustained 5-Star Client Satisfaction and High Sales Volume
            </p>
          </GlassmorphicCard>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="relative px-6 py-32 bg-black/20">
        <div className="max-w-4xl mx-auto">
          <GlassmorphicCard className="text-center">
            <h2 className="text-4xl md:text-5xl mb-6 tracking-tight">
              Let's Work Together
            </h2>
            <p className="text-neutral-400/60 mb-12 max-w-2xl mx-auto">
              Ready to create something extraordinary? I'm available for freelance projects and collaborations.
            </p>
            
            <div className="mb-8">
              <a 
                href="mailto:pramod970520@gmail.com"
                className="inline-flex items-center justify-center gap-3 px-8 py-4 backdrop-blur-2xl bg-white/5 border border-amber-900/30 rounded-2xl hover:bg-white/10 transition-all"
                style={{ backdropFilter: 'blur(24px)' }}
              >
                <Mail size={20} />
                <span>pramod970520@gmail.com</span>
              </a>
            </div>

            <div className="flex flex-wrap justify-center gap-4">
              <a 
                href="https://www.behance.net/promodsubasinghe"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-amber-600 to-amber-800 text-white rounded-full hover:from-amber-500 hover:to-amber-700 transition-all shadow-xl shadow-amber-900/30"
              >
                <ExternalLink size={18} />
                Behance
              </a>
              <a 
                href="https://www.linkedin.com/in/pramod150yd"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-4 backdrop-blur-2xl bg-white/10 border border-amber-900/30 rounded-full hover:bg-white/15 transition-all"
                style={{ backdropFilter: 'blur(24px)' }}
              >
                <Linkedin size={18} />
                LinkedIn
              </a>
              <a 
                href="https://www.instagram.com/promodsubasinghe"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-4 backdrop-blur-2xl bg-white/10 border border-amber-900/30 rounded-full hover:bg-white/15 transition-all"
                style={{ backdropFilter: 'blur(24px)' }}
              >
                <Instagram size={18} />
                Instagram
              </a>
              <a 
                href="https://x.com/PromodSubsinghe"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-4 backdrop-blur-2xl bg-white/10 border border-amber-900/30 rounded-full hover:bg-white/15 transition-all"
                style={{ backdropFilter: 'blur(24px)' }}
              >
                <svg className="w-[18px] h-[18px]" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
                X (Twitter)
              </a>
            </div>
          </GlassmorphicCard>

          <div className="text-center mt-16 text-neutral-500/40">
            <p>© 2025 Pramod Lakshan. All rights reserved.</p>
          </div>
        </div>
      </section>
    </div>
  );
}

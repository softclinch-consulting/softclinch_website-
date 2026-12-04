"use client";
import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { Shield, Cpu, Database, MessageSquare, CheckCircle2, Plug, TrendingUp, Settings, Zap, ArrowRight, MessageCircle } from 'lucide-react';
import { assetPath } from '@/lib/asset';

const MissionVision = () => (
  <section className="relative py-24 bg-brand-navy rounded-[3rem] mb-32 overflow-hidden">
    {/* Background glow */}
    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[200px] bg-brand-navy/30 blur-[100px] rounded-full pointer-events-none" />

    <div className="max-w-5xl mx-auto px-8 relative z-10">
      {/* Section label */}
      <div className="text-center mb-16">
        <span className="inline-block px-4 py-1.5 rounded-full bg-white/10 text-white/60 text-xs font-bold uppercase tracking-widest">
          What Drives Us
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Mission Card */}
        <div className="group relative bg-white/5 border border-white/10 rounded-3xl p-10 hover:bg-white/10 hover:-translate-y-1 transition-all duration-300 overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-brand-navy to-[#1e3a5f] opacity-70 group-hover:opacity-100 transition-opacity" />
          {/* Decorative large number */}
          <div className="absolute -top-4 -right-2 text-[8rem] font-display font-black text-white/5 select-none leading-none">01</div>
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-brand-navy/40 border border-brand-navy/60 mb-6">
            <span className="text-white font-black font-display text-lg">M</span>
          </div>
          <h2 className="text-2xl font-display font-bold text-white mb-4">Our Mission</h2>
          <p className="text-slate-400 leading-relaxed group-hover:text-slate-300 transition-colors">
            To empower enterprises through engineering excellence, providing robust digital systems that bridge the gap between complex business challenges and high-performance technology solutions.
          </p>
        </div>

        {/* Vision Card */}
        <div className="group relative bg-white/5 border border-white/10 rounded-3xl p-10 hover:bg-white/10 hover:-translate-y-1 transition-all duration-300 overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#A23B2A] to-[#c0483a] opacity-70 group-hover:opacity-100 transition-opacity" />
          {/* Decorative large number */}
          <div className="absolute -top-4 -right-2 text-[8rem] font-display font-black text-white/5 select-none leading-none">02</div>
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-[#A23B2A]/30 border border-[#A23B2A]/50 mb-6">
            <span className="text-white font-black font-display text-lg">V</span>
          </div>
          <h2 className="text-2xl font-display font-bold text-white mb-4">Our Vision</h2>
          <p className="text-slate-400 leading-relaxed group-hover:text-slate-300 transition-colors">
            To be the global leader in enterprise technology consulting, recognized for our product-first mindset and our ability to architect the future of digital communication and system integration.
          </p>
        </div>
      </div>
    </div>
  </section>
);


const Values = () => {
  const valuesList = [
    {
      title: 'Engineering Excellence',
      desc: 'We prioritize robust, production-grade code over quick fixes, ensuring clean, scalable, and maintainable software systems.',
      icon: <Cpu size={24} />,
      accentColor: 'from-[#003366] to-[#0055aa]',
      borderHover: 'hover:border-[#003366]/40'
    },
    {
      title: 'Client-Centricity',
      desc: 'Your business goals are the primary driver of our technical decisions, aligning execution directly with business results.',
      icon: <TrendingUp size={24} />,
      accentColor: 'from-[#A23B2A] to-[#c0483a]',
      borderHover: 'hover:border-[#A23B2A]/40'
    },
    {
      title: 'Security-First',
      desc: 'Data integrity, privacy, and system security are baked into the core architecture of every single product we build.',
      icon: <Shield size={24} />,
      accentColor: 'from-[#003366] to-[#0055aa]',
      borderHover: 'hover:border-[#003366]/40'
    },
    {
      title: 'Continuous Innovation',
      desc: 'We stay ahead of the curve in generative AI, business workflow automation, and modern enterprise technologies.',
      icon: <Zap size={24} />,
      accentColor: 'from-[#A23B2A] to-[#c0483a]',
      borderHover: 'hover:border-[#A23B2A]/40'
    }
  ];

  return (
    <section className="py-12 relative overflow-hidden">
      {/* Decorative blurred background lights */}
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-[#003366]/5 blur-[100px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#A23B2A]/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="text-center mb-20 relative z-10">
        <span className="inline-block px-4 py-1.5 rounded-full bg-slate-100 text-[#003366] text-xs font-bold uppercase tracking-widest mb-4">
          Core Principles
        </span>
        <h2 className="text-3xl lg:text-5xl font-display font-bold text-slate-900 mb-6">Our Core Values</h2>
        <p className="text-slate-600 max-w-xl mx-auto text-lg">
          The principles that guide every line of code we write and every strategy we design.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
        {valuesList.map((value, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
            className={`group relative bg-white border border-slate-200/80 p-8 rounded-[2rem] shadow-sm ${value.borderHover} hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between`}
          >
            {/* Top accent line */}
            <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${value.accentColor} opacity-0 group-hover:opacity-100 transition-opacity rounded-t-[2rem]`} />

            <div>
              {/* Icon Container with dynamic glow */}
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${value.accentColor} text-white flex items-center justify-center mb-8 shadow-lg transition-transform duration-300 group-hover:scale-110`}>
                {value.icon}
              </div>

              <h4 className="font-display font-bold text-xl text-slate-900 mb-4 group-hover:text-slate-800 transition-colors">
                {value.title}
              </h4>
              <p className="text-slate-600 text-sm leading-relaxed mb-6">
                {value.desc}
              </p>
            </div>

            {/* Bottom step count */}
            <div className="flex justify-between items-center pt-4 border-t border-slate-100">
              <span className="text-xs uppercase tracking-wider text-slate-400 font-bold">Priority</span>
              <span className="text-lg font-mono font-black text-slate-300 group-hover:text-slate-400 transition-colors">
                0{i + 1}
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

const ClientLogos = () => {
  const clients = [
    { name: 'Prenora Investment Holding', logoPath: '/client-logos/sc-clients-001.webp', bg: 'bg-white' },
    { name: 'Rane', logoPath: '/client-logos/sc-clients-002.webp', bg: 'bg-white' },
    { name: 'NTT DATA', logoPath: '/client-logos/sc-clients-003.webp', bg: 'bg-white' },
    { name: 'Fujitsu', logoPath: '/client-logos/sc-clients-004.webp', bg: 'bg-white' },
    // TODO: Replace with verified real client names once confirmed with client permissions
    { name: 'Digitide', logoPath: '/client-logos/client-logo-007.webp', bg: 'bg-white' },
    { name: 'Stobay', logoPath: '/client-logos/client-logo-008.webp', bg: 'bg-white' },
  ];

  return (
    <section className="py-24 bg-slate-50 rounded-[3rem] overflow-hidden">
      <div className="max-w-7xl mx-auto px-8">
        <div className="text-center mb-16">
          <p className="text-sm uppercase tracking-[0.3em] text-slate-500 font-bold mb-4">Trusted by our clients</p>
          <h2 className="text-3xl lg:text-4xl font-display font-bold text-slate-900">Clients We Serve</h2>
          <p className="text-slate-600 max-w-2xl mx-auto mt-4">
            We partner with established brands and growing enterprises to deliver mission-critical systems, automation, and digital transformation.
          </p>
        </div>

        <div className="relative mb-12 overflow-hidden rounded-[2rem] border border-slate-200 bg-white/80 py-5 shadow-sm">
          <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-slate-50 to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-slate-50 to-transparent" />
          <motion.div
            className="flex w-max gap-4"
            animate={{ x: ['0%', '-50%'] }}
            transition={{ duration: 22, ease: 'linear', repeat: Infinity }}
          >
            {[...clients, ...clients].map((client, index) => (
              <div
                key={`${client.name}-${index}`}
                aria-hidden={index >= clients.length ? "true" : undefined}
                className="flex min-w-[180px] items-center justify-center rounded-2xl border border-slate-200 bg-slate-50 px-6 py-5"
              >
                <Image
                  src={assetPath(client.logoPath)}
                  alt={index >= clients.length ? "" : client.name}
                  width={112}
                  height={56}
                  loading="lazy"
                  className="h-14 w-28 object-contain"
                />
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Timeline = () => (
  <section className="pt-12 pb-24  border-t border-slate-100">
    <div className="text-center mb-20">
      <h2 className="text-3xl lg:text-4xl font-display font-bold text-slate-900 mb-4">Our Roadmap & Journey</h2>
      <p className="text-slate-600 max-w-2xl mx-auto">Evolution from consulting to product innovation, following industry trends and market demands</p>
    </div>

    <div className="max-w-6xl mx-auto px-4">
      {/* Horizontal Roadmap */}
      <div className="relative">
        {/* Progress Line */}
        <div className="hidden lg:block absolute top-[2.5rem] left-[10%] right-[10%] h-1 bg-gradient-to-r from-brand-navy via-brand-navy to-[#A23B2A] -z-10 pointer-events-none" />

        {/* Roadmap Items */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
          {[
            {
              year: '2016',
              title: 'SAP Implementation & Consulting',
              desc: 'Founded as specialized SAP consulting boutique delivering enterprise-grade implementations.',
              status: 'completed',
              Icon: Plug,
              trend: 'Enterprise Transformation'
            },
            {
              year: '2021',
              title: 'Digital Marketing Expansion',
              desc: 'Expanded into comprehensive digital marketing solutions for global enterprises and SMBs.',
              status: 'completed',
              Icon: TrendingUp,
              trend: 'Digital-First Strategy'
            },
            {
              year: '2024',
              title: 'Custom Software Development',
              desc: 'Launched custom software development services with bespoke SaaS and web applications.',
              status: 'completed',
              Icon: Settings,
              trend: 'Cloud-Native Solutions'
            },
            {
              year: '2026',
              title: 'Inaiwazhi Product Launch',
              desc: 'Launched proprietary WhatsApp automation platform for enterprise communication.',
              status: 'active',
              Icon: Zap,
              trend: 'AI-Powered Automation',
              highlight: true
            }
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              viewport={{ once: true }}
              className="flex flex-col items-center h-full"
            >
              {/* Dot Marker */}
              <div className={`w-20 h-20 rounded-full flex items-center justify-center mb-6 relative z-20 border-4 transition-all duration-300 flex-shrink-0 ${item.highlight
                  ? 'bg-[#A23B2A] border-[#A23B2A] shadow-lg shadow-[#A23B2A]/50 scale-110'
                  : 'bg-brand-navy border-brand-navy'
                }`}>
                <item.Icon size={48} className="text-white" strokeWidth={1.5} />
              </div>

              {/* Card */}
              <div className={`w-full flex-grow flex flex-col p-6 rounded-2xl text-center transition-all duration-300 ${item.highlight
                  ? 'bg-gradient-to-b from-[#A23B2A]/10 to-[#A23B2A]/5 border-2 border-[#A23B2A]/30 shadow-lg'
                  : 'bg-white border border-slate-200 hover:border-brand-navy/30 hover:shadow-md'
                }`}>
                <div className="flex-grow flex flex-col items-center justify-start">
                  <span className={`inline-block px-4 py-2 rounded-full text-lg font-bold mb-4 font-display ${item.highlight
                      ? 'bg-[#A23B2A]/20 text-[#A23B2A]'
                      : 'bg-brand-navy/10 text-brand-navy'
                    }`}>
                    {item.year}
                  </span>

                  <h3 className={`text-lg font-display font-bold mb-2 ${item.highlight ? 'text-[#A23B2A]' : 'text-slate-900'
                    }`}>
                    {item.title}
                  </h3>

                  <p className="text-slate-600 text-sm leading-relaxed mb-6">
                    {item.desc}
                  </p>
                </div>

                <div className="flex flex-col items-center gap-4 mt-auto">
                  {/* Trend Tag */}
                  <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold ${item.highlight
                      ? 'bg-[#A23B2A] text-white'
                      : 'bg-brand-navy/5 text-brand-navy'
                    }`}>
                    <TrendingUp size={14} />
                    {item.trend}
                  </div>

                  {/* Status Badge */}
                  {item.status === 'active' && (
                    <div className="w-full pt-4 border-t border-[#A23B2A]/20">
                      <span className="inline-flex items-center gap-2 text-[#A23B2A] font-bold text-xs">
                        <span className="w-2 h-2 bg-[#A23B2A] rounded-full animate-pulse" />
                        Current Phase
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Current Phase Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.5 }}
        viewport={{ once: true }}
        className="mt-20 p-8 bg-gradient-to-r from-[#A23B2A]/5 to-brand-navy/5 border-2 border-[#A23B2A]/20 rounded-3xl"
      >
        <div className="flex items-start gap-6">
          <div className="flex-shrink-0">
            <div className="w-12 h-12 rounded-full bg-[#A23B2A] text-white flex items-center justify-center font-bold text-xl">
              ✓
            </div>
          </div>
          <div className="flex-grow">
            <h3 className="text-2xl font-display font-bold text-slate-900 mb-3">
              2026: Accelerating AI-Powered Innovation
            </h3>
            <p className="text-slate-600 leading-relaxed mb-4">
              We're doubling down on automation, AI integration, and enterprise-grade WhatsApp solutions. Our focus is on helping enterprises streamline communication, reduce operational costs, and improve customer engagement through intelligent automation platforms.
            </p>
            <ul className="space-y-2">
              <li className="flex items-center gap-3 text-slate-700">
                <span className="w-2 h-2 bg-[#A23B2A] rounded-full" />
                Enterprise WhatsApp automation at scale
              </li>
              <li className="flex items-center gap-3 text-slate-700">
                <span className="w-2 h-2 bg-[#A23B2A] rounded-full" />
                AI-driven customer engagement tools
              </li>
              <li className="flex items-center gap-3 text-slate-700">
                <span className="w-2 h-2 bg-[#A23B2A] rounded-full" />
                Seamless integration with existing systems
              </li>
            </ul>
          </div>
        </div>
      </motion.div>
    </div>
  </section>
);

const OfficeSection = () => (
  <section className="pt-12 pb-12 border-t border-slate-100">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-20">
        <h2 className="text-3xl lg:text-4xl font-display font-bold text-slate-900 mb-4">Our Presence</h2>
        <p className="text-slate-600 max-w-2xl mx-auto">Headquartered in Chennai, India, serving enterprises globally</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left: Office Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="group relative bg-white border border-slate-200 rounded-3xl p-10 shadow-sm hover:shadow-xl hover:border-brand-navy/30 transition-all duration-300"
        >
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-brand-navy to-[#1e3a5f] opacity-70 group-hover:opacity-100 transition-opacity rounded-t-3xl" />

          <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-brand-navy/10 border border-brand-navy/20 mb-6 group-hover:bg-brand-navy/20 transition-colors">
            <span className="text-brand-navy font-bold text-xl">📍</span>
          </div>

          <h3 className="text-2xl font-display font-bold text-slate-900 mb-4">Headquarters</h3>

          <div className="mb-6">
            <p className="text-sm text-slate-500 uppercase tracking-wider font-semibold mb-2">Address</p>
            <p className="text-lg font-semibold text-slate-900 leading-relaxed">
              No. 30, 53rd St<br />
              Opposite to Anjaneyar Temple<br />
              Ashok Nagar<br />
              Chennai, Tamil Nadu 600083<br />
              India
            </p>
          </div>

          <p className="text-slate-600 leading-relaxed mb-8">
            SoftClinch operates from Chennai, delivering cutting-edge SAP consulting, digital marketing, and custom software solutions across India and globally.
          </p>

          <div className="space-y-3 mb-8">
            <a href="https://maps.google.com/?q=No.+30,+53rd+St,+Ashok+Nagar,+Chennai,+Tamil+Nadu+600083,+India" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-brand-navy font-semibold hover:gap-3 transition-all">
              View on Google Maps →
            </a>
          </div>

          <div className="grid grid-cols-2 gap-4 pt-6 border-t border-slate-100">
            <div>
              <p className="text-xs text-slate-500 uppercase tracking-wider font-semibold mb-1">Office Type</p>
              <p className="font-bold text-slate-900">Headquarters</p>
            </div>
            <div>
              <p className="text-xs text-slate-500 uppercase tracking-wider font-semibold mb-1">Operating Since</p>
              <p className="font-bold text-slate-900">2016</p>
            </div>
          </div>
        </motion.div>

        {/* Right: Map */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true }}
          className="rounded-3xl overflow-hidden shadow-lg border border-slate-200 h-96"
        >
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.9738482159647!2d80.22097912520157!3d13.088837287227457!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a5254d44d44d44d%3A0x5f6e7a8b9c0d1e2f!2sAshok%20Nagar%2C%20Chennai%2C%20Tamil%20Nadu%20600083!5e0!3m2!1sen!2sin!4v1704067200000"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen={true}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </motion.div>
      </div>
    </div>
  </section>
);

export const About = () => {
  return (
    <div className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
          {/* Left: Image Visual */}
          <div className="relative">
            <div className="aspect-square bg-brand-navy rounded-[3rem] overflow-hidden">
              <Image
                src={assetPath("/about_hero_industries.webp")}
                alt="SoftClinch — AI-powered solutions across Healthcare, Finance, Manufacturing & Real Estate"
                width={500}
                height={500}
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-8 -right-8 bg-white p-8 rounded-3xl shadow-2xl border border-slate-100 hidden lg:block">
              <div className="text-brand-navy font-display font-bold text-4xl mb-1">10+</div>
              <div className="text-slate-500 text-sm font-semibold uppercase tracking-wider">Years of Engineering</div>
            </div>
          </div>

          {/* Right: Heading + Description */}
          <div className="space-y-6">
            <h1 className="text-5xl lg:text-6xl font-display font-bold text-slate-900 leading-tight">
              SAP &amp; Software Consultants in Chennai, Engineering with Strategic Precision
            </h1>
            <p className="text-xl text-slate-600 leading-relaxed">
              SoftClinch Consulting Services is an engineering-led technology consulting firm. We don't just advise; we build. Our foundation is built on the belief that enterprise technology should be robust, scalable, and seamlessly integrated.
            </p>
            <p className="text-lg text-slate-500 leading-relaxed">
              Headquartered in the heart of India's tech landscape, we serve global enterprises requiring high-performance digital infrastructure, specialized SAP consulting, and innovative automation platforms.
            </p>
          </div>
        </div>

        <MissionVision />

        <ClientLogos />




        <Values />
        <Timeline />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-24 mt-12">
          {/* Left: Our Expertise */}
          <div className="space-y-8">
            <div>
              <span className="inline-block px-3 py-1 rounded-full bg-brand-navy/10 text-brand-navy text-xs font-bold uppercase tracking-widest mb-3">What We Do Best</span>
              <h2 className="text-3xl font-display font-bold text-slate-900">Our Expertise</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {[
                { title: 'SAP Implementation', icon: Database, desc: 'S/4HANA implementation & AMS support.', accent: 'from-[#A23B2A]/10 to-[#A23B2A]/5', iconColor: 'text-[#A23B2A]' },
                { title: 'Enterprise Architecture', icon: Shield, desc: 'Scalable system design for global enterprises.', accent: 'from-brand-navy/10 to-brand-navy/5', iconColor: 'text-brand-navy' },
                { title: 'Custom Platforms', icon: Cpu, desc: 'Bespoke SaaS and web app development.', accent: 'from-brand-navy/10 to-brand-navy/5', iconColor: 'text-brand-navy' },
                { title: 'WhatsApp Tech', icon: MessageSquare, desc: 'Enterprise WhatsApp API automation.', accent: 'from-[#A23B2A]/10 to-[#A23B2A]/5', iconColor: 'text-[#A23B2A]' }
              ].map((item, i) => (
                <div key={i} className="group relative bg-white border border-slate-200 hover:border-brand-navy/30 p-6 rounded-2xl shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 overflow-hidden">
                  <div className={`absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r ${item.accent.replace('/10', '').replace('/5', '/40')} opacity-0 group-hover:opacity-100 transition-opacity`} />
                  <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${item.accent} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <item.icon className={item.iconColor} size={20} />
                  </div>
                  <h4 className="font-bold text-slate-900 mb-1 group-hover:text-brand-navy transition-colors">{item.title}</h4>
                  <p className="text-slate-500 text-xs leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Product Ownership — dark premium card */}
          <div className="relative bg-brand-navy rounded-[2.5rem] p-10 text-white overflow-hidden">
            {/* Glow */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-brand-navy/20 blur-[80px] rounded-full pointer-events-none" />
            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/10 text-white/60 text-xs font-bold uppercase tracking-widest mb-8">
                <span className="w-2 h-2 rounded-full bg-[#A23B2A] animate-pulse" />
                Product Ownership
              </div>
              <h3 className="text-2xl font-display font-bold text-white mb-4">We Build & Own <span className="text-[#A23B2A]">Inaiwazhi</span></h3>
              <p className="text-slate-400 mb-8 leading-relaxed text-sm">
                We don't just build for others — we design, develop, and own <strong className="text-white">Inaiwazhi</strong>, our proprietary WhatsApp automation platform. This product-first mindset means we understand the real challenges of scalability, integration, and performance.
              </p>
              <div className="space-y-4 mb-8">
                {[
                  { label: 'Scalability-focused design', icon: Cpu },
                  { label: 'Deep system integration', icon: Database },
                  { label: 'Measurable digital performance', icon: Shield }
                ].map((feat, i) => (
                  <div key={i} className="flex items-center gap-3 group/feat">
                    <div className="w-8 h-8 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center group-hover/feat:bg-[#A23B2A]/20 group-hover/feat:border-[#A23B2A]/30 transition-all duration-300">
                      <feat.icon className="text-[#A23B2A]" size={14} />
                    </div>
                    <span className="text-slate-300 text-sm group-hover/feat:text-white transition-colors">{feat.label}</span>
                  </div>
                ))}
              </div>
              <Link href="/inaiwazhi-whatsapp-automation/" className="inline-flex items-center gap-2 bg-[#A23B2A] hover:bg-[#c0483a] text-white font-bold text-sm px-6 py-3 rounded-full transition-colors">
                Explore Inaiwazhi →
              </Link>
            </div>
          </div>
        </div>

        <OfficeSection />

        {/* The SoftClinch Way — manifesto split layout */}
        <div className="mt-12 border-t-2 border-brand-navy/10 pt-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

            {/* Left — Label + Stat Cards */}
            <div className="space-y-6">
              <span className="block text-xs font-black uppercase tracking-[0.2em] text-[#A23B2A] mb-4">— The SoftClinch Way</span>
              <div className="space-y-4">
                {[
                  { value: '150+', label: 'Projects Delivered', border: 'border-brand-navy' },
                  { value: '10+', label: 'Years of Engineering Excellence', border: 'border-[#A23B2A]' },
                  { value: '24x7', label: 'Monitoring & Support', border: 'border-brand-navy' },
                ].map((s, i) => (
                  <div key={i} className={`flex items-center gap-6 p-6 bg-slate-50 rounded-2xl border-l-4 ${s.border} hover:bg-white hover:shadow-md transition-all duration-300`}>
                    <span className="font-display font-black text-4xl text-slate-900 w-24 flex-shrink-0">{s.value}</span>
                    <span className="text-slate-600 font-medium leading-snug">{s.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right — Manifesto text */}
            <div className="lg:pl-10 border-l-0 lg:border-l border-slate-200">
              <div className="text-[7rem] leading-none font-display font-black text-slate-100 select-none mb-4">"</div>
              <h2 className="text-3xl lg:text-4xl font-display font-bold text-slate-900 mb-6 leading-tight -mt-10">
                Technology should be a <span className="text-[#A23B2A]">force multiplier</span> for enterprise growth — not a bottleneck.
              </h2>
              <p className="text-slate-500 text-lg leading-relaxed mb-8">
                Our focus is scalability, integration, and measurable digital performance. Every system we architect, every platform we build, is designed to make your business move faster and smarter.
              </p>
              <a
                href="https://wa.me/919445679878"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 text-brand-navy font-bold text-lg group"
              >
                <span className="border-b-2 border-brand-navy/30 group-hover:border-brand-navy pb-0.5 transition-colors">Start a Conversation</span>
                <span className="w-8 h-8 rounded-full border-2 border-brand-navy/30 group-hover:border-brand-navy group-hover:bg-brand-navy group-hover:text-white flex items-center justify-center transition-all duration-300 text-sm">→</span>
              </a>
            </div>

          </div>
        </div>

        {/* Final Enterprise Partnership CTA */}
        <div className="mt-20 rounded-[3rem] bg-gradient-to-br from-brand-navy via-slate-900 to-brand-navy p-10 sm:p-14 text-white text-center relative overflow-hidden shadow-2xl border border-white/10">
          <div className="absolute top-0 right-0 w-80 h-80 bg-[#A23B2A]/20 blur-[100px] rounded-full pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-500/10 blur-[100px] rounded-full pointer-events-none" />
          <div className="relative z-10 max-w-3xl mx-auto">
            <span className="inline-block px-4 py-1.5 rounded-full bg-white/10 text-emerald-400 text-xs font-bold uppercase tracking-widest mb-6 border border-white/10">
              Partner with SoftClinch
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-white mb-6 leading-tight">
              Ready to Accelerate Your Enterprise Digital Infrastructure?
            </h2>
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed mb-10 max-w-2xl mx-auto">
              Whether you need 24/7 SLA-backed SAP AMS support, bespoke enterprise software, or automated WhatsApp communication workflows, our engineering team in Chennai is ready to deliver.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="https://wa.me/919445679878?text=Hi%20SoftClinch%2C%20I%20would%20like%20to%20discuss%20an%20enterprise%20partnership."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20ba59] text-white font-bold px-8 py-4 rounded-full text-base shadow-xl hover:scale-105 active:scale-95 transition-all"
              >
                <MessageCircle size={20} />
                <span>Chat on WhatsApp</span>
              </a>
              <Link
                href="/contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white text-brand-navy hover:bg-slate-100 font-bold px-8 py-4 rounded-full text-base shadow-xl hover:scale-105 active:scale-95 transition-all"
              >
                <span>Request Consultation</span>
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

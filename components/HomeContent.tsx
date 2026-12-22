'use client';

import {
  ArrowRight,
  Award,
  Briefcase,
  Code,
  Database,
  Download,
  ExternalLink,
  Globe,
  Layers3,
  Mail,
  Server,
  Terminal,
  User,
  Zap,
  Target,
  TrendingUp,
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';

const reveal = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
};

const stagger = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1, delayChildren: 0.1 },
  },
};

export default function HomeContent() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isMuted, setIsMuted] = useState(true);
  const [isPaused, setIsPaused] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const height = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(height > 0 ? window.scrollY / height : 0);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const stats = [
    { label: 'Projects', value: '15+', icon: Briefcase },
    { label: 'Experience', value: '5+ years', icon: TrendingUp },
    { label: 'Clients', value: '20+', icon: User },
  ];

  const featuredProjects = [
    {
      title: 'Avora Pig Farming',
      description: 'Comprehensive farm management system',
      link: 'https://nicholusbriz.github.io/avora-pig-framing-website-/',
      stack: ['Next.js', 'MongoDB', 'UI'],
      featured: true,
    },
    {
      title: 'Freedom City Tech',
      description: 'Tech center management platform',
      link: 'https://selfless-henna.vercel.app/',
      stack: ['Next.js', 'PostgreSQL'],
      featured: true,
    },
  ];

  const skills = [
    { name: 'React', icon: Code, level: 95 },
    { name: 'Next.js', icon: Layers3, level: 90 },
    { name: 'Node.js', icon: Server, level: 88 },
    { name: 'TypeScript', icon: Terminal, level: 92 },
    { name: 'MongoDB', icon: Database, level: 85 },
    { name: 'AWS', icon: Globe, level: 75 },
  ];

  return (
    <main className="min-h-screen bg-background text-foreground">
      {/* Progress bar */}
      <motion.div
        className="fixed left-0 top-0 z-[70] h-1 bg-gradient-to-r from-primary to-chart-2"
        style={{ scaleX: scrollProgress }}
      />

      {/* Hero Section - Asymmetric Layout */}
      <section className="relative min-h-screen px-4 py-16 sm:px-6 lg:px-8 lg:py-16">
        <div className="mx-auto max-w-7xl">
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            {/* Left - Content */}
            <motion.div
              className="lg:col-span-7 space-y-8"
              variants={stagger}
              initial="hidden"
              animate="visible"
            >
              <motion.div variants={reveal} className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full">
                <span className="h-2 w-2 rounded-full bg-primary animate-pulse" />
                <span className="text-sm font-medium text-primary">Available for projects</span>
              </motion.div>

              <motion.h1
                variants={reveal}
                className="text-4xl sm:text-4xl lg:text-6xl font-bold tracking-tight leading-[1.1]"
              >
                Hi, I'm
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-primary to-chart-2">
                  ATBRIZ
                </span>
              </motion.h1>

              <motion.p variants={reveal} className="text-xl text-muted-foreground max-w-2xl">
                Nicholus Turyamureba — Full-stack engineer crafting scalable digital experiences with modern technologies.
              </motion.p>

              <motion.div variants={reveal} className="flex flex-wrap gap-4">
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-gray-900 text-white rounded-xl font-medium hover:bg-gray-800 transition-colors"
                >
                  View Work
                  <ArrowRight size={18} />
                </Link>
                <a
                  href="/NICHOLUS TURYAMUREBA (ATBRIZ).pdf"
                  download
                  className="inline-flex items-center gap-2 px-6 py-3 border-2 border-border rounded-xl font-medium hover:border-border transition-colors"
                >
                  <Download size={18} />
                  Resume
                </a>
              </motion.div>

              {/* Stats row */}
              <motion.div variants={reveal} className="flex gap-8 pt-8 border-t border-border">
                {stats.map((stat) => (
                  <div key={stat.label}>
                    <div className="flex items-center gap-2">
                      <stat.icon className="w-5 h-5 text-primary" />
                      <span className="text-3xl font-bold text-foreground">{stat.value}</span>
                    </div>
                    <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
                  </div>
                ))}
              </motion.div>
            </motion.div>

            {/* Right - Image with unique layout */}
            <motion.div
              className="lg:col-span-5 relative"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
            >
              <div className="relative">
                {/* Main image */}
                <div className="relative aspect-square rounded-full overflow-hidden bg-gradient-to-br from-primary/10 to-chart-2/10 border-4 border-card shadow-2xl">
                  <Image
                    src="/nicholusbriz.png"
                    alt="ATBRIZ"
                    fill
                    className="object-cover"
                    priority
                  />
                </div>

                {/* Floating card */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6, duration: 0.6 }}
                  className="absolute -bottom-6 -left-6 bg-card rounded-2xl shadow-xl p-6 border border-border"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                      <Zap className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">5+ Years</p>
                      <p className="text-sm text-muted-foreground">Experience</p>
                    </div>
                  </div>
                </motion.div>

                {/* Second floating card */}
                <motion.div
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8, duration: 0.6 }}
                  className="absolute -top-4 -right-4 bg-card rounded-2xl shadow-xl p-4 border border-border"
                >
                  <div className="flex items-center gap-2">
                    <Target className="w-5 h-5 text-emerald-500" />
                    <span className="text-sm font-medium text-foreground">Kampala, Uganda</span>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Bento Grid Section */}
      <section className="px-4 py-16 sm:px-6 lg:px-8 bg-muted">
        <div className="mx-auto max-w-7xl">
          <motion.div
            className="mb-10"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold mb-4">What I do</h2>
            <p className="text-xl text-muted-foreground">Full-stack development with a focus on quality and performance</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 auto-rows-[200px]">
            {/* Large card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="md:col-span-2 lg:col-span-2 lg:row-span-2 bg-card rounded-2xl p-6 border border-border hover:border-primary/40 transition-colors"
            >
              <div className="h-full flex flex-col justify-between">
                <div>
                  <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mb-6">
                    <Code className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3">Full-Stack Development</h3>
                  <p className="text-muted-foreground">Building complete web applications from concept to deployment. Expert in React, Next.js, Node.js, and modern cloud infrastructure.</p>
                </div>
                <Link href="/projects" className="inline-flex items-center gap-2 text-primary font-medium mt-6">
                  View projects <ArrowRight size={16} />
                </Link>
              </div>
            </motion.div>

            {/* Tall card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="lg:row-span-2 bg-gradient-to-br from-primary to-chart-2 rounded-2xl p-6 text-primary-foreground"
            >
              <div className="h-full flex flex-col">
                <Layers3 className="w-10 h-10 mb-6" />
                <h3 className="text-xl font-bold mb-3">Modern Stack</h3>
                <div className="space-y-3 flex-1">
                  {skills.slice(0, 4).map((skill) => (
                    <div key={skill.name} className="flex items-center justify-between">
                      <span className="text-primary-foreground/90">{skill.name}</span>
                      <span className="text-primary-foreground/70 text-sm">{skill.level}%</span>
                    </div>
                  ))}
                </div>
                <Link href="/skills" className="inline-flex items-center gap-2 text-primary-foreground font-medium mt-6">
                  All skills <ArrowRight size={16} />
                </Link>
              </div>
            </motion.div>

            {/* Small card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="bg-card rounded-2xl p-6 border border-border hover:border-primary/40 transition-colors"
            >
              <Server className="w-8 h-8 text-primary mb-4" />
              <h3 className="font-bold mb-2">Backend</h3>
              <p className="text-sm text-muted-foreground">APIs, databases, and server architecture</p>
            </motion.div>

            {/* Small card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="bg-card rounded-2xl p-6 border border-border hover:border-primary/40 transition-colors"
            >
              <Database className="w-8 h-8 text-primary mb-4" />
              <h3 className="font-bold mb-2">Database</h3>
              <p className="text-sm text-muted-foreground">SQL and NoSQL data modeling</p>
            </motion.div>

            {/* Wide card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="md:col-span-2 bg-card rounded-2xl p-6 border border-border hover:border-primary/40 transition-colors"
            >
              <div className="flex items-center gap-6">
                <div className="w-16 h-16 bg-chart-2/10 rounded-2xl flex items-center justify-center shrink-0">
                  <Globe className="w-8 h-8 text-chart-2" />
                </div>
                <div>
                  <h3 className="font-bold mb-1">Cloud & DevOps</h3>
                  <p className="text-sm text-muted-foreground">AWS, Docker, CI/CD pipelines and deployment automation</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Projects - Asymmetric Grid */}
      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <motion.div
            className="mb-10 flex justify-between items-end"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div>
              <h2 className="text-3xl font-bold mb-4">Featured Work</h2>
              <p className="text-xl text-muted-foreground">Selected projects that showcase my expertise</p>
            </div>
            <Link href="/projects" className="hidden md:inline-flex items-center gap-2 text-primary font-medium">
              View all projects <ArrowRight size={16} />
            </Link>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {featuredProjects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group"
              >
                <div className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-muted mb-6">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-chart-2/20" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Briefcase className="w-16 h-16 text-primary/50" />
                  </div>
                  <div className="absolute inset-0 bg-gray-900/0 group-hover:bg-gray-900/10 transition-colors" />
                </div>
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-2xl font-bold mb-2">{project.title}</h3>
                    <p className="text-muted-foreground mb-4">{project.description}</p>
                    <div className="flex gap-2">
                      {project.stack.map((tag) => (
                        <span key={tag} className="px-3 py-1 bg-muted rounded-full text-sm text-foreground">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 rounded-full bg-muted flex items-center justify-center hover:bg-primary/10 hover:text-primary transition-colors"
                  >
                    <ExternalLink size={20} />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-8 md:hidden text-center">
            <Link href="/projects" className="inline-flex items-center gap-2 text-primary font-medium">
              View all projects <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Video Section - Full width */}
      <section className="px-4 py-16 sm:px-6 lg:px-8 bg-gray-900">
        <div className="mx-auto max-w-5xl">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-white mb-4">Portfolio Video</h2>
            <p className="text-xl text-gray-400">A quick overview of my work and approach</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative rounded-2xl overflow-hidden bg-gray-800"
          >
            <video
              ref={videoRef}
              src="/protforial.mp4"
              autoPlay
              muted={isMuted}
              loop
              playsInline
              className="w-full"
              onPause={() => setIsPaused(true)}
              onPlay={() => setIsPaused(false)}
            />
            <div className="absolute bottom-0 left-0 right-0 flex items-center justify-between bg-gradient-to-t from-gray-900/90 to-transparent p-6">
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={() => {
                    if (videoRef.current) {
                      if (isPaused) {
                        videoRef.current.play();
                        setIsPaused(false);
                      } else {
                        videoRef.current.pause();
                        setIsPaused(true);
                      }
                    }
                  }}
                  className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
                >
                  {isPaused ? (
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polygon points="5 3 19 12 5 21 5 3"></polygon>
                    </svg>
                  ) : (
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="6" y="4" width="4" height="16"></rect>
                      <rect x="14" y="4" width="4" height="16"></rect>
                    </svg>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setIsMuted(!isMuted);
                    if (videoRef.current) {
                      videoRef.current.muted = !isMuted;
                    }
                  }}
                  className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
                >
                  {isMuted ? (
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="1" y1="1" x2="23" y2="23"></line>
                      <path d="M9 9v6a3 3 0 0 0 5.12 2.12M15 9.34V4a3 3 0 0 0-5.94-.6"></path>
                    </svg>
                  ) : (
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
                      <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path>
                    </svg>
                  )}
                </button>
              </div>
              <span className="text-sm text-gray-400">
                {isMuted ? 'Muted' : 'Sound On'}
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-4 py-20 sm:px-6 lg:px-8 bg-gradient-to-br from-primary/5 to-chart-2/5">
        <div className="mx-auto max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-3xl font-bold mb-6">Let's work together</h2>
            <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
              I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-gray-900 text-white rounded-xl font-medium hover:bg-gray-800 transition-colors"
              >
                <Mail size={20} />
                Get in touch
              </Link>
              <Link
                href="/projects"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 border-2 border-border rounded-xl font-medium hover:border-primary/50 transition-colors"
              >
                View projects
                <ArrowRight size={18} />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}

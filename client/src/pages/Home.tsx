import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";
import { ArrowRight, Zap, Code, Package, Truck, TrendingUp, Lightbulb } from "lucide-react";
import { useState } from "react";

export default function Home() {
  const [contactOpen, setContactOpen] = useState(false);
  const [contactType, setContactType] = useState("partnership");

  const container = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  const solutions = [
    {
      icon: Zap,
      title: "Technological Integration",
      desc: "We combine devices, sensors, software, and platforms into unified systems"
    },
    {
      icon: Code,
      title: "R&D and Prototyping",
      desc: "We adapt existing technologies and create new solutions for specific tasks"
    },
    {
      icon: Package,
      title: "Component Supply",
      desc: "We select and provide reliable components and modules from trusted manufacturers"
    },
    {
      icon: Truck,
      title: "Logistics and Support",
      desc: "We accompany the technology from selection to implementation and launch"
    },
    {
      icon: TrendingUp,
      title: "Price-Quality Optimization",
      desc: "In-depth market knowledge and direct access to manufacturers give us an edge"
    },
    {
      icon: Lightbulb,
      title: "Innovative Solutions",
      desc: "We create an ecosystem where innovation works for results"
    }
  ];

  const advantages = [
    "Comprehensive thinking — from problem to prototype",
    "Extensive network of suppliers and partners",
    "Engineering analytics + business logic",
    "Rapid response, scalable solutions",
    "Transparency and trust in working with partners"
  ];

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden selection:bg-primary/30">
      <Navbar />

      {/* 1. MAIN SECTION */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-transparent to-background" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,hsl(var(--background))_100%)]" />
          <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(0,255,255,0.03)_50%,transparent_75%)] bg-[length:40px_40px]" />
        </div>

        <div className="container relative z-10 px-4">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <span className="inline-block py-1 px-3 rounded-none bg-primary/10 border border-primary/20 text-primary text-xs font-mono mb-6 tracking-widest uppercase">
                System Online v2025
              </span>
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-black font-orbitron tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-white via-primary/80 to-secondary/80 drop-shadow-[0_0_30px_rgba(0,255,255,0.3)]">
                SYNAPTECH<br />
                <span className="text-4xl md:text-5xl font-rajdhani font-normal">Technology Ecosystem</span>
              </h1>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.8 }}
            >
              <p className="text-2xl md:text-3xl font-orbitron text-white mb-6 font-light">
                We solve complex technological challenges
              </p>
              <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed font-rajdhani">
                We connect companies, engineers, and ideas to create solutions for the future
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="pt-8"
            >
              <Button 
                size="lg" 
                className="bg-primary hover:bg-primary/90 text-background font-bold px-8 h-14 rounded-none border border-primary relative overflow-hidden group"
                onClick={() => setContactOpen(true)}
              >
                <span className="relative z-10 flex items-center gap-2 font-orbitron tracking-widest">
                  JOIN THE ECOSYSTEM <ArrowRight className="w-4 h-4" />
                </span>
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. ABOUT THE COMPANY */}
      <section className="py-32 border-y border-white/5 bg-black/40 backdrop-blur-sm">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <span className="text-primary font-mono text-sm tracking-widest uppercase mb-2 block">About Us</span>
            <h2 className="text-5xl font-orbitron font-bold text-white mb-12">
              We are the Technology Integrator
            </h2>

            <div className="space-y-8 font-rajdhani text-lg leading-relaxed">
              <p className="text-white">
                <strong>Synaptech</strong> is a technology ecosystem that helps find, adapt, and implement modern engineering solutions and components for business and industry.
              </p>

              <p className="text-muted-foreground">
                We work at the intersection of technology, analytics, and practical implementation. From communication and sensor systems to software platforms, automation, and intelligent solutions.
              </p>

              <p className="text-muted-foreground">
                <strong className="text-white">We don't just supply components</strong> — we help build technology systems that work.
              </p>

              <p className="text-muted-foreground">
                Our strength lies in our expertise, connections, and flexible approach to customer tasks.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SOLUTION AREAS */}
      <section id="solutions" className="py-32">
        <div className="container mx-auto px-4">
          <div className="mb-20">
            <span className="text-primary font-mono text-sm tracking-widest uppercase mb-2 block">Services</span>
            <h2 className="text-5xl font-orbitron font-bold text-white max-w-3xl">
              SOLUTION AREAS
            </h2>
          </div>

          <motion.div 
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {solutions.map((sol, i) => {
              const Icon = sol.icon;
              return (
                <motion.div key={i} variants={item}>
                  <Card className="bg-white/5 border-white/10 overflow-hidden hover:border-primary/50 transition-all duration-300 group h-full hover:bg-white/8">
                    <CardContent className="p-8">
                      <div className="mb-6 text-primary group-hover:text-primary/80 transition-colors">
                        <Icon className="w-12 h-12" strokeWidth={1.5} />
                      </div>
                      <h3 className="text-xl font-orbitron font-bold text-white mb-3 group-hover:text-primary transition-colors">
                        {sol.title}
                      </h3>
                      <p className="text-muted-foreground leading-relaxed font-rajdhani">
                        {sol.desc}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* 4. PARTNER ECOSYSTEM */}
      <section id="partners" className="py-32 border-y border-white/5 bg-black/40">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl">
            <span className="text-primary font-mono text-sm tracking-widest uppercase mb-2 block">Partnership</span>
            <h2 className="text-5xl font-orbitron font-bold text-white mb-12">
              Partner Ecosystem
            </h2>

            <div className="space-y-8 font-rajdhani text-lg leading-relaxed">
              <p className="text-white text-xl">
                We create an environment where innovation works for results.
              </p>

              <div className="bg-white/5 border border-white/10 p-8 rounded-none backdrop-blur-sm">
                <p className="text-muted-foreground">
                  <strong className="text-white">Synaptech brings together</strong> developers, researchers, manufacturers, and consumers. Our mission is to create new connections, generate ideas, and launch innovations.
                </p>
                <p className="text-muted-foreground mt-4">
                  <strong className="text-primary">Synaptech is a neural network of solutions in the real world.</strong>
                </p>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <Button 
                  variant="outline" 
                  className="border-primary/50 text-primary hover:bg-primary/10 font-orbitron tracking-wider h-12 px-8"
                  onClick={() => {
                    setContactType("partnership");
                    setContactOpen(true);
                  }}
                >
                  BECOME A PARTNER
                </Button>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. ADVANTAGES OF COOPERATION */}
      <section className="py-32">
        <div className="container mx-auto px-4">
          <span className="text-primary font-mono text-sm tracking-widest uppercase mb-2 block">Benefits</span>
          <h2 className="text-5xl font-orbitron font-bold text-white mb-16">
            Why Choose Synaptech
          </h2>

          <motion.div 
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl"
          >
            {advantages.map((adv, i) => (
              <motion.div 
                key={i} 
                variants={item}
                className="bg-white/5 border border-white/10 p-6 hover:border-primary/30 hover:bg-white/8 transition-all duration-300"
              >
                <div className="flex gap-4">
                  <div className="text-primary flex-shrink-0 mt-1">
                    <Zap className="w-5 h-5" />
                  </div>
                  <p className="text-white font-rajdhani leading-relaxed">
                    {adv}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 6. MISSION AND VALUES */}
      <section className="py-32 border-y border-white/5 bg-black/40">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <span className="text-primary font-mono text-sm tracking-widest uppercase mb-2 block">Philosophy</span>
            <h2 className="text-5xl font-orbitron font-bold text-white mb-12">
              Mission and Values
            </h2>

            <div className="space-y-8 font-rajdhani text-lg leading-relaxed">
              <div className="bg-white/5 border border-primary/20 p-8 backdrop-blur-sm">
                <p className="text-white text-xl italic">
                  "We believe that technology should be practical, understandable, and useful."
                </p>
              </div>

              <p className="text-muted-foreground">
                <strong className="text-white">Our mission</strong> is to bring together knowledge, technology, and people to create sustainable and effective solutions.
              </p>

              <p className="text-muted-foreground">
                <strong className="text-white">Our vision</strong> is a world where every technology has practical value and delivers measurable results.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. CONTACTS & PARTNERSHIP */}
      <section id="contact" className="py-32">
        <div className="container mx-auto px-4">
          <span className="text-primary font-mono text-sm tracking-widest uppercase mb-2 block">Contact</span>
          <h2 className="text-5xl font-orbitron font-bold text-white mb-12">
            Let's Build the Future Together
          </h2>

          <div className="max-w-2xl">
            <p className="text-xl text-muted-foreground mb-8 font-rajdhani leading-relaxed">
              You have a task — we will help you find a solution.
            </p>

            <p className="text-lg text-white mb-12 font-rajdhani leading-relaxed">
              <strong>Write to us — and we will connect the necessary technologies, partners, and experience.</strong>
            </p>

            <div className="bg-white/5 border border-white/10 p-8 rounded-none space-y-6">
              <div>
                <label className="block text-sm font-orbitron text-primary uppercase tracking-widest mb-3">
                  Purpose of Contact
                </label>
                <select 
                  value={contactType}
                  onChange={(e) => setContactType(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 text-white px-4 py-3 font-rajdhani focus:outline-none focus:border-primary/50 transition-colors"
                >
                  <option value="partnership">Partnership</option>
                  <option value="solution">Request for Solution</option>
                  <option value="research">R&D Cooperation</option>
                  <option value="supply">Component Supply</option>
                </select>
              </div>

              <div className="space-y-3">
                <p className="text-sm text-muted-foreground font-rajdhani">📧 Email:</p>
                <a href="mailto:hello@synaptech.io" className="text-primary hover:text-primary/80 transition-colors font-mono">
                  hello@synaptech.io
                </a>
              </div>

              <div className="space-y-3">
                <p className="text-sm text-muted-foreground font-rajdhani">💬 Telegram:</p>
                <a href="https://t.me/synaptech" className="text-primary hover:text-primary/80 transition-colors font-mono">
                  @synaptech
                </a>
              </div>

              <Button 
                className="w-full bg-primary text-background hover:bg-primary/90 font-bold h-12 rounded-none font-orbitron tracking-wider"
              >
                SEND FEEDBACK
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

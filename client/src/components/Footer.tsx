import { Link } from "wouter";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black/80 backdrop-blur-sm py-12 mt-20">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 text-center md:text-left">
          <div>
            <Link href="/">
              <a className="text-2xl font-bold font-orbitron tracking-widest text-white hover:text-primary transition-colors">
                SYNAP<span className="text-primary">TECH</span>
              </a>
            </Link>
            <p className="text-muted-foreground text-sm mt-2 font-rajdhani">
              Technology Ecosystem
            </p>
          </div>

          <div className="text-xs text-muted-foreground font-mono uppercase tracking-widest">© 2025 Synaptech Consulting and Solutions.</div>

          <div className="flex gap-8 text-muted-foreground">
            <a href="mailto:hello@synaptech.io" className="hover:text-primary transition-colors text-sm font-rajdhani">
              Email
            </a>
            <a href="https://t.me/synaptech" className="hover:text-primary transition-colors text-sm font-rajdhani">
              Telegram
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

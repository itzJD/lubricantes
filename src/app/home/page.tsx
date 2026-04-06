"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { 
  ChevronRight, 
  Droplets, 
  Gauge, 
  Shield, 
  User, 
  Menu, 
  X,
  ArrowRight,
  Instagram,
  Linkedin,
  Facebook,
  Award,
  Zap,
  CheckCircle2,
  Clock
} from "lucide-react";
import vendedoresData from "@/data/vendedores.json";
import { Vendedor } from "@/types";
import logoEmpresa from "@/recursos/JMejia.png";

export default function HomePage() {
  const [mounted, setMounted] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [counter, setCounter] = useState(0);
  const vendedores = vendedoresData as Vendedor[];

  useEffect(() => {
    setMounted(true);
    
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    
    // Solo iniciamos el contador si ya estamos montados
    const interval = setInterval(() => {
      setCounter(prev => (prev < 5 ? prev + 1 : 5));
    }, 80);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      clearInterval(interval);
    };
  }, []);

  // Evitamos el renderizado de partes que dependen de estado dinámico hasta que se hidrate
  // O simplemente nos aseguramos de que el render inicial sea idéntico al del servidor
  const navClass = !mounted ? "bg-transparent py-6" : (scrolled ? "bg-black/90 backdrop-blur-lg py-3" : "bg-transparent py-6");

  return (
    <div className="min-h-screen bg-zinc-950 text-white selection:bg-red-600 font-sans">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 border-b border-white/5 ${navClass}`}>
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <Link href="/home" className="flex items-center gap-2 relative z-50">
            <Image 
              src={logoEmpresa} 
              alt="JMejia Logo" 
              height={40}
              className="object-contain h-8 md:h-12 w-auto"
            />
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8 text-[10px] font-black uppercase tracking-[0.2em] text-zinc-400">
            <Link href="#productos" className="hover:text-red-500 transition-colors">Productos</Link>
            <Link href="#vendedores" className="hover:text-red-500 transition-colors">Vendedores</Link>
            <Link href="#nosotros" className="hover:text-red-500 transition-colors">Nosotros</Link>
            <button className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-full transition-all active:scale-95 shadow-lg shadow-red-900/20">
              Cotizar
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden relative z-50 p-2 text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu Overlay */}
        <div className={`fixed inset-0 bg-black z-40 transition-transform duration-500 md:hidden ${
          isMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}>
          <div className="flex flex-col items-center justify-center h-full gap-8 text-2xl font-black italic uppercase">
            <a href="#productos" onClick={() => setIsMenuOpen(false)} className="hover:text-red-600">Productos</a>
            <a href="#vendedores" onClick={() => setIsMenuOpen(false)} className="hover:text-red-600">Vendedores</a>
            <a href="#nosotros" onClick={() => setIsMenuOpen(false)} className="hover:text-red-600">Nosotros</a>
            <button className="mt-4 bg-red-600 text-white px-10 py-4 rounded-full text-sm font-black uppercase">
              Cotizar Ahora
            </button>
          </div>
        </div>
      </nav>

      <main>
        {/* Hero Section */}
        <section className="relative min-h-[90vh] md:h-screen flex items-center pt-24 md:pt-0 overflow-hidden">
          <div className="absolute inset-0 z-0">
            <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/80 to-zinc-950 z-10 md:bg-gradient-to-r md:from-black md:via-black/70 md:to-transparent"></div>
            <Image
              src="https://images.unsplash.com/photo-1486006920555-c77dcf18193c?q=80&w=2000&auto=format&fit=crop"
              alt="Engine oil"
              fill
              className="object-cover object-[70%_center] md:object-center"
              priority
            />
          </div>

          <div className="relative z-20 max-w-7xl mx-auto px-6 w-full text-center md:text-left">
            <div className="max-w-3xl space-y-8">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-red-600/10 border border-red-600/20 rounded-full mx-auto md:mx-0">
                <span className="w-2 h-2 bg-red-600 rounded-full animate-pulse"></span>
                <span className="text-[10px] font-bold text-red-500 uppercase tracking-widest">Rendimiento Extremo</span>
              </div>
              <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-black italic leading-[0.85] tracking-tighter uppercase">
                POTENCIA <br /> <span className="text-red-600 text-stroke-white">SIN LÍMITES</span>
              </h1>
              <p className="text-base md:text-xl text-zinc-400 max-w-md mx-auto md:mx-0 leading-relaxed font-medium">
                Lubricantes de ingeniería avanzada para motores que exigen lo mejor. Protección total en cada kilómetro.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 pt-6 justify-center md:justify-start">
                <a href="#productos" className="bg-white text-black font-black uppercase tracking-tighter px-10 py-5 rounded-full hover:bg-red-600 hover:text-white transition-all text-sm md:text-base">
                  Ver Catálogo
                </a>
                <a href="#vendedores" className="bg-zinc-900/50 backdrop-blur-md border border-white/10 hover:border-white font-black uppercase tracking-tighter px-10 py-5 rounded-full transition-all text-sm md:text-base flex items-center justify-center gap-2">
                  Hablar con Asesor <ArrowRight size={18} />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Sección "Nosotros" */}
        <section id="nosotros" className="py-24 bg-zinc-950 overflow-hidden relative">
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-red-600/5 blur-[120px] rounded-full"></div>
          
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div className="space-y-8 order-2 lg:order-1">
                <div className="space-y-4">
                  <h2 className="text-4xl md:text-6xl font-black italic uppercase tracking-tighter">Nuestra <br /><span className="text-red-600">Trayectoria</span></h2>
                  <div className="w-20 h-1.5 bg-red-600 rounded-full"></div>
                </div>
                
                <p className="text-zinc-400 text-lg leading-relaxed">
                  En <span className="text-white font-bold">JMejia Performance</span>, no solo vendemos lubricantes; entregamos seguridad y rendimiento. Con más de 4 años en el mercado automotriz, nos hemos consolidado como los aliados estratégicos de flotas logísticas y conductores exigentes.
                </p>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
                  {[
                    { icon: <Award className="text-red-600" />, title: "Calidad Premium", desc: "Estándares internacionales en cada gota." },
                    { icon: <Zap className="text-red-600" />, title: "Entrega Inmediata", desc: "Logística eficiente para tu negocio." },
                    { icon: <CheckCircle2 className="text-red-600" />, title: "Soporte Técnico", desc: "Asesoría experta 24/7." },
                    { icon: <Clock className="text-red-600" />, title: "Experiencia", desc: "Años de liderazgo en el sector." }
                  ].map((item, i) => (
                    <div key={i} className="flex gap-4 p-4 rounded-2xl bg-zinc-900/40 border border-white/5 hover:border-white/10 transition-colors">
                      <div className="mt-1">{item.icon}</div>
                      <div>
                        <h4 className="font-bold uppercase text-xs tracking-wider mb-1">{item.title}</h4>
                        <p className="text-zinc-500 text-[10px] uppercase font-bold tracking-tight">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Elemento Dinámico: El Contador Gigante */}
              <div className="relative order-1 lg:order-2 flex flex-col items-center justify-center p-12 bg-zinc-900/20 rounded-[3rem] border border-white/5 backdrop-blur-sm group hover:border-red-600/20 transition-all duration-700">
                <div className="text-red-600/10 absolute inset-0 flex items-center justify-center font-black italic text-[15rem] pointer-events-none select-none">
                  {counter}
                </div>
                <div className="relative z-10 text-center">
                  <span className="text-[10rem] md:text-[12rem] font-black italic leading-none tracking-tighter text-white">
                    {counter}
                  </span>
                  <p className="text-xl md:text-2xl font-black italic uppercase tracking-[0.3em] text-red-600 mt-[-2rem]">
                    Años de <br /> Innovación
                  </p>
                </div>
                <div className="mt-12 grid grid-cols-2 gap-8 w-full border-t border-white/5 pt-12">
                  <div className="text-center">
                    <p className="text-3xl font-black italic text-white uppercase tracking-tighter">+10K</p>
                    <p className="text-[9px] uppercase font-bold tracking-[0.2em] text-zinc-500 mt-1">Clientes Satisfechos</p>
                  </div>
                  <div className="text-center">
                    <p className="text-3xl font-black italic text-white uppercase tracking-tighter">+500</p>
                    <p className="text-[9px] uppercase font-bold tracking-[0.2em] text-zinc-500 mt-1">Aliados Comerciales</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Rápidas */}
        <section className="py-20 bg-black">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="p-8 bg-zinc-900/30 rounded-3xl border border-white/5 space-y-4 hover:border-red-600/20 transition-all group">
                <div className="w-12 h-12 bg-red-600 flex items-center justify-center rounded-2xl group-hover:scale-110 transition-transform">
                  <Shield className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold uppercase tracking-tighter italic">Protección</h3>
                <p className="text-zinc-500 text-sm leading-relaxed">Fórmulas que blindan tu motor contra el desgaste térmico y mecánico.</p>
              </div>
              <div className="p-8 bg-zinc-900/30 rounded-3xl border border-white/5 space-y-4 hover:border-red-600/20 transition-all group">
                <div className="w-12 h-12 bg-red-600 flex items-center justify-center rounded-2xl group-hover:scale-110 transition-transform">
                  <Gauge className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold uppercase tracking-tighter italic">Velocidad</h3>
                <p className="text-zinc-500 text-sm leading-relaxed">Fricción mínima para una respuesta inmediata y máxima potencia.</p>
              </div>
              <div className="p-8 bg-zinc-900/30 rounded-3xl border border-white/5 space-y-4 hover:border-red-600/20 transition-all group">
                <div className="w-12 h-12 bg-red-600 flex items-center justify-center rounded-2xl group-hover:scale-110 transition-transform">
                  <Droplets className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold uppercase tracking-tighter italic">Duración</h3>
                <p className="text-zinc-500 text-sm leading-relaxed">Mantiene la viscosidad ideal por mucho más tiempo que el promedio.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Vendedores Section */}
        <section id="vendedores" className="py-24 bg-zinc-950">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16 text-center md:text-left">
              <div className="space-y-4">
                <h2 className="text-4xl md:text-5xl font-black italic uppercase tracking-tighter">Nuestros <span className="text-red-600">Expertos</span></h2>
                <p className="text-zinc-500 max-w-xl mx-auto md:mx-0">Contamos con asesores certificados para flotas e individuales.</p>
              </div>
              <div className="flex items-center gap-4 justify-center md:justify-end">
                <div className="flex -space-x-3">
                  {vendedores.map((v) => (
                    <div key={v.slug} className="w-10 h-10 rounded-full border-2 border-black flex items-center justify-center bg-zinc-800">
                      <User className="w-5 h-5 text-zinc-500" />
                    </div>
                  ))}
                </div>
                <p className="text-[10px] font-black uppercase tracking-widest text-zinc-400">Certificados</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {vendedores.map((vendedor) => (
                <Link 
                  href={`/vendedor/${vendedor.slug}`} 
                  key={vendedor.slug}
                  className="group relative bg-zinc-900/40 border border-white/5 rounded-[2.5rem] p-10 hover:bg-zinc-900 transition-all active:scale-[0.98] overflow-hidden"
                >
                  <div className="absolute top-0 right-0 p-8 opacity-0 group-hover:opacity-100 transition-opacity">
                    <ChevronRight className="w-8 h-8 text-red-600" />
                  </div>
                  <div className="relative w-20 h-20 rounded-3xl bg-zinc-800 flex items-center justify-center mb-8 group-hover:bg-red-600 transition-colors duration-500">
                    <User className="w-10 h-10 text-zinc-500 group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="text-2xl font-black italic uppercase tracking-tighter mb-1 leading-none">{vendedor.nombre}</h3>
                  <p className="text-red-500 text-[10px] font-black uppercase tracking-[0.2em] mb-6">{vendedor.cargo}</p>
                  <div className="flex items-center gap-3 text-xs font-black uppercase tracking-[0.2em] text-zinc-400 group-hover:text-white transition-colors">
                    Ver Tarjeta <ChevronRight className="w-4 h-4 text-red-600" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-zinc-950 pt-32 pb-12 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
            <div className="col-span-1 lg:col-span-2 space-y-10 text-center sm:text-left">
              <Image 
                src={logoEmpresa} 
                alt="JMejia Logo" 
                height={60}
                className="object-contain h-12 mx-auto sm:mx-0"
              />
              <p className="text-zinc-500 max-w-xs text-sm leading-relaxed mx-auto sm:mx-0 font-medium">
                Lubricantes de alta gama diseñados bajo los más estrictos estándares de la industria automotriz global.
              </p>
              <div className="flex justify-center sm:justify-start gap-5">
                {[Instagram, Facebook, Linkedin].map((Icon, idx) => (
                  <a key={idx} href="#" className="p-4 bg-zinc-900/50 rounded-2xl text-zinc-500 hover:text-white hover:bg-red-600/20 border border-white/5 transition-all">
                    <Icon size={20} />
                  </a>
                ))}
              </div>
            </div>

            <div className="space-y-8 text-center sm:text-left">
              <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-white">Navegación</h4>
              <ul className="space-y-4 text-xs font-bold text-zinc-500 uppercase tracking-widest">
                <li><a href="#" className="hover:text-red-600 transition-colors">Inicio</a></li>
                <li><a href="#productos" className="hover:text-red-600 transition-colors">Catálogo</a></li>
                <li><a href="#vendedores" className="hover:text-red-600 transition-colors">Vendedores</a></li>
                <li><a href="#nosotros" className="hover:text-red-600 transition-colors">Nosotros</a></li>
              </ul>
            </div>

            <div className="space-y-8 text-center sm:text-left">
              <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-white">Legal</h4>
              <ul className="space-y-4 text-xs font-bold text-zinc-500 uppercase tracking-widest">
                <li><a href="#" className="hover:text-red-600 transition-colors">Privacidad</a></li>
                <li><a href="#" className="hover:text-red-600 transition-colors">Términos</a></li>
                <li><a href="#" className="hover:text-red-600 transition-colors">Soporte</a></li>
              </ul>
            </div>
          </div>

          <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="text-[9px] uppercase tracking-[0.5em] font-black text-zinc-600 text-center md:text-left">
              © 2026 JMEJIA PERFORMANCE. TODOS LOS DERECHOS RESERVADOS.
            </div>
            <div className="flex items-center gap-8 text-[9px] uppercase tracking-[0.3em] font-black text-zinc-500">
              <span>Precision Tech</span>
              <div className="w-1.5 h-1.5 bg-red-600 rounded-full animate-pulse"></div>
              <span>Racing Division</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

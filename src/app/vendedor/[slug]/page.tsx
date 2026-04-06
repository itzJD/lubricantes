import { notFound } from "next/navigation";
import Image from "next/image";
import { Phone, Mail, Instagram, Linkedin, MessageCircle, ChevronRight, Award, ShieldCheck, User } from "lucide-react";
import vendedoresData from "@/data/vendedores.json";
import { Vendedor } from "@/types";
import logoEmpresa from "@/recursos/JMejia.png";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function VendedorPage({ params }: PageProps) {
  const { slug } = await params;
  const vendedor = (vendedoresData as Vendedor[]).find((v) => v.slug === slug);

  if (!vendedor) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-white font-sans selection:bg-red-600">
      {/* Hero / Header Background */}
      <div className="relative h-48 bg-gradient-to-br from-zinc-800 to-black overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1486006920555-c77dcf18193c?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center"></div>
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      <div className="max-w-md mx-auto px-4 -mt-24 relative pb-12">
        {/* Profile Card */}
        <div className="bg-zinc-900 rounded-3xl p-6 shadow-2xl border border-zinc-800 backdrop-blur-sm">
          <div className="flex flex-col items-center">
            {/* Avatar - Replaced with User Icon */}
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-red-600 to-orange-600 rounded-full blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200"></div>
              <div className="relative h-32 w-32 rounded-full border-4 border-zinc-900 overflow-hidden bg-zinc-800 flex items-center justify-center">
                <User className="w-16 h-16 text-zinc-500" />
              </div>
              <div className="absolute bottom-1 right-1 bg-green-500 p-1.5 rounded-full border-2 border-zinc-900 shadow-lg">
                <ShieldCheck className="w-4 h-4 text-white" />
              </div>
            </div>

            {/* Info */}
            <h1 className="mt-6 text-2xl font-bold tracking-tight text-center">
              {vendedor.nombre}
            </h1>
            <p className="text-red-500 font-medium text-sm uppercase tracking-widest mt-1 text-center">
              {vendedor.cargo}
            </p>
            
            <div className="mt-4 flex items-center gap-2 px-3 py-1 bg-zinc-800 rounded-full text-xs text-zinc-400">
              <Award className="w-3 h-3 text-orange-500" />
              <span>{vendedor.especialidad}</span>
            </div>

            {/* Main Action Buttons */}
            <div className="w-full mt-8 space-y-3">
              <a
                href={`https://wa.me/${vendedor.whatsapp}?text=Hola%20${encodeURIComponent(vendedor.nombre)},%20vengo%20de%20tu%20tarjeta%20digital%20y%20me%20gustaría%20consultarte%20por%20lubricantes.`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between w-full bg-green-600 hover:bg-green-500 text-white font-bold py-4 px-6 rounded-2xl transition-all active:scale-95 shadow-lg shadow-green-900/20"
              >
                <div className="flex items-center gap-3">
                  <MessageCircle className="w-6 h-6" />
                  <span>WhatsApp Directo</span>
                </div>
                <ChevronRight className="w-5 h-5 opacity-50" />
              </a>

              <a
                href={`tel:${vendedor.telefono}`}
                className="flex items-center justify-between w-full bg-white text-black font-bold py-4 px-6 rounded-2xl transition-all active:scale-95 shadow-lg"
              >
                <div className="flex items-center gap-3">
                  <Phone className="w-6 h-6" />
                  <span>Llamar Ahora</span>
                </div>
                <ChevronRight className="w-5 h-5 opacity-30" />
              </a>

              <a
                href={`mailto:${vendedor.email}`}
                className="flex items-center justify-between w-full bg-zinc-800 hover:bg-zinc-700 text-white font-bold py-4 px-6 rounded-2xl transition-all active:scale-95 border border-zinc-700"
              >
                <div className="flex items-center gap-3">
                  <Mail className="w-6 h-6" />
                  <span>Enviar Email</span>
                </div>
                <ChevronRight className="w-5 h-5 opacity-30" />
              </a>
            </div>

            {/* Social Links */}
            <div className="mt-8 pt-8 border-t border-zinc-800 w-full">
              <p className="text-center text-zinc-500 text-sm font-medium mb-4">REDES SOCIALES</p>
              <div className="flex justify-center gap-6">
                {vendedor.social.instagram && (
                  <a href={`https://instagram.com/${vendedor.social.instagram}`} target="_blank" rel="noopener noreferrer" className="p-3 bg-zinc-800 rounded-xl text-zinc-400 hover:text-white hover:bg-zinc-700 transition-colors">
                    <Instagram className="w-6 h-6" />
                  </a>
                )}
                {vendedor.social.linkedin && (
                  <a href={`https://linkedin.com/in/${vendedor.social.linkedin}`} target="_blank" rel="noopener noreferrer" className="p-3 bg-zinc-800 rounded-xl text-zinc-400 hover:text-white hover:bg-zinc-700 transition-colors">
                    <Linkedin className="w-6 h-6" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Brand Logo Replaced with image */}
        <div className="mt-12 flex flex-col items-center opacity-50 grayscale hover:grayscale-0 transition-all">
          <Image 
            src={logoEmpresa} 
            alt="Empresa Logo" 
            height={60}
            className="object-contain"
          />
          <p className="text-[10px] uppercase tracking-[0.3em] font-bold mt-2">High Performance Lubricants</p>
        </div>
      </div>
    </div>
  );
}

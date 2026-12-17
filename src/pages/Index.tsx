import { useState } from "react";
import {
  Award,
  Layers,
  Sparkles,
  MapPin,
  Maximize2,
  Calendar,
  CheckCircle2,
  SlidersHorizontal,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  ShieldCheck,
  Building2,
  Compass,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ARCHITECTURE_CLIENTS_PORTFOLIO, type ProjectCaseStudy } from "@/data/clientsPortfolio";
import logo from "@/assets/logo.png";
import ahmedGoudaPhoto from "@/assets/ahmed-gouda.png";

const Index = () => {
  const [activeClientKey, setActiveClientKey] = useState<string>("nagaty");
  const [sliderPosition, setSliderPosition] = useState<number>(50);

  const activeClient: ProjectCaseStudy =
    ARCHITECTURE_CLIENTS_PORTFOLIO.find((study) => study.id === activeClientKey) ??
    ARCHITECTURE_CLIENTS_PORTFOLIO[0];

  return (
    <div className="min-h-screen bg-[#0A0A0C] text-[#F3F4F6] font-sans selection:bg-[#E5C378] selection:text-black">
      {/* Editorial Announcement Bar */}
      <div className="bg-[#121316] border-b border-white/10 px-4 py-2.5 text-xs text-center tracking-wide text-zinc-400 flex items-center justify-center gap-2">
        <Sparkles className="w-3.5 h-3.5 text-[#E5C378]" />
        <span>Bespoke Architecture & Editorial Finishing Portfolio Showcase — Designed to Awwwards Standard</span>
      </div>

      {/* Floating Minimal Nav */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-[#0A0A0C]/80 border-b border-white/10">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src={logo} alt="Architecture Portfolio Logo" className="w-9 h-9 object-contain grayscale contrast-125" />
            <div className="flex flex-col">
              <span className="text-base font-semibold tracking-wider uppercase text-white font-serif">Studio Atelier</span>
              <span className="text-[10px] text-zinc-400 tracking-widest uppercase">Architectural Excellence & Interiors</span>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-6 text-xs uppercase tracking-widest text-zinc-300">
            <a href="#clients" className="hover:text-[#E5C378] transition-colors">Client Studies</a>
            <a href="#materials" className="hover:text-[#E5C378] transition-colors">Materiality</a>
            <a href="#curator" className="hover:text-[#E5C378] transition-colors">Lead Architect</a>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="https://wa.me/201001339063"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 text-xs uppercase tracking-widest bg-white text-black hover:bg-[#E5C378] transition-all font-semibold rounded-none"
            >
              Commission Project
            </a>
          </div>
        </div>
      </header>

      {/* Hero Showcase Section */}
      <section className="relative pt-24 pb-20 px-6 border-b border-white/10 overflow-hidden">
        <div className="container mx-auto max-w-6xl">
          <div className="inline-flex items-center gap-2 border border-[#E5C378]/30 px-3 py-1 text-xs text-[#E5C378] tracking-widest uppercase mb-8 bg-[#E5C378]/5">
            <Compass className="w-3.5 h-3.5" />
            Curated Architectural Monograph (2026 Edition)
          </div>

          <h1 className="text-4xl md:text-7xl font-light font-serif tracking-tight leading-[1.1] mb-8 text-white max-w-4xl">
            Materializing Vision into
            <span className="italic block font-serif text-[#E5C378]"> Architectural Permanence.</span>
          </h1>

          <p className="text-base md:text-xl text-zinc-400 max-w-2xl font-light leading-relaxed mb-12">
            استعراض ترويجي فائق المعاصرة يوثّق مشاريع كبار العملاء (نجاتي، هشام القناوي، أشرف محرم، أحمد جودة). حلول تصميم وتنفيذ معمارية وتشطيبات متقنة، معيارية ومتوافقة مع أعلى محددات الجودة وسرعة الأداء.
          </p>

          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-8 border-t border-white/10">
            <div>
              <span className="text-2xl md:text-3xl font-serif text-white block">100%</span>
              <span className="text-xs uppercase tracking-widest text-zinc-500">Precision Joinery</span>
            </div>
            <div>
              <span className="text-2xl md:text-3xl font-serif text-[#E5C378] block">4 Dossiers</span>
              <span className="text-xs uppercase tracking-widest text-zinc-500">Elite Client Portfolio</span>
            </div>
            <div>
              <span className="text-2xl md:text-3xl font-serif text-white block">Awwwards</span>
              <span className="text-xs uppercase tracking-widest text-zinc-500">Editorial Layout Standard</span>
            </div>
            <div>
              <span className="text-2xl md:text-3xl font-serif text-white block">SEO Ready</span>
              <span className="text-xs uppercase tracking-widest text-zinc-500">Semantic & Schema.org</span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Interactive Client Portfolio Tabs */}
      <section id="clients" className="py-20 px-6 border-b border-white/10">
        <div className="container mx-auto max-w-6xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <span className="text-xs tracking-widest uppercase text-[#E5C378] block mb-2 font-mono">Case Studies Directory</span>
              <h2 className="text-3xl md:text-5xl font-serif text-white font-light">مشاريع نخبة العملاء</h2>
            </div>
            <p className="text-sm text-zinc-400 max-w-md">
              تنقل بين دراسات الحالة المتكاملة لاستعراض التحدي المعماري، فلسفة المواد، وسلايدر المقارنة التفاعلي.
            </p>
          </div>

          {/* Client Selector Navigation */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-12 border-b border-white/10 pb-6">
            {ARCHITECTURE_CLIENTS_PORTFOLIO.map((client) => {
              const isSelected = activeClientKey === client.id;
              return (
                <button
                  key={client.id}
                  onClick={() => {
                    setActiveClientKey(client.id);
                    setSliderPosition(50);
                  }}
                  className={`text-right p-4 transition-all duration-300 border-b-2 ${
                    isSelected
                      ? "border-[#E5C378] bg-white/5 text-white"
                      : "border-transparent text-zinc-500 hover:text-zinc-300 hover:bg-white/[0.02]"
                  }`}
                >
                  <span className="text-[11px] font-mono tracking-widest block text-[#E5C378] mb-1">
                    PROJECT #{client.id.toUpperCase()}
                  </span>
                  <div className="text-base font-serif font-medium">{client.client}</div>
                  <div className="text-xs text-zinc-400 truncate">{client.sector}</div>
                </button>
              );
            })}
          </div>

          {/* Active Case Study Presentation */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Dossier Meta & Story */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <span className="text-xs uppercase tracking-widest text-[#E5C378] font-mono">{activeClient.title}</span>
                <h3 className="text-2xl md:text-4xl font-serif font-light text-white mt-1 mb-3">{activeClient.client}</h3>
                <p className="text-xs text-zinc-400 uppercase tracking-widest flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-[#E5C378]" />
                  {activeClient.location} • {activeClient.year}
                </p>
              </div>

              {/* Specs Pills */}
              <div className="grid grid-cols-2 gap-3 py-4 border-y border-white/10">
                {activeClient.metrics.slice(0, 2).map((metric) => (
                  <div key={metric.label}>
                    <span className="text-[10px] uppercase tracking-widest text-zinc-500 block">{metric.label}</span>
                    <span className="text-sm font-mono text-zinc-200">{metric.value}</span>
                  </div>
                ))}
              </div>

              {/* Architectural Concept */}
              <div className="space-y-4">
                <h4 className="text-xs uppercase tracking-widest text-zinc-400 font-mono">Concept & Architectural Scope</h4>
                <p className="text-sm text-zinc-300 font-light leading-relaxed bg-[#121316] p-4 border-r-2 border-[#E5C378]">
                  {activeClient.description}
                </p>
              </div>

              {/* Curated Material Palette */}
              <div id="materials" className="space-y-3">
                <h4 className="text-xs uppercase tracking-widest text-zinc-400 font-mono">Materiality & Palette</h4>
                <div className="flex flex-wrap gap-2">
                  {activeClient.materials.map((mat, idx) => (
                    <span
                      key={idx}
                      className="text-xs px-3 py-1.5 bg-[#17181C] border border-white/10 text-zinc-300 font-light"
                    >
                      {mat}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Interactive Before/After Split Screen Slider */}
            <div className="lg:col-span-7 space-y-6">
              <div className="relative aspect-[16/10] overflow-hidden border border-white/10 bg-black select-none">
                {/* Before Image (Background Base) */}
                <img
                  src={activeClient.sliderComparison.beforeImage}
                  alt={`${activeClient.client} - حالة الموقع قبل التشطيب`}
                  className="absolute inset-0 w-full h-full object-cover filter grayscale contrast-110"
                />
                <div className="absolute bottom-4 left-4 z-10 bg-black/80 px-2.5 py-1 text-[10px] uppercase tracking-widest font-mono text-zinc-300 border border-white/20">
                  قبل التشطيب (Raw Structural Shell)
                </div>

                {/* After Image (Clipped Overlay) */}
                <div
                  className="absolute inset-0 overflow-hidden"
                  style={{ width: `${sliderPosition}%` }}
                >
                  <img
                    src={activeClient.sliderComparison.afterImage}
                    alt={`${activeClient.client} - حالة الموقع بعد التشطيب المعماري`}
                    className="absolute inset-0 w-full h-full object-cover max-w-none"
                    style={{ width: "100%", minWidth: "100%" }}
                  />
                  <div className="absolute bottom-4 right-4 z-10 bg-[#E5C378] text-black px-2.5 py-1 text-[10px] uppercase tracking-widest font-mono font-bold">
                    بعد التسليم المعماري (Handover Finish)
                  </div>
                </div>

                {/* Vertical Divider Line */}
                <div
                  className="absolute top-0 bottom-0 w-0.5 bg-white z-20 shadow-[0_0_10px_rgba(255,255,255,0.5)] cursor-ew-resize"
                  style={{ left: `${sliderPosition}%` }}
                >
                  <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-black border border-white flex items-center justify-center text-white">
                    <SlidersHorizontal className="w-3.5 h-3.5" />
                  </div>
                </div>

                {/* Native Range Controller */}
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={sliderPosition}
                  onChange={(e) => setSliderPosition(Number(e.target.value))}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-30"
                  aria-label="مقارنة قبل وبعد"
                />
              </div>

              {/* Slider Notes */}
              <div className="flex items-center justify-between text-xs text-zinc-500 font-mono">
                <span>← اسحب السلايدر للمقارنة البصرية المباشرة →</span>
                <span>{activeClient.sliderComparison.beforeLabel} → {activeClient.sliderComparison.afterLabel}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Architectural Lead Profile */}
      <section id="curator" className="py-20 px-6 border-b border-white/10 bg-[#0E0F12]">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
            <div className="md:col-span-4 flex justify-center">
              <div className="relative">
                <img
                  src={ahmedGoudaPhoto}
                  alt="المهندس أحمد جوده"
                  className="w-64 h-80 object-cover object-top border border-white/20 filter contrast-105"
                />
                <div className="absolute -bottom-3 -right-3 bg-[#E5C378] text-black px-3 py-1 text-[10px] font-mono uppercase tracking-widest font-semibold">
                  Lead Director
                </div>
              </div>
            </div>
            <div className="md:col-span-8 space-y-4">
              <span className="text-xs uppercase tracking-widest text-[#E5C378] font-mono">Engineering Leadership</span>
              <h3 className="text-3xl font-serif text-white font-light">المهندس أحمد جوده</h3>
              <p className="text-sm text-zinc-400 font-light leading-relaxed">
                أكثر من 15 عاماً من الريادة في إدارة وتصميم المشاريع الفاخرة، مع إشراف تنفيذي مباشر على أكثر من 150 موقع في التجمع الخامس، الشيخ زايد، والمعادي. الدمج الدقيق بين الحرفية المعمارية العالية والصرامة الهندسية في تسليم الجداول الزمنية.
              </p>
              <div className="pt-4 flex gap-6 text-xs font-mono uppercase tracking-widest text-zinc-300">
                <div>+15 Years Practice</div>
                <div>+150 Completed Works</div>
                <div>12 Months Guarantee</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer & Direct Commission Action */}
      <footer className="py-16 px-6 bg-black text-center border-t border-white/10">
        <div className="container mx-auto max-w-3xl space-y-6">
          <span className="text-xs uppercase tracking-widest text-zinc-500 font-mono">Ready to Commission</span>
          <h2 className="text-2xl md:text-4xl font-serif font-light text-white">
            جاهز لتحويل رؤيتك المعمارية إلى واقع؟
          </h2>
          <p className="text-sm text-zinc-400 font-light max-w-md mx-auto">
            نظام متكامل لتصميم وتنفيذ التشطيبات المعمارية الراقية وفق عقود قانونية وجداول زمنية صارمة.
          </p>
          <div className="pt-4">
            <a
              href="https://wa.me/201001339063"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 bg-[#E5C378] text-black hover:bg-white transition-all text-xs uppercase tracking-widest font-semibold font-mono"
            >
              <span>طلب دراسة معمارية وميدانية</span>
              <ChevronLeft className="w-4 h-4" />
            </a>
          </div>
          <div className="pt-12 text-[10px] font-mono uppercase tracking-widest text-zinc-600">
            © 2026 Studio Atelier Architecture • Designed to Editorial Showcase Standards
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;

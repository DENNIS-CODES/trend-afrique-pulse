"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { countryTrends } from "@/lib/trendwall-data";
import {
  motion,
  useScroll,
  useTransform,
  AnimatePresence,
  type Transition,
} from "framer-motion";
import {
  ArrowRight,
  ChevronDown,
  Menu,
  X,
  Layers,
  MapPin,
  Grid2x2,
  ShieldCheck,
  Users,
  Newspaper,
  TrendingUp,
  Heart,
  Sparkles,
  Star,
  Play,
  Globe,
} from "lucide-react";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => setReduced(!!mq.matches);
    onChange();
    mq.addEventListener?.("change", onChange);
    return () => mq.removeEventListener?.("change", onChange);
  }, []);

  return reduced;
}

/* ─── Fade-up wrapper ────────────────────────────────────── */
function FadeUp({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduced = usePrefersReducedMotion();
  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.75, delay, ease: EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ─── Letter Reveal ─────────────────────────────────────── */
function LetterReveal({
  text,
  className = "",
  delay = 0,
}: {
  text: string;
  className?: string;
  delay?: number;
}) {
  const reduced = usePrefersReducedMotion();
  if (reduced) return <span className={className}>{text}</span>;
  return (
    <span className={`inline-flex flex-wrap ${className}`} aria-label={text}>
      {text.split("").map((char, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: delay + i * 0.022, ease: EASE }}
          className={char === " " ? "mr-[0.28em]" : ""}
          aria-hidden
        >
          {char === " " ? "\u00A0" : char}
        </motion.span>
      ))}
    </span>
  );
}

/* ─── Navbar ─────────────────────────────────────────────── */
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", h, { passive: true });
    return () => window.removeEventListener("scroll", h);
  }, []);

  const scrollTo = (id: string) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <motion.nav
      initial={reduced ? undefined : { y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: EASE }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "glass border-b border-foreground/5 shadow-lg"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto flex h-16 items-center justify-between px-6">
        <span className="font-editorial text-xl tracking-tight text-foreground">
          TrendWall
          <span className="ml-1.5 text-[10px] font-sans font-normal text-primary/70 tracking-wider uppercase">
            by dennis@FAYDAfrica
          </span>
        </span>

        <div className="hidden md:flex items-center gap-3">
          <button
            onClick={() => scrollTo("mosaic")}
            className="text-sm text-muted-foreground hover:text-foreground transition-colors px-4 py-2 rounded-full hover:bg-foreground/5"
          >
            Explore Trends
          </button>
          <button
            onClick={() => scrollTo("cta")}
            className="flex items-center gap-2 text-sm font-medium bg-primary text-primary-foreground px-5 py-2.5 rounded-full hover:bg-primary/90 transition-all hover:shadow-glow"
          >
            Get Early Access <ArrowRight size={14} />
          </button>
        </div>

        <button
          className="md:hidden text-foreground"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden glass border-t border-foreground/5 px-6 py-4 flex flex-col gap-3"
          >
            <button
              onClick={() => scrollTo("mosaic")}
              className="text-sm text-muted-foreground text-left py-2"
            >
              Explore Trends
            </button>
            <button
              onClick={() => scrollTo("cta")}
              className="flex items-center gap-2 text-sm font-medium bg-primary text-primary-foreground px-5 py-2.5 rounded-full w-fit"
            >
              Get Early Access <ArrowRight size={14} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}

/* ─── Hero ───────────────────────────────────────────────── */
function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduced = usePrefersReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const imageY = useTransform(
    scrollYProgress,
    [0, 1],
    reduced ? ["0%", "0%"] : ["0%", "20%"],
  );

  const headlineY = useTransform(
    scrollYProgress,
    [0, 1],
    reduced ? ["0%", "0%"] : ["0%", "12%"],
  );

  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  const t = (delay = 0): Transition => ({ duration: 0.8, delay, ease: EASE });

  return (
    <section
      ref={ref}
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden pt-16"
    >
      <div className="absolute inset-0 bg-gradient-spotlight pointer-events-none" />

      <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-10 items-center py-20">
        <motion.div style={{ y: headlineY }} className="relative z-10">
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={t(0.1)}
          >
            <span className="inline-flex items-center gap-2 text-xs font-medium bg-primary/10 text-primary border border-primary/20 px-3 py-1.5 rounded-full mb-8">
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              Africa's Fashion Trend Intelligence
            </span>
          </motion.div>

          <h1 className="font-editorial text-[clamp(2.8rem,6.5vw,5.8rem)] leading-[0.93] tracking-tight text-foreground mb-6">
            <LetterReveal text="Stop Guessing" delay={0.2} />
            <br />
            <LetterReveal
              text="Trends."
              delay={0.55}
              className="text-primary"
            />
            <br />
            <LetterReveal text="Start Seeing" delay={0.88} />
            <br />
            <LetterReveal text="Momentum." delay={1.22} />
          </h1>

          <motion.p
            initial={reduced ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={t(1.65)}
            className="text-muted-foreground text-base md:text-lg max-w-md mb-10 leading-relaxed"
          >
            A living mosaic of what's trending in African fashion — by country.
          </motion.p>

          <motion.div
            initial={reduced ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={t(1.85)}
            className="flex flex-wrap gap-3"
          >
            <button
              onClick={() => scrollTo("mosaic")}
              className="flex items-center gap-2 bg-primary text-primary-foreground px-7 py-3.5 rounded-full font-medium text-sm hover:bg-primary/90 hover:shadow-glow transition-all"
            >
              Explore the TrendWall <ArrowRight size={15} />
            </button>
            <button
              onClick={() => scrollTo("cta")}
              className="flex items-center gap-2 border border-foreground/15 text-foreground/80 px-7 py-3.5 rounded-full text-sm hover:bg-foreground/5 hover:border-foreground/25 transition-all"
            >
              Join Early Access
            </button>
          </motion.div>

          <motion.div
            initial={reduced ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={t(2.05)}
            className="flex gap-2.5 mt-8 flex-wrap"
          >
            {[
              { label: "Nairobi ↑", color: "text-primary" },
              { label: "Lagos ↑", color: "text-primary" },
              { label: "Accra • Peaking", color: "text-accent" },
            ].map((tag) => (
              <span
                key={tag.label}
                className={`text-xs bg-foreground/5 border border-foreground/10 px-3 py-1 rounded-full font-mono ${tag.color}`}
              >
                {tag.label}
              </span>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          style={{ y: imageY }}
          initial={reduced ? false : { opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.1, delay: 0.4, ease: EASE }}
          className="relative h-[520px] lg:h-[640px]"
        >
          <div className="absolute top-0 right-0 w-[76%] h-[68%] rounded-3xl overflow-hidden shadow-tile border border-foreground/8">
            <Image
              src="https://images.pexels.com/photos/5112013/pexels-photo-5112013.jpeg?auto=compress&cs=tinysrgb&w=900"
              alt="Trending African fashion editorial"
              fill
              priority
              sizes="(min-width: 1024px) 40vw, 80vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
          </div>

          <div className="absolute bottom-0 left-0 w-[50%] h-[53%] rounded-3xl overflow-hidden shadow-tile border border-foreground/8 animate-float">
            <Image
              src="https://images.pexels.com/photos/1317712/pexels-photo-1317712.jpeg?auto=compress&cs=tinysrgb&w=900"
              alt="Street style Nairobi"
              fill
              priority
              sizes="(min-width: 1024px) 24vw, 50vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/50 via-transparent to-transparent" />
          </div>

          <div className="absolute bottom-[24%] right-[5%] w-[38%] aspect-video rounded-2xl overflow-hidden border border-foreground/10 shadow-tile glass flex items-center justify-center">
            <video
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              className="w-full h-full object-cover opacity-75"
              poster="https://images.pexels.com/photos/2170387/pexels-photo-2170387.jpeg?auto=compress&cs=tinysrgb&w=900"
            >
              <source
                src="https://videos.pexels.com/video-files/6984700/6984700-uhd_2560_1440_25fps.mp4"
                type="video/mp4"
              />
            </video>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-10 h-10 rounded-full bg-primary/90 flex items-center justify-center shadow-glow">
                <Play
                  size={13}
                  className="text-primary-foreground ml-0.5"
                  fill="currentColor"
                />
              </div>
            </div>
          </div>

          <motion.div
            animate={reduced ? {} : { y: [0, -7, 0] }}
            transition={{ repeat: Infinity, duration: 4.5, ease: "easeInOut" }}
            className="absolute top-[8%] left-[2%] glass border border-foreground/10 rounded-2xl px-4 py-3 shadow-tile"
          >
            <p className="text-xs text-muted-foreground mb-1">This week</p>
            <p className="text-sm font-medium text-foreground">Ankara Modern</p>
            <p className="text-xs text-primary font-medium mt-0.5 flex items-center gap-1">
              <TrendingUp size={10} /> +34% momentum
            </p>
          </motion.div>

          <motion.div
            animate={reduced ? {} : { y: [0, -5, 0] }}
            transition={{
              repeat: Infinity,
              duration: 5.5,
              ease: "easeInOut",
              delay: 1,
            }}
            className="absolute top-[55%] left-[38%] glass border border-accent/20 rounded-full px-3 py-1.5 shadow-tile flex items-center gap-1.5"
          >
            <Heart size={11} className="text-accent" fill="currentColor" />
            <span className="text-xs font-mono text-foreground/80">
              2.4K rising
            </span>
          </motion.div>
        </motion.div>
      </div>

      <motion.button
        onClick={() => scrollTo("insight")}
        animate={reduced ? {} : { y: [0, 7, 0] }}
        transition={{ repeat: Infinity, duration: 2.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted-foreground hover:text-foreground transition-colors"
        aria-label="Scroll down"
      >
        <ChevronDown size={24} />
      </motion.button>
    </section>
  );
}

/* ─── Insight Section ────────────────────────────────────── */
function InsightSection() {
  const statements = useMemo(
    () => [
      { text: "Trends don't rise in isolation.", accent: false },
      { text: "They rise when people respond.", accent: true },
    ],
    [],
  );

  return (
    <section
      id="insight"
      className="relative py-32 section-anchor overflow-hidden"
    >
      <div className="absolute inset-0 spotlight-pink pointer-events-none" />
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center">
          {statements.map((s, i) => (
            <FadeUp key={s.text} delay={i * 0.2} className="mb-4">
              <p
                className={`font-editorial text-[clamp(2.2rem,5.5vw,4.8rem)] leading-[1.05] tracking-tight ${
                  s.accent ? "text-primary" : "text-foreground/60"
                }`}
              >
                {s.text}
              </p>
            </FadeUp>
          ))}
          <FadeUp delay={0.6}>
            <div className="editorial-line mt-14 max-w-xs mx-auto" />
          </FadeUp>
          <FadeUp delay={0.8}>
            <p className="text-muted-foreground text-sm mt-8 max-w-sm mx-auto leading-relaxed">
              TrendWall turns collective response into directional intelligence
              — country by country.
            </p>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}

/* ─── Trust Strip ────────────────────────────────────────── */
function TrustStrip() {
  const badges = useMemo(
    () => [
      "Real demand signals",
      "Curated by experts",
      "Africa-first trends",
      "Photos + short video",
      "Category + region",
      "Built for designers",
    ],
    [],
  );

  return (
    <section
      id="trust"
      className="py-10 border-y border-foreground/6 section-anchor"
    >
      <div className="container mx-auto px-6">
        <div className="flex flex-wrap justify-center gap-3">
          {badges.map((badge, i) => (
            <motion.span
              key={badge}
              initial={
                usePrefersReducedMotion() ? false : { opacity: 0, scale: 0.9 }
              }
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.07 }}
              className="text-xs text-muted-foreground border border-foreground/10 bg-foreground/3 px-4 py-2 rounded-full hover:border-primary/30 hover:text-foreground transition-all cursor-default"
            >
              {badge}
            </motion.span>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Platform badge ─────────────────────────────────────── */
const PLATFORM_COLORS: Record<string, string> = {
  TikTok: "bg-foreground/10 text-foreground/80 border-foreground/15",
  Instagram: "bg-accent/15 text-accent border-accent/25",
  Pinterest: "bg-[#E60023]/15 text-[#E60023] border-[#E60023]/25",
  Shorts: "bg-[#FF0000]/15 text-[#FF0000] border-[#FF0000]/20",
};

/* ─── Mosaic Tile ────────────────────────────────────────── */
type TileItem = {
  id: string;
  type: "image" | "video";
  src: string;
  poster?: string;
  alt: string;
  category: string;
  region: string;
  country: string;
  trendStatus: "Rising" | "Peaking" | "Cooling";
  likes: string;
  platform: "TikTok" | "Instagram" | "Pinterest" | "Shorts";
};

function MosaicTile({
  item,
  colSpan,
  rowSpan,
}: {
  item: TileItem;
  colSpan: number;
  rowSpan: number;
}) {
  const [hovered, setHovered] = useState(false);
  const reduced = usePrefersReducedMotion();

  const statusStyles = useMemo(
    () => ({
      Rising: "bg-primary/20 text-primary border-primary/30",
      Peaking: "bg-accent/20 text-accent border-accent/30",
      Cooling: "bg-muted text-muted-foreground border-foreground/10",
    }),
    [],
  );

  const statusIcons = useMemo(
    () => ({
      Rising: <TrendingUp size={9} />,
      Peaking: <Sparkles size={9} />,
      Cooling: <ChevronDown size={9} />,
    }),
    [],
  );

  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.65, ease: EASE }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative overflow-hidden rounded-3xl border border-foreground/8 group cursor-pointer"
      style={{
        gridColumn: `span ${colSpan}`,
        gridRow: `span ${rowSpan}`,
        minHeight: rowSpan > 1 ? "320px" : "200px",
        transition: "box-shadow 0.35s ease, transform 0.35s ease",
        transform: hovered && !reduced ? "translateY(-5px)" : "translateY(0)",
        boxShadow:
          hovered && !reduced
            ? "0 20px 56px -10px hsla(0,0%,0%,0.75), 0 4px 16px -2px hsla(44,93%,63%,0.18)"
            : "0 4px 24px -4px hsla(0,0%,0%,0.55)",
      }}
    >
      {item.type === "image" ? (
        <Image
          src={item.src}
          alt={item.alt}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 45vw, 92vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          loading="lazy"
        />
      ) : (
        <div className="absolute inset-0">
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster={item.poster}
            className="w-full h-full object-cover"
          >
            <source src={item.src} type="video/mp4" />
          </video>
          <AnimatePresence>
            {hovered && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 flex items-center justify-center bg-background/30"
              >
                <div className="w-14 h-14 rounded-full bg-primary/90 flex items-center justify-center shadow-glow">
                  <Play
                    size={16}
                    className="text-primary-foreground ml-1"
                    fill="currentColor"
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}

      <div className="absolute inset-0 bg-gradient-to-t from-background/95 via-background/25 to-transparent" />

      <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
        <span
          className={`text-[9px] font-medium px-2 py-0.5 rounded-full border ${
            PLATFORM_COLORS[item.platform]
          }`}
        >
          {item.platform}
        </span>
        <span className="text-[9px] font-mono bg-background/60 backdrop-blur-sm border border-foreground/10 text-foreground/60 px-2 py-0.5 rounded-full">
          {item.country}
        </span>
      </div>

      <div className="absolute bottom-0 left-0 right-0 p-4">
        <div className="flex items-end justify-between gap-2">
          <div>
            <p className="text-[10px] text-foreground/45 mb-0.5">
              {item.category}
            </p>
            <p className="text-sm font-medium text-foreground leading-tight">
              {item.region}
            </p>
          </div>
          <div className="flex flex-col items-end gap-1.5">
            <span
              className={`flex items-center gap-1 text-[9px] font-medium px-2 py-1 rounded-full border ${
                statusStyles[item.trendStatus]
              }`}
            >
              {statusIcons[item.trendStatus]}
              {item.trendStatus}
            </span>
          </div>
        </div>

        <AnimatePresence>
          {hovered && (
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 6 }}
              className="flex items-center gap-1.5 mt-2"
            >
              <Heart size={11} className="text-accent" fill="currentColor" />
              <span className="text-xs font-mono text-accent">
                {item.likes} likes
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

/* ─── Mosaic Wall ────────────────────────────────────────── */
function MosaicWall() {
  const items: TileItem[] = [
    {
      id: "1",
      type: "image",
      src: "https://images.pexels.com/photos/7122397/pexels-photo-7122397.jpeg?auto=compress&cs=tinysrgb&w=800",
      alt: "Ankara editorial — Lagos",
      category: "Ankara Modern",
      region: "Lagos",
      country: "Nigeria",
      trendStatus: "Rising",
      likes: "12.4K",
      platform: "Instagram",
    },
    {
      id: "2",
      type: "image",
      src: "https://images.pexels.com/photos/6191906/pexels-photo-6191906.jpeg?auto=compress&cs=tinysrgb&w=800",
      alt: "Street Luxe — Nairobi",
      category: "Street Luxe",
      region: "Nairobi",
      country: "Kenya",
      trendStatus: "Peaking",
      likes: "8.7K",
      platform: "TikTok",
    },
    {
      id: "3",
      type: "image",
      src: "https://images.pexels.com/photos/15390201/pexels-photo-15390201.jpeg?auto=compress&cs=tinysrgb&w=800",
      alt: "Bridal — Accra",
      category: "Bridal",
      region: "Accra",
      country: "Ghana",
      trendStatus: "Rising",
      likes: "19.2K",
      platform: "Pinterest",
    },
    {
      id: "4",
      type: "video",
      src: "https://videos.pexels.com/video-files/6984700/6984700-uhd_2560_1440_25fps.mp4",
      poster:
        "https://images.pexels.com/photos/3819517/pexels-photo-3819517.jpeg?auto=compress&cs=tinysrgb&w=800",
      alt: "Afro-Minimal — Johannesburg",
      category: "Afro-Minimal",
      region: "Johannesburg",
      country: "S. Africa",
      trendStatus: "Peaking",
      likes: "34.1K",
      platform: "Shorts",
    },
    {
      id: "5",
      type: "image",
      src: "https://images.pexels.com/photos/17627680/pexels-photo-17627680.jpeg?auto=compress&cs=tinysrgb&w=800",
      alt: "Menswear — Kigali",
      category: "Menswear Tailoring",
      region: "Kigali",
      country: "Rwanda",
      trendStatus: "Rising",
      likes: "6.3K",
      platform: "Instagram",
    },
    {
      id: "6",
      type: "image",
      src: "https://images.pexels.com/photos/2232981/pexels-photo-2232981.jpeg?auto=compress&cs=tinysrgb&w=800",
      alt: "Accessories — Lagos",
      category: "Accessories",
      region: "Lagos",
      country: "Nigeria",
      trendStatus: "Peaking",
      likes: "9.8K",
      platform: "TikTok",
    },
    {
      id: "7",
      type: "image",
      src: "https://images.pexels.com/photos/6192554/pexels-photo-6192554.jpeg?auto=compress&cs=tinysrgb&w=800",
      alt: "Afro-Minimal — Nairobi",
      category: "Afro-Minimal",
      region: "Nairobi",
      country: "Kenya",
      trendStatus: "Cooling",
      likes: "3.1K",
      platform: "Pinterest",
    },
    {
      id: "8",
      type: "video",
      src: "https://videos.pexels.com/video-files/5699934/5699934-uhd_2560_1440_25fps.mp4",
      poster:
        "https://images.pexels.com/photos/2584269/pexels-photo-2584269.jpeg?auto=compress&cs=tinysrgb&w=800",
      alt: "Street Luxe — Accra",
      category: "Street Luxe",
      region: "Accra",
      country: "Ghana",
      trendStatus: "Rising",
      likes: "21.7K",
      platform: "Shorts",
    },
    {
      id: "9",
      type: "image",
      src: "https://images.pexels.com/photos/3768911/pexels-photo-3768911.jpeg?auto=compress&cs=tinysrgb&w=800",
      alt: "Ankara — Addis Ababa",
      category: "Ankara Modern",
      region: "Addis Ababa",
      country: "Ethiopia",
      trendStatus: "Peaking",
      likes: "7.5K",
      platform: "Instagram",
    },
    {
      id: "10",
      type: "image",
      src: "https://images.pexels.com/photos/3819517/pexels-photo-3819517.jpeg?auto=compress&cs=tinysrgb&w=800",
      alt: "Bridal — Johannesburg",
      category: "Bridal",
      region: "Johannesburg",
      country: "S. Africa",
      trendStatus: "Peaking",
      likes: "11.0K",
      platform: "Pinterest",
    },
    {
      id: "11",
      type: "image",
      src: "https://images.pexels.com/photos/1375849/pexels-photo-1375849.jpeg?auto=compress&cs=tinysrgb&w=800",
      alt: "Menswear — Johannesburg",
      category: "Menswear Tailoring",
      region: "Johannesburg",
      country: "S. Africa",
      trendStatus: "Peaking",
      likes: "5.2K",
      platform: "TikTok",
    },
    {
      id: "12",
      type: "video",
      src: "https://videos.pexels.com/video-files/4763824/4763824-uhd_2560_1440_25fps.mp4",
      poster:
        "https://images.pexels.com/photos/3622561/pexels-photo-3622561.jpeg?auto=compress&cs=tinysrgb&w=800",
      alt: "Accessories — Lagos",
      category: "Accessories",
      region: "Lagos",
      country: "Nigeria",
      trendStatus: "Rising",
      likes: "28.6K",
      platform: "Shorts",
    },
  ];

  const colSpans = [4, 3, 5, 4, 4, 4, 4, 4, 3, 5, 4, 4];
  const rowSpans = [2, 1, 1, 2, 2, 1, 1, 2, 2, 1, 1, 2];

  return (
    <section id="mosaic" className="py-24 section-anchor">
      <div className="container mx-auto px-6">
        <div className="mb-14 text-center">
          <FadeUp>
            <p className="text-xs text-primary font-medium tracking-widest uppercase mb-4">
              The Showpiece
            </p>
          </FadeUp>
          <FadeUp delay={0.1}>
            <h2 className="font-editorial text-[clamp(2.5rem,5vw,4.5rem)] leading-tight text-foreground">
              The TrendWall
            </h2>
          </FadeUp>
          <FadeUp delay={0.2}>
            <p className="text-muted-foreground text-sm mt-3 max-w-sm mx-auto">
              Likes drive momentum. Top of the wall = strongest signal.
            </p>
          </FadeUp>
          <FadeUp delay={0.35}>
            <div className="flex justify-center mt-8">
              <motion.div
                animate={{ y: [0, 7, 0] }}
                transition={{ repeat: Infinity, duration: 2.2 }}
              >
                <ChevronDown size={20} className="text-muted-foreground" />
              </motion.div>
            </div>
          </FadeUp>
        </div>

        <div className="mosaic-grid" style={{ gridAutoRows: "140px" }}>
          {items.map((item, i) => (
            <MosaicTile
              key={item.id}
              item={item}
              colSpan={colSpans[i] ?? 4}
              rowSpan={rowSpans[i] ?? 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Country Discovery ──────────────────────────────────── */
function CountryDiscovery() {
  const [active, setActive] = useState(0);
  const [videoHovered, setVideoHovered] = useState(false);
  const reduced = usePrefersReducedMotion();
  const activeCountry = countryTrends[active];

  return (
    <section id="countries" className="py-24 section-anchor">
      <div className="container mx-auto px-6">
        <div className="editorial-line mb-20" />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div>
            <FadeUp>
              <p className="text-xs text-primary font-medium tracking-widest uppercase mb-4">
                Country Discovery
              </p>
            </FadeUp>
            <FadeUp delay={0.1}>
              <h2 className="font-editorial text-[clamp(2.2rem,4.5vw,4rem)] leading-tight text-foreground mb-6">
                Trends move
                <br />
                by place.
              </h2>
            </FadeUp>
            <FadeUp delay={0.2}>
              <p className="text-muted-foreground text-sm leading-relaxed max-w-sm mb-10">
                Local trends surface first. Select a country below to get a live
                sneak peek of what's dominating — from street style to bridal,
                region by region.
              </p>
            </FadeUp>

            <FadeUp delay={0.3}>
              <div className="flex flex-wrap gap-2 mb-10">
                {countryTrends.map((c, i) => (
                  <button
                    key={c.country}
                    onClick={() => setActive(i)}
                    className={`text-xs px-4 py-2 rounded-full border transition-all duration-300 ${
                      active === i
                        ? "bg-primary text-primary-foreground border-primary shadow-glow"
                        : "border-foreground/15 text-muted-foreground hover:border-foreground/30 hover:text-foreground"
                    }`}
                  >
                    {c.country}
                  </button>
                ))}
              </div>
            </FadeUp>

            <FadeUp delay={0.4}>
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeCountry.country + "-bars"}
                  initial={reduced ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4, ease: EASE }}
                  className="glass border border-foreground/10 rounded-2xl p-5"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <Globe size={13} className="text-primary" />
                      <span className="text-xs text-primary font-medium">
                        {activeCountry.city}
                      </span>
                    </div>
                    <span className="text-xs font-mono bg-primary/10 text-primary border border-primary/20 px-2.5 py-1 rounded-full">
                      {activeCountry.momentum} this week
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground mb-1">
                    Hottest category
                  </p>
                  <p className="font-editorial text-xl text-foreground mb-4">
                    {activeCountry.hot}
                  </p>
                  <div className="space-y-2.5">
                    {["Mon", "Wed", "Fri", "Today"].map((day, i) => {
                      const widths = [45, 62, 78, 95];
                      return (
                        <div key={day} className="flex items-center gap-3">
                          <span className="text-[10px] text-muted-foreground w-10 shrink-0">
                            {day}
                          </span>
                          <div className="flex-1 h-1 bg-foreground/8 rounded-full overflow-hidden">
                            <motion.div
                              key={activeCountry.country + day}
                              initial={{ width: 0 }}
                              animate={{ width: `${widths[i]}%` }}
                              transition={{
                                duration: 0.7,
                                delay: i * 0.08,
                                ease: EASE,
                              }}
                              className="h-full bg-primary rounded-full"
                            />
                          </div>
                          <span className="text-[10px] font-mono text-muted-foreground w-8 text-right">
                            {widths[i]}%
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </motion.div>
              </AnimatePresence>
            </FadeUp>
          </div>

          <div className="relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCountry.country + "-preview"}
                initial={reduced ? false : { opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.55, ease: EASE }}
              >
                <div className="flex items-center gap-2 mb-4">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                  <p className="text-xs text-primary font-medium tracking-wide uppercase">
                    Sneak Preview — {activeCountry.country}
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-2 mb-3">
                  {activeCountry.previewImages.map((src, i) => (
                    <motion.div
                      key={src}
                      initial={reduced ? false : { opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.5,
                        delay: i * 0.1,
                        ease: EASE,
                      }}
                      className="relative aspect-[3/4] rounded-2xl overflow-hidden border border-foreground/8 shadow-tile group cursor-pointer"
                    >
                      <Image
                        src={src}
                        alt={`${activeCountry.country} trending look ${i + 1}`}
                        fill
                        sizes="(min-width: 1024px) 12vw, 28vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
                      {i === 0 && (
                        <div className="absolute top-2 left-2">
                          <span className="text-[9px] bg-primary/90 text-primary-foreground px-2 py-0.5 rounded-full font-medium">
                            #1 Rising
                          </span>
                        </div>
                      )}
                      <div className="absolute bottom-2 left-2">
                        <span className="text-[9px] text-foreground/70 font-mono">
                          {activeCountry.city}
                        </span>
                      </div>
                    </motion.div>
                  ))}
                </div>

                <motion.div
                  initial={reduced ? false : { opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.35, ease: EASE }}
                  className="relative w-full rounded-2xl overflow-hidden border border-foreground/8 shadow-tile cursor-pointer"
                  style={{ aspectRatio: "16/7" }}
                  onMouseEnter={() => setVideoHovered(true)}
                  onMouseLeave={() => setVideoHovered(false)}
                >
                  <video
                    key={activeCountry.topVideo}
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    poster={activeCountry.topVideoPoster}
                    className="w-full h-full object-cover"
                  >
                    <source src={activeCountry.topVideo} type="video/mp4" />
                  </video>
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/10 to-transparent" />

                  <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between">
                    <div>
                      <p className="text-[10px] text-foreground/50 mb-0.5">
                        {activeCountry.topVideoCategory}
                      </p>
                      <p className="text-sm font-medium text-foreground">
                        {activeCountry.city} • Top Clip
                      </p>
                    </div>
                    <AnimatePresence>
                      {videoHovered && (
                        <motion.div
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.8 }}
                          className="w-9 h-9 rounded-full bg-primary/90 flex items-center justify-center shadow-glow"
                        >
                          <Play
                            size={12}
                            className="text-primary-foreground ml-0.5"
                            fill="currentColor"
                          />
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  <div className="absolute top-3 right-3">
                    <span className="flex items-center gap-1.5 text-[9px] bg-background/70 backdrop-blur-sm border border-foreground/10 text-foreground/70 px-2 py-1 rounded-full">
                      <span className="w-1 h-1 rounded-full bg-primary animate-pulse" />
                      Trending now
                    </span>
                  </div>
                </motion.div>
              </motion.div>
            </AnimatePresence>

            <div
              className="absolute -inset-4 rounded-3xl -z-10 opacity-20"
              style={{
                background:
                  "radial-gradient(ellipse 80% 80% at 50% 50%, hsl(var(--primary) / 0.3), transparent)",
              }}
            />
          </div>
        </div>

        <div className="editorial-line mt-20" />
      </div>
    </section>
  );
}

/* ─── Likes as Signal ────────────────────────────────────── */
function LikesAsSignal() {
  const reduced = usePrefersReducedMotion();

  const cards = useMemo(
    () => [
      { label: "Cooling", likes: "1.2K", y: 40, scale: 0.9, opacity: 0.4 },
      { label: "Peaking", likes: "8.7K", y: 20, scale: 0.95, opacity: 0.7 },
      { label: "Rising ↑", likes: "24.3K", y: 0, scale: 1, opacity: 1 },
    ],
    [],
  );

  return (
    <section id="signal" className="py-24 section-anchor">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <FadeUp className="order-2 lg:order-1">
            <div className="relative h-72 flex items-end justify-center">
              {cards.map((card, i) => (
                <motion.div
                  key={card.label}
                  animate={
                    reduced
                      ? {}
                      : {
                          y: [card.y, card.y - 6, card.y],
                        }
                  }
                  transition={{
                    repeat: Infinity,
                    duration: 4 + i * 0.8,
                    ease: "easeInOut",
                    delay: i * 0.3,
                  }}
                  className="absolute glass border border-foreground/10 rounded-2xl p-4 shadow-tile"
                  style={{
                    bottom: `${i * 28}%`,
                    left: `${12 + i * 6}%`,
                    right: `${12 + (2 - i) * 6}%`,
                    opacity: card.opacity,
                    transform: `scale(${card.scale}) translateY(${card.y}px)`,
                    zIndex: i + 1,
                  }}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">
                      Ankara Modern
                    </span>
                    <span
                      className={`text-[10px] font-medium px-2 py-0.5 rounded-full border ${
                        i === 2
                          ? "bg-primary/20 text-primary border-primary/30"
                          : i === 1
                            ? "bg-accent/20 text-accent border-accent/30"
                            : "bg-muted text-muted-foreground border-foreground/10"
                      }`}
                    >
                      {card.label}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 mt-3">
                    <Heart
                      size={11}
                      className={
                        i === 2 ? "text-primary" : "text-muted-foreground"
                      }
                      fill={i === 2 ? "currentColor" : "none"}
                    />
                    <span className="text-sm font-mono font-medium text-foreground">
                      {card.likes}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </FadeUp>

          <div className="order-1 lg:order-2">
            <FadeUp>
              <p className="text-xs text-primary font-medium tracking-widest uppercase mb-4">
                The Signal
              </p>
            </FadeUp>
            <FadeUp delay={0.1}>
              <h2 className="font-editorial text-[clamp(2.2rem,4.5vw,4rem)] leading-tight text-foreground mb-5">
                On TrendWall,
                <br />
                <span className="text-primary">likes are direction.</span>
              </h2>
            </FadeUp>
            <FadeUp delay={0.2}>
              <p className="text-muted-foreground text-sm leading-relaxed max-w-sm mb-8">
                Every like moves a trend. Not as vanity — as signal. The more
                people respond, the higher it rises. The wall reorders itself.
                The best ideas float to the top.
              </p>
            </FadeUp>
            <FadeUp delay={0.3}>
              <div className="flex flex-col gap-3">
                {[
                  {
                    icon: <TrendingUp size={14} />,
                    text: "More likes → higher on the wall",
                  },
                  {
                    icon: <Globe size={14} />,
                    text: "Country-filtered momentum",
                  },
                  {
                    icon: <Star size={14} />,
                    text: "Top = strongest collective signal",
                  },
                ].map((item) => (
                  <div
                    key={item.text}
                    className="flex items-center gap-3 text-sm text-muted-foreground"
                  >
                    <span className="text-primary">{item.icon}</span>
                    {item.text}
                  </div>
                ))}
              </div>
            </FadeUp>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── Story visuals ──────────────────────────────────────── */
function LikesVisual() {
  return (
    <div className="w-full h-full flex items-center justify-center gap-4 p-8">
      <div className="glass border border-foreground/10 rounded-2xl p-5 flex-1 text-center shadow-tile">
        <Heart size={22} className="text-muted-foreground mx-auto mb-2" />
        <p className="text-2xl font-bold text-foreground">42.8K</p>
        <p className="text-xs text-muted-foreground mt-1">Likes on post</p>
        <div className="mt-3 h-1 w-full bg-foreground/5 rounded-full overflow-hidden">
          <div className="h-full w-full bg-accent/50 rounded-full" />
        </div>
      </div>
      <div className="text-muted-foreground text-lg font-light self-center">
        ≠
      </div>
      <div className="glass border border-primary/20 rounded-2xl p-5 flex-1 text-center shadow-glow">
        <TrendingUp size={22} className="text-primary mx-auto mb-2" />
        <p className="text-2xl font-bold text-primary">312</p>
        <p className="text-xs text-muted-foreground mt-1">Units in demand</p>
        <div className="mt-3 h-1 w-full bg-foreground/5 rounded-full overflow-hidden">
          <div className="h-full w-[20%] bg-primary rounded-full" />
        </div>
      </div>
    </div>
  );
}

function CultureVisual() {
  const tags = [
    "Nairobi ↑",
    "Lagos ↑",
    "Accra • Peaking",
    "Kigali →",
    "Jo'burg ↑",
    "Addis →",
  ];
  const reduced = usePrefersReducedMotion();

  return (
    <div className="w-full h-full p-8 flex items-center justify-center">
      <div className="relative w-full max-w-sm h-64">
        <Image
          src="https://images.pexels.com/photos/15456011/pexels-photo-15456011.jpeg?w=900&q=80"
          alt="Cultural diversity"
          fill
          sizes="(min-width: 1024px) 26vw, 80vw"
          className="object-cover rounded-3xl opacity-25"
          loading="lazy"
        />
        {tags.map((tag, i) => (
          <motion.span
            key={tag}
            animate={reduced ? {} : { y: [0, -4 + (i % 3), 0] }}
            transition={{
              repeat: Infinity,
              duration: 3.5 + i * 0.4,
              delay: i * 0.25,
            }}
            className="absolute text-xs font-mono bg-background/80 border border-foreground/15 px-3 py-1.5 rounded-full text-foreground/80 glass"
            style={{
              top: `${8 + (i % 3) * 28}%`,
              left: i % 2 === 0 ? `${4 + (i % 3) * 6}%` : "auto",
              right: i % 2 !== 0 ? `${4 + ((i - 1) % 3) * 6}%` : "auto",
            }}
          >
            {tag}
          </motion.span>
        ))}
      </div>
    </div>
  );
}

function ConfidenceVisual() {
  const reduced = usePrefersReducedMotion();
  return (
    <div className="w-full h-full p-8 flex items-center justify-center">
      <div className="relative w-full max-w-xs">
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            initial={reduced ? false : { y: 20 * i, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 - i * 0.2 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15, duration: 0.6 }}
            className="glass border border-foreground/10 rounded-2xl p-4 shadow-tile mb-3"
            style={{
              transform: `translateY(${i * -8}px) scale(${1 - i * 0.03})`,
              zIndex: 3 - i,
              position: "relative",
            }}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-muted-foreground">
                Ankara Modern
              </span>
              <span className="text-xs text-primary font-medium bg-primary/10 px-2 py-0.5 rounded-full">
                {i === 0 ? "Rising" : "Peaking"}
              </span>
            </div>
            <div className="h-1.5 w-full bg-foreground/8 rounded-full overflow-hidden">
              <div
                className="h-full bg-primary rounded-full"
                style={{ width: i === 0 ? "85%" : i === 1 ? "64%" : "46%" }}
              />
            </div>
            <p className="text-xs text-muted-foreground mt-2">
              {i === 0 ? "Lagos" : i === 1 ? "Nairobi" : "Accra"}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

/* ─── Story Section ──────────────────────────────────────── */
function StorySection({
  tag,
  heading,
  body,
  visual,
  reverse = false,
}: {
  tag: string;
  heading: string;
  body: string;
  visual: string;
  reverse?: boolean;
}) {
  const reduced = usePrefersReducedMotion();
  const visuals: Record<string, React.ReactNode> = {
    likes: <LikesVisual />,
    culture: <CultureVisual />,
    confidence: <ConfidenceVisual />,
  };

  return (
    <div
      className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center py-16 ${
        reverse ? "lg:[&>*:first-child]:order-2" : ""
      }`}
    >
      <motion.div
        initial={reduced ? false : { opacity: 0, x: reverse ? 40 : -40 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.8, ease: EASE }}
      >
        <p className="text-xs text-primary font-medium tracking-widest uppercase mb-4">
          {tag}
        </p>
        <h3 className="font-editorial text-[clamp(2rem,4vw,3.5rem)] leading-tight text-foreground mb-5">
          {heading}
        </h3>
        <p className="text-muted-foreground text-base leading-relaxed max-w-md">
          {body}
        </p>
      </motion.div>

      <motion.div
        initial={reduced ? false : { opacity: 0, x: reverse ? -40 : 40 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.8, delay: 0.15, ease: EASE }}
        className="h-[340px] rounded-3xl overflow-hidden border border-foreground/8 glass relative"
        style={{ boxShadow: "0 4px 24px -4px hsla(0,0%,0%,0.6)" }}
      >
        {visuals[visual]}
      </motion.div>
    </div>
  );
}

/* ─── Why It Matters ─────────────────────────────────────── */
function WhyItMatters() {
  const beats = useMemo(
    () => [
      {
        tag: "01 — The Problem",
        heading: "Likes aren't demand.",
        body: "Thousands of likes don't move a single unit. TrendWall maps collective response — not applause.",
        visual: "likes",
      },
      {
        tag: "02 — The Insight",
        heading: "Local culture drives what sells.",
        body: "Fashion in Africa isn't monolithic. Lagos, Nairobi, Accra — each market pulses differently. We track all of it.",
        visual: "culture",
      },
      {
        tag: "03 — The Result",
        heading: "Design with clarity. Produce with confidence.",
        body: "When you know what's rising and what's fading, every design decision becomes sharper and every production run leaner.",
        visual: "confidence",
      },
    ],
    [],
  );

  return (
    <section id="why" className="py-16 section-anchor">
      <div className="container mx-auto px-6">
        <div className="editorial-line mb-20" />
        <FadeUp className="text-center mb-4">
          <p className="text-xs text-primary font-medium tracking-widest uppercase">
            Why It Matters
          </p>
        </FadeUp>
        {beats.map((beat, i) => (
          <StorySection key={beat.tag} {...beat} reverse={i % 2 !== 0} />
        ))}
        <div className="editorial-line mt-20" />
      </div>
    </section>
  );
}

/* ─── Feature Grid ───────────────────────────────────────── */
function FeatureGrid() {
  const reduced = usePrefersReducedMotion();
  const features = useMemo(
    () => [
      {
        Icon: Layers,
        title: "Category Filtering",
        desc: "Filter by Ankara, Bridal, Street Luxe, Menswear and more.",
        accent: "yellow",
      },
      {
        Icon: MapPin,
        title: "Region Momentum",
        desc: "Track what's rising in Lagos, Nairobi, Accra and beyond.",
        accent: "green",
      },
      {
        Icon: Grid2x2,
        title: "Photo + Video Rhythm",
        desc: "A mosaic of real looks and short clips — no algorithm fluff.",
        accent: "pink",
      },
      {
        Icon: ShieldCheck,
        title: "Expert Curation",
        desc: "Designers and stylists vet every piece for quality and relevance.",
        accent: "yellow",
      },
      {
        Icon: Users,
        title: "Community Signals",
        desc: "Real saves, shares and demand signals from inside the industry.",
        accent: "green",
      },
      {
        Icon: Newspaper,
        title: "Weekly Trend Digest",
        desc: "A curated briefing every week — signal over noise.",
        accent: "pink",
      },
    ],
    [],
  );

  const accentStyles: Record<
    string,
    { border: string; icon: string; dot: string }
  > = useMemo(
    () => ({
      yellow: {
        border: "border-primary/20 hover:border-primary/50 hover:shadow-glow",
        icon: "bg-primary/10 text-primary",
        dot: "bg-primary",
      },
      green: {
        border:
          "border-secondary/40 hover:border-[hsl(var(--tw-green-bright))/60]",
        icon: "bg-secondary/40 text-foreground/70",
        dot: "bg-[hsl(158,60%,35%)]",
      },
      pink: {
        border:
          "border-accent/20 hover:border-accent/50 hover:shadow-glow-pink",
        icon: "bg-accent/10 text-accent",
        dot: "bg-accent",
      },
    }),
    [],
  );

  return (
    <section id="features" className="py-24 section-anchor">
      <div className="container mx-auto px-6">
        <div className="text-center mb-14">
          <FadeUp>
            <p className="text-xs text-primary font-medium tracking-widest uppercase mb-4">
              Built for creators
            </p>
          </FadeUp>
          <FadeUp delay={0.1}>
            <h2 className="font-editorial text-[clamp(2rem,4vw,3.5rem)] text-foreground">
              Everything you need to read the market.
            </h2>
          </FadeUp>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((f, i) => {
            const styles = accentStyles[f.accent];
            return (
              <motion.div
                key={f.title}
                initial={reduced ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
                className={`group glass rounded-3xl p-7 border transition-all duration-300 hover:-translate-y-1 ${styles.border}`}
              >
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center mb-5 ${styles.icon}`}
                >
                  <f.Icon size={18} />
                </div>
                <h4 className="text-sm font-semibold text-foreground mb-2">
                  {f.title}
                </h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {f.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ─── Creator Hub Teaser ─────────────────────────────────── */
function CreatorHub() {
  const tabs = useMemo(() => ["What's New", "Promoted"], []);
  const [active, setActive] = useState(0);
  const reduced = usePrefersReducedMotion();

  const cards = useMemo(
    () => [
      {
        img: "https://images.pexels.com/photos/19578020/pexels-photo-19578020.jpeg?w=400&q=80",
        name: "Zara O.",
        location: "Lagos",
        category: "Ankara Modern",
        likes: "3.2K",
      },
      {
        img: "https://images.pexels.com/photos/9439696/pexels-photo-9439696.jpeg?w=400&q=80",
        name: "Amara K.",
        location: "Nairobi",
        category: "Street Luxe",
        likes: "1.8K",
      },
      {
        img: "https://images.pexels.com/photos/29887049/pexels-photo-29887049.jpeg?w=400&q=80",
        name: "Yemi A.",
        location: "Accra",
        category: "Bridal",
        likes: "5.6K",
      },
    ],
    [],
  );

  return (
    <section id="creators" className="py-24 section-anchor">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div>
            <FadeUp>
              <p className="text-xs text-primary font-medium tracking-widest uppercase mb-4">
                Creator Hub
              </p>
            </FadeUp>
            <FadeUp delay={0.1}>
              <h2 className="font-editorial text-[clamp(2.2rem,4.5vw,4rem)] leading-tight text-foreground mb-5">
                Creators shape
                <br />
                the signal.
              </h2>
            </FadeUp>
            <FadeUp delay={0.2}>
              <p className="text-muted-foreground text-sm leading-relaxed max-w-sm mb-10">
                TrendWall isn't a feed. It's a curated signal from Africa's most
                attuned creators, stylists, and designers — not an algorithm.
              </p>
            </FadeUp>
            <FadeUp delay={0.3}>
              <div className="flex gap-2">
                {["Curation, not noise.", "Taste, not traffic."].map((pill) => (
                  <span
                    key={pill}
                    className="text-xs border border-foreground/15 text-muted-foreground px-3 py-1.5 rounded-full"
                  >
                    {pill}
                  </span>
                ))}
              </div>
            </FadeUp>
          </div>

          <FadeUp delay={0.2}>
            <div className="glass border border-foreground/10 rounded-3xl p-6 shadow-tile">
              <div className="flex gap-1 mb-6 bg-foreground/5 rounded-full p-1 w-fit">
                {tabs.map((tab, i) => (
                  <button
                    key={tab}
                    onClick={() => setActive(i)}
                    className={`text-xs px-4 py-1.5 rounded-full transition-all duration-300 ${
                      active === i
                        ? "bg-primary text-primary-foreground"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              <div className="flex flex-col gap-3">
                {cards.map((card, i) => (
                  <motion.div
                    key={card.name}
                    initial={reduced ? false : { opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1, duration: 0.5 }}
                    className="flex items-center gap-4 p-3 rounded-2xl hover:bg-foreground/4 transition-colors group/card"
                  >
                    <div className="w-12 h-12 rounded-2xl overflow-hidden border border-foreground/10 shrink-0 relative">
                      <Image
                        src={card.img}
                        alt={card.name}
                        fill
                        sizes="48px"
                        className="object-cover"
                        loading="lazy"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-foreground truncate">
                        {card.name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {card.location} · {card.category}
                      </p>
                    </div>
                    <div className="flex items-center gap-1 shrink-0">
                      <Heart
                        size={11}
                        className="text-accent"
                        fill="currentColor"
                      />
                      <span className="text-xs font-mono text-muted-foreground">
                        {card.likes}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="mt-5 pt-4 border-t border-foreground/6 text-center">
                <span className="text-xs text-muted-foreground">
                  Curated by{" "}
                  <span className="text-foreground font-medium">
                    FAYDAfrica
                  </span>
                </span>
              </div>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}

/* ─── CTA Section ────────────────────────────────────────── */
function CTASection() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    setStatus(valid ? "success" : "error");
    if (valid) setEmail("");
  };

  return (
    <section id="cta" className="relative py-36 overflow-hidden section-anchor">
      <div className="absolute inset-0 bg-gradient-cta pointer-events-none" />
      <div className="absolute inset-0 spotlight pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-xl mx-auto text-center">
          <FadeUp>
            <p className="text-xs text-primary font-medium tracking-widest uppercase mb-5">
              Early Access
            </p>
          </FadeUp>
          <FadeUp delay={0.1}>
            <h2 className="font-editorial text-[clamp(2.8rem,6vw,5rem)] leading-[1] text-foreground mb-4">
              Design with clarity.
              <br />
              <span className="text-primary">Build with confidence.</span>
            </h2>
          </FadeUp>
          <FadeUp delay={0.2}>
            <p className="text-muted-foreground text-sm mb-10">
              Get notified when TrendWall opens.
            </p>
          </FadeUp>

          <FadeUp delay={0.3}>
            <form
              onSubmit={handleSubmit}
              className="flex gap-3 flex-col sm:flex-row max-w-md mx-auto"
            >
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setStatus("idle");
                }}
                placeholder="your@email.com"
                className="flex-1 bg-muted border border-foreground/10 text-foreground placeholder:text-muted-foreground rounded-full px-5 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                required
                aria-label="Email address"
              />
              <button
                type="submit"
                className="bg-primary text-primary-foreground px-6 py-3 rounded-full text-sm font-medium hover:bg-primary/90 hover:shadow-glow transition-all flex items-center gap-2 whitespace-nowrap justify-center"
              >
                Request Access <ArrowRight size={15} />
              </button>
            </form>
          </FadeUp>

          <AnimatePresence>
            {status === "success" && (
              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="text-primary text-sm mt-4"
              >
                ✓ You're on the list. We'll be in touch.
              </motion.p>
            )}
            {status === "error" && (
              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="text-accent text-sm mt-4"
              >
                Please enter a valid email address.
              </motion.p>
            )}
          </AnimatePresence>

          <FadeUp delay={0.45}>
            <p className="text-xs text-muted-foreground mt-5">
              No spam. Just the signal.
            </p>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}

/* ─── Footer ─────────────────────────────────────────────── */
function Footer() {
  return (
    <footer className="border-t border-foreground/6 py-10">
      <div className="container mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <span className="font-editorial text-foreground">TrendWall</span>
          <span className="text-muted-foreground text-xs">
            © {new Date().getFullYear()}
          </span>
          <span className="text-foreground/20 text-xs">·</span>
          <span className="text-xs text-muted-foreground">
            Part of FAYDAfrica
          </span>
        </div>
        <div className="flex gap-6">
          {[
            { label: "FAYDAfrica", href: "#" },
            { label: "Privacy", href: "#" },
            { label: "Contact", href: "#" },
          ].map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="text-xs text-muted-foreground hover:text-foreground transition-colors"
            >
              {l.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}

/* ─── Root ───────────────────────────────────────────────── */
export default function TrendWallLanding() {
  return (
    <div className="relative min-h-screen bg-background text-foreground overflow-x-hidden">
      <div className="grain-overlay" aria-hidden="true" />
      <Navbar />
      <main>
        <Hero />
        <TrustStrip />
        <InsightSection />
        <MosaicWall />
        <CountryDiscovery />
        <LikesAsSignal />
        <WhyItMatters />
        <FeatureGrid />
        <CreatorHub />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}

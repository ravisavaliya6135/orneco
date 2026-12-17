import { useEffect, useState, type ReactNode } from "react";

/* ---------- Brand mark ---------- */
const LOGO_SYMBOL_PATH =
  "M 65.0 2.25 L 51.25 8.0 L 41.5 15.0 L 31.0 28.0 L 24.75 43.75 L 12.0 51.0 L 5.5 57.5 L 0.0 66.75 L 5.25 68.25 L 10.75 59.5 L 18.25 53.0 L 34.5 46.75 L 49.25 46.75 L 58.5 48.75 L 101.5 65.25 L 99.75 75.0 L 92.0 91.75 L 84.25 98.5 L 76.0 99.75 L 70.25 97.0 L 64.5 91.25 L 60.0 83.25 L 56.5 71.75 L 54.5 53.0 L 33.75 52.0 L 24.0 56.0 L 24.75 68.0 L 28.5 78.75 L 34.75 89.25 L 44.25 99.0 L 66.25 109.75 L 90.75 109.75 L 106.5 103.0 L 116.25 95.5 L 127.5 80.75 L 132.25 66.25 L 148.0 57.5 L 153.75 51.25 L 156.75 45.0 L 152.0 43.5 L 144.5 53.5 L 135.5 59.25 L 124.0 62.0 L 115.5 62.0 L 94.75 57.5 L 71.0 47.25 L 57.25 43.5 L 57.25 36.25 L 63.75 21.25 L 72.75 13.25 L 82.0 12.25 L 90.0 17.5 L 97.0 28.5 L 100.5 39.75 L 102.0 54.25 L 116.0 57.25 L 123.5 57.25 L 133.0 54.5 L 132.25 44.25 L 128.5 32.75 L 120.0 19.75 L 111.75 12.0 L 99.75 5.0 L 87.0 1.25 Z";

const LOGO_WORDMARK_PATH =
  "M 193.25 21.5 L 193.25 26.25 L 193.75 26.75 L 218.0 26.75 L 218.5 26.5 L 218.5 21.0 L 218.0 20.5 L 194.0 20.5 L 193.5 20.75 L 193.5 21.25 Z M 286.0 10.5 L 285.0 12.75 L 284.25 13.5 L 284.0 15.0 L 283.25 16.0 L 283.25 18.0 L 282.25 20.5 L 282.25 26.75 L 283.25 29.25 L 283.25 31.25 L 284.25 32.75 L 284.25 33.5 L 285.0 34.5 L 285.25 35.5 L 288.0 39.25 L 289.75 41.0 L 291.5 42.0 L 293.0 43.5 L 294.0 43.75 L 295.5 44.75 L 296.25 44.75 L 297.25 45.5 L 299.25 45.5 L 301.25 46.5 L 317.75 46.5 L 319.5 45.5 L 321.75 45.5 L 322.75 44.75 L 325.5 43.75 L 326.25 43.0 L 328.25 42.0 L 332.0 38.25 L 334.5 34.25 L 335.5 32.0 L 335.5 30.75 L 336.0 29.5 L 336.75 29.0 L 336.75 18.25 L 335.75 17.0 L 335.5 15.0 L 334.75 14.0 L 333.75 11.5 L 332.75 10.5 L 331.75 8.75 L 329.25 6.25 L 328.75 6.25 L 326.75 4.75 L 322.5 2.75 L 320.5 2.75 L 319.0 1.75 L 300.25 1.75 L 298.5 2.75 L 296.0 3.0 L 295.5 3.5 L 294.25 3.75 L 291.75 5.0 L 288.75 7.5 Z M 292.5 15.25 L 295.5 12.0 L 296.5 11.75 L 297.75 10.75 L 298.75 10.5 L 299.75 9.75 L 303.0 9.5 L 316.5 9.5 L 319.25 9.75 L 320.75 10.75 L 321.75 11.0 L 323.0 11.75 L 325.5 14.25 L 327.25 16.5 L 328.25 19.0 L 328.25 20.0 L 329.0 21.5 L 329.0 26.5 L 328.0 28.75 L 328.0 29.75 L 326.25 33.0 L 323.0 36.25 L 322.5 36.25 L 321.0 37.25 L 320.25 37.25 L 319.0 38.25 L 300.5 38.25 L 299.5 38.0 L 298.5 37.25 L 297.25 37.0 L 296.25 36.0 L 294.75 35.25 L 293.5 34.0 L 291.75 31.25 L 291.5 30.0 L 290.75 29.0 L 290.5 28.25 L 290.25 25.0 L 290.5 20.0 L 290.75 19.0 L 291.5 18.0 L 291.5 17.25 L 292.25 16.25 Z M 233.0 9.25 L 232.0 11.25 L 231.0 12.25 L 231.0 13.25 L 230.0 14.5 L 230.0 15.5 L 229.0 17.5 L 229.0 20.75 L 228.5 22.5 L 229.0 29.75 L 230.0 31.5 L 230.0 32.5 L 232.5 37.25 L 237.5 42.5 L 238.5 42.75 L 241.0 44.5 L 242.5 44.75 L 243.25 45.5 L 245.25 45.5 L 247.25 46.5 L 274.25 46.25 L 274.5 38.75 L 274.0 38.25 L 246.5 38.25 L 242.25 36.25 L 238.5 32.5 L 237.25 30.25 L 237.0 28.25 L 236.25 27.25 L 236.25 20.5 L 237.0 19.5 L 237.25 17.75 L 239.75 14.0 L 243.5 10.75 L 244.5 10.75 L 245.5 9.75 L 249.0 9.5 L 273.5 9.5 L 274.5 8.75 L 274.25 2.0 L 246.25 1.75 L 244.5 2.75 L 242.5 2.75 L 241.25 3.75 L 240.25 3.75 L 236.0 6.25 Z M 180.5 2.0 L 180.25 46.0 L 180.75 46.5 L 219.75 46.25 L 220.25 45.25 L 220.25 39.5 L 219.5 38.25 L 188.25 38.25 L 187.75 37.75 L 187.5 10.75 L 188.25 9.5 L 219.0 9.5 L 219.5 9.25 L 220.0 7.75 L 220.0 2.5 L 219.0 1.75 Z M 64.25 2.0 L 64.25 46.25 L 71.0 46.5 L 71.5 46.0 L 71.5 10.5 L 72.25 9.5 L 99.5 9.75 L 101.25 10.75 L 103.25 12.75 L 104.5 15.25 L 104.5 21.0 L 103.5 23.5 L 101.5 25.75 L 100.25 26.0 L 99.25 27.0 L 77.25 27.25 L 77.25 33.25 L 77.75 33.75 L 93.5 33.75 L 96.75 36.5 L 105.5 46.25 L 116.0 46.25 L 103.75 33.5 L 103.75 32.75 L 109.75 27.5 L 111.75 23.25 L 111.75 12.75 L 109.75 8.5 L 107.25 5.5 L 102.75 2.75 L 101.25 2.75 L 99.25 1.75 Z M 6.0 7.75 L 3.25 11.5 L 1.5 15.25 L 1.5 16.25 L 0.5 18.75 L 0.5 28.25 L 1.5 30.75 L 1.5 32.0 L 4.5 37.75 L 9.25 42.5 L 10.25 42.75 L 11.0 43.5 L 12.0 43.75 L 15.0 45.5 L 17.25 45.5 L 19.25 46.5 L 35.75 46.5 L 36.75 45.75 L 39.5 45.5 L 40.5 44.75 L 42.25 44.5 L 43.0 43.75 L 44.0 43.5 L 48.5 39.75 L 51.5 35.75 L 51.75 34.75 L 52.75 33.25 L 52.75 32.5 L 53.75 31.0 L 53.75 29.0 L 54.75 26.5 L 54.75 20.75 L 53.75 18.25 L 53.75 16.25 L 53.0 15.25 L 52.75 13.75 L 52.0 13.0 L 51.0 10.75 L 45.5 5.25 L 42.75 3.75 L 41.5 3.5 L 40.25 2.75 L 38.25 2.75 L 37.5 2.0 L 36.75 1.75 L 18.25 1.75 L 16.25 2.75 L 14.25 2.75 L 11.25 4.5 L 10.5 4.5 Z M 9.75 16.25 L 10.5 15.25 L 14.25 11.5 L 17.75 9.75 L 20.25 9.5 L 33.75 9.5 L 37.25 9.75 L 38.25 10.75 L 39.25 10.75 L 40.25 11.75 L 41.25 12.0 L 42.5 13.0 L 44.25 15.0 L 45.5 17.25 L 45.5 18.0 L 46.5 20.0 L 46.5 22.5 L 46.75 22.75 L 46.5 28.0 L 45.5 30.0 L 45.25 31.25 L 43.5 33.75 L 42.0 35.25 L 41.0 36.0 L 40.25 36.25 L 39.75 37.0 L 39.25 37.25 L 38.25 37.25 L 37.25 38.0 L 36.5 38.25 L 18.25 38.25 L 17.0 37.75 L 16.5 37.25 L 14.0 36.25 L 10.5 32.75 L 9.75 31.5 L 9.5 30.5 L 8.75 29.5 L 8.75 28.0 L 8.0 27.0 L 7.75 26.0 L 7.75 21.5 L 8.5 20.5 L 8.75 19.75 L 8.75 18.25 L 9.5 17.25 Z M 125.0 2.0 L 123.0 5.5 L 123.0 45.25 L 123.5 46.5 L 130.0 46.5 L 130.5 46.0 L 130.5 14.75 L 131.5 14.25 L 162.75 45.75 L 164.0 46.5 L 167.5 46.5 L 168.75 45.25 L 169.5 43.5 L 169.25 2.0 L 163.25 1.75 L 162.25 2.5 L 162.25 32.5 L 161.25 33.0 L 129.75 2.0 L 128.0 1.25 Z";

type ProductKey = "tissues" | "wipes";

const WHATSAPP_NUMBER = "917203855015";

function getWhatsAppUrl(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

const WHATSAPP_OPTIONS = [
  {
    title: "Baby Wipes",
    subtitle: "99% Pure Water • Retail & Bulk",
    message: "Hi Orneco, I would like to enquire about Orneco Baby Wipes.",
  },
  {
    title: "Facial Tissues",
    subtitle: "2-Ply Pure & Soft • Box Enquiry",
    message: "Hi Orneco, I would like to enquire about Orneco 2-Ply Facial Tissues.",
  },
  {
    title: "Wholesale & Distribution",
    subtitle: "Retailers, Salons, Hotels & Bulk",
    message: "Hi Orneco Team, I am interested in bulk / dealership / distributor orders for Orneco products.",
  },
] as const;

const FACIAL_TISSUE_MARKETPLACES = [
  {
    id: "amazon",
    label: "Amazon",
    url: "https://www.amazon.in/stores/ClickHere/page/17372434-30A3-403E-B833-B95620277C43?lp_asin=B0HP5Y5L4F&store_ref=bl_ast_dp_brandlogo_sto&bl_grd_status=override",
  },
  {
    id: "flipkart",
    label: "Flipkart",
    url: "https://www.flipkart.com/beauty-and-grooming/makeup/makeup-accessory/facial-wipe/orneco~brand/pr?sid=g9b,ffi,ssf,vpf&marketplace=FLIPKART",
  },
] as const;

function Logo({ className = "w-10 h-10", color = "currentColor" }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 157 110" className={className} fill={color} fillRule="evenodd">
      <path d={LOGO_SYMBOL_PATH} />
    </svg>
  );
}

function Wordmark({ light = false, className = "h-8" }: { light?: boolean; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-1.5 ${light ? "text-cream" : "text-brand-dark"} ${className}`}>
      <svg
        viewBox="0 0 422 48"
        className="h-7 sm:h-8 w-auto"
        fill="currentColor"
        fillRule="evenodd"
        aria-label="Orneco"
      >
        <g transform="matrix(0.4364 0 0 0.4364 0 0)">
          <path d={LOGO_SYMBOL_PATH} />
        </g>
        <g transform="translate(84.5, 0)">
          <path d={LOGO_WORDMARK_PATH} />
        </g>
      </svg>
      <span className="text-[9px] font-semibold tracking-wider opacity-70 -ml-0.5">TM</span>
    </span>
  );
}

/* ---------- Scroll reveal ---------- */
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    els.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.95) {
        el.classList.add("in");
      }
    });

    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach(
          (e) => e.isIntersecting && (e.target.classList.add("in"), io.unobserve(e.target))
        ),
      { threshold: 0.05, rootMargin: "0px 0px 80px 0px" }
    );
    els.forEach((el) => {
      if (!el.classList.contains("in")) {
        io.observe(el);
      }
    });
    return () => io.disconnect();
  }, []);
}

function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <div className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

/* ---------- Icons ---------- */
const Icon = {
  droplet: (
    <svg viewBox="0 0 48 48" className="w-12 h-12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M24 6C24 6 11 20 11 29a13 13 0 0 0 26 0C37 20 24 6 24 6z" />
      <path d="M18 29a6 6 0 0 0 6 6" />
    </svg>
  ),
  feather: (
    <svg viewBox="0 0 48 48" className="w-12 h-12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
      <path d="M38 8C22 10 12 22 12 36l-4 6" />
      <path d="M38 8c2 14-6 26-22 28M18 28h10M22 20h10" />
    </svg>
  ),
  skin: (
    <svg viewBox="0 0 48 48" className="w-12 h-12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
      <path d="M30 6c-8 0-14 6-14 14l-4 6 4 2v6c0 3 3 5 6 4l4-1v7" />
      <path d="M30 6c6 0 10 5 10 11 0 8-6 13-6 21" />
      <path d="M8 14c4 0 8 2 10 6" />
    </svg>
  ),
  check: (
    <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12l5 5L20 7" />
    </svg>
  ),
  whatsapp: (
    <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor" aria-hidden="true">
      <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.49 0 .14 5.34.14 11.91c0 2.1.55 4.15 1.59 5.96L0 24l6.29-1.65a11.88 11.88 0 0 0 5.77 1.47h.01c6.57 0 11.92-5.34 11.92-11.91 0-3.18-1.24-6.17-3.47-8.43zm-8.46 18.32h-.01a9.87 9.87 0 0 1-5.04-1.38l-.36-.21-3.73.98.99-3.64-.24-.37a9.88 9.88 0 0 1-1.52-5.27c0-5.46 4.44-9.9 9.91-9.9 2.64 0 5.13 1.03 7 2.9a9.84 9.84 0 0 1 2.91 7c0 5.46-4.44 9.89-9.91 9.89zm5.43-7.41c-.3-.15-1.76-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.72.23 1.37.2 1.88.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35z" />
    </svg>
  ),
  amazon: (
    <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" aria-hidden="true">
      <text x="12" y="13.5" textAnchor="middle" fill="#111111" fontSize="13" fontWeight="700" fontFamily="Arial, sans-serif">a</text>
      <path d="M5.5 16.8c3.8 2.4 9.2 2.4 13-.2" stroke="#FF9900" strokeWidth="2.1" strokeLinecap="round" />
      <path d="M16.8 15.2l2.1 1.2-.8 2.1" stroke="#FF9900" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  flipkart: (
    <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" aria-hidden="true">
      <rect x="4" y="6" width="16" height="15" rx="3" fill="#2874F0" />
      <path d="M9 6V5a3 3 0 0 1 6 0v1" stroke="#FFE500" strokeWidth="1.8" strokeLinecap="round" />
      <text x="12" y="16.5" textAnchor="middle" fill="#FFE500" fontSize="10.5" fontWeight="800" fontStyle="italic" fontFamily="Arial, sans-serif">f</text>
    </svg>
  ),
};

function FacialTissueBuyButtons() {
  return (
    <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
      {FACIAL_TISSUE_MARKETPLACES.map((m) => (
        <a
          key={m.id}
          href={m.url}
          target="_blank"
          rel="noopener noreferrer"
          className="group/buy inline-flex items-center gap-2 rounded-full bg-brand-dark hover:bg-brand-deep text-cream pl-2 pr-3.5 sm:pr-4 py-1.5 sm:py-2 text-xs font-medium tracking-wide transition shadow-sm"
        >
          <span className="inline-flex items-center gap-1 rounded-full bg-cream px-2 py-0.5 text-[10px] font-bold tracking-normal text-brand-deep">
            {m.id === "amazon" ? Icon.amazon : Icon.flipkart}
            <span>{m.label}</span>
          </span>
          <span>Buy Now</span>
        </a>
      ))}
    </div>
  );
}

/* ---------- Nav ---------- */
function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", f);
    return () => window.removeEventListener("scroll", f);
  }, []);
  const links = [
    ["Products", "#products"],
    ["About", "#about"],
    ["Benefits", "#benefits"],
    ["Details", "#details"],
    ["FAQ", "#faq"],
    ["Contact", "#contact"],
  ];
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${scrolled ? "bg-cream/95 backdrop-blur-md shadow-[0_1px_0_#ebdcb2] py-3" : "py-4 sm:py-6"}`}>
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-4">
        <a href="#top" aria-label="Orneco Home"><Wordmark /></a>
        <ul className="hidden md:flex items-center gap-5 lg:gap-8 text-sm">
          {links.map(([l, h]) => (
            <li key={h}>
              <a href={h} className="relative text-brand-deep/80 hover:text-brand-dark transition after:absolute after:left-0 after:-bottom-1 after:h-px after:w-0 after:bg-brand-dark after:transition-all hover:after:w-full whitespace-nowrap">
                {l}
              </a>
            </li>
          ))}
        </ul>
        <a href="#contact" className="hidden md:inline-flex shrink-0 rounded-full bg-brand-dark text-cream text-sm px-5 py-2.5 hover:bg-brand-deep transition whitespace-nowrap">
          Get in Touch
        </a>
        <button
          className="md:hidden text-brand-dark p-2 -mr-2 rounded-lg hover:bg-brand/10 transition"
          onClick={() => setOpen(!open)}
          aria-label="Toggle Menu"
          aria-expanded={open}
        >
          <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </nav>
      {open && (
        <div className="md:hidden bg-cream/95 backdrop-blur-md border-t border-sand mt-3 px-6 py-5 flex flex-col gap-1 shadow-xl">
          {links.map(([l, h]) => (
            <a
              key={h}
              href={h}
              onClick={() => setOpen(false)}
              className="text-brand-deep font-medium py-3 border-b border-sand/60 last:border-b-0 hover:text-brand-dark transition"
            >
              {l}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="mt-3 text-center rounded-full bg-brand-dark text-cream text-sm font-medium px-6 py-3.5 hover:bg-brand-deep transition"
          >
            Get in Touch
          </a>
        </div>
      )}
    </header>
  );
}

/* ---------- Hero ---------- */
function Hero({ onSelectProduct }: { onSelectProduct: (p: ProductKey) => void }) {
  return (
    <section id="top" className="relative lg:min-h-screen overflow-hidden pt-20 pb-10 sm:pt-28 sm:pb-20 lg:pt-32 flex items-center bg-gradient-to-b from-sand/45 via-cream to-cream">
      {/* giant brand O */}
      <Logo className="absolute -left-24 sm:-left-40 -top-16 sm:-top-20 w-[300px] sm:w-[640px] h-[300px] sm:h-[640px] opacity-[0.06] text-brand-dark pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-7 sm:gap-10 lg:gap-14 items-center w-full">
        <div>
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-brand/25 bg-sand/70 px-3 sm:px-4 py-1 sm:py-1.5 text-[10px] sm:text-xs tracking-[0.18em] sm:tracking-[0.25em] text-brand-dark uppercase font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-dark" /> Made in Bharat
            </span>
          </Reveal>
          <Reveal delay={120}>
            <h1 className="font-serif text-[2.2rem] sm:text-6xl lg:text-7xl xl:text-[5.25rem] leading-[0.95] mt-3.5 sm:mt-6 text-brand-dark">
              <span className="block text-base sm:text-3xl xl:text-4xl font-sans font-light text-brand-deep tracking-wider uppercase mb-1.5 sm:mb-3">Orneco</span>
              Facial Tissues<br />
              <span className="italic text-brand">&amp; Baby Wipes</span>
            </h1>
          </Reveal>
          <Reveal delay={220}>
            <div className="flex items-center gap-2.5 sm:gap-4 mt-3.5 sm:mt-6">
              <span className="h-px w-8 sm:w-16 bg-brand/50" />
              <span className="tracking-[0.2em] sm:tracking-[0.35em] text-brand-dark font-medium text-[11px] sm:text-sm">SOFT • STRONG • SAFE</span>
            </div>
          </Reveal>
          <Reveal delay={320}>
            <p className="mt-4 sm:mt-7 text-[15px] sm:text-lg text-brand-deep/75 max-w-md leading-relaxed">
              <em className="font-serif text-lg sm:text-2xl text-brand-dark not-italic italic">Pure &amp; Soft Care, Thoughtfully Made.</em>
              <br />
              From ultra-soft 2-ply facial tissues to 99% pure water baby wipes — crafted gently for every family moment.
            </p>
          </Reveal>
          <Reveal delay={420}>
            <div className="mt-6 sm:mt-10 flex flex-wrap gap-2.5 sm:gap-4">
              <a href="#products" className="group rounded-full bg-brand-dark text-cream px-5 sm:px-8 py-2.5 sm:py-4 text-xs sm:text-sm tracking-wide hover:bg-brand-deep transition shadow-lg shadow-brand/25 flex items-center gap-2">
                Explore Products
                <span className="transition group-hover:translate-x-1">→</span>
              </a>
              <a
                href="#details"
                onClick={() => onSelectProduct("wipes")}
                className="rounded-full border border-brand/35 bg-sand/60 text-brand-deep px-5 sm:px-8 py-2.5 sm:py-4 text-xs sm:text-sm font-medium tracking-wide hover:bg-sand transition"
              >
                New: Baby Wipes
              </a>
            </div>
          </Reveal>
          <Reveal delay={520}>
            <div className="mt-7 sm:mt-14 grid grid-cols-3 max-w-md divide-x divide-brand/20">
              {[["2 Ply", "Facial Tissues"], ["72 Wipes", "Baby Care"], ["99%", "Pure Water"]].map(([n, l]) => (
                <div key={l} className="px-2 sm:px-4 first:pl-0">
                  <div className="font-serif text-xl sm:text-3xl lg:text-4xl text-brand-dark">{n}</div>
                  <div className="text-[9px] sm:text-[11px] tracking-[0.1em] sm:tracking-[0.18em] uppercase text-brand-deep/65 mt-0.5 sm:mt-1">{l}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal delay={200} className="relative mt-2 sm:mt-4 lg:mt-0">
          <div className="absolute inset-6 rounded-full bg-brand/15 blur-3xl pointer-events-none" />
          <div className="relative aspect-square max-w-[290px] sm:max-w-lg lg:max-w-xl mx-auto">
            <div className="absolute inset-0 rounded-[40%_60%_55%_45%/50%_45%_55%_50%] bg-gradient-to-br from-sand to-[#ebdcb2] overflow-hidden shadow-2xl shadow-brand/20 animate-float">
              <picture>
                <source srcSet="/images/hero-box.webp" type="image/webp" />
                <img
                  src="/images/hero-box.jpg"
                  alt="Orneco 2-Ply Facial Tissues 100 Pulls Box"
                  width={1024}
                  height={765}
                  fetchPriority="high"
                  className="w-full h-full object-cover"
                />
              </picture>
            </div>
            {/* rotating badge */}
            <div className="absolute -left-2 bottom-1 sm:bottom-10 w-20 h-20 sm:w-28 sm:h-28 lg:w-32 lg:h-32 rounded-full bg-cream shadow-xl border border-sand grid place-items-center">
              <svg viewBox="0 0 100 100" className="absolute inset-0 animate-spin-slow text-brand-dark">
                <defs><path id="c" d="M50 50m-38 0a38 38 0 1 1 76 0a38 38 0 1 1-76 0" /></defs>
                <text fontSize="10" letterSpacing="3" fill="currentColor">
                  <textPath href="#c">MOST TRUSTED BRAND • PREMIUM •</textPath>
                </text>
              </svg>
              <span className="text-brand-dark">{Icon.check}</span>
            </div>
            {/* New Baby Wipes floating card */}
            <a
              href="#products"
              onClick={() => onSelectProduct("wipes")}
              className="group absolute -right-2 sm:-right-4 top-1 sm:top-8 bg-cream/95 backdrop-blur rounded-2xl sm:rounded-3xl p-1.5 sm:p-3 pr-3 sm:pr-5 shadow-xl border border-sand flex items-center gap-2 sm:gap-3.5 hover:-translate-y-1 transition max-w-[205px] sm:max-w-none"
            >
              <div className="w-11 h-8 sm:w-20 sm:h-14 rounded-lg sm:rounded-2xl overflow-hidden bg-sand shrink-0">
                <picture>
                  <source srcSet="/images/baby-wipes.webp" type="image/webp" />
                  <img
                    src="/images/baby-wipes.jpg"
                    alt="Orneco Baby Wipes 72 Wipes Pack"
                    width={1024}
                    height={764}
                    className="w-full h-full object-cover group-hover:scale-105 transition"
                  />
                </picture>
              </div>
              <div className="min-w-0">
                <div className="inline-block rounded-full bg-brand-dark text-cream text-[7px] sm:text-[9px] tracking-[0.16em] sm:tracking-[0.2em] uppercase px-1.5 sm:px-2.5 py-0.5 mb-0.5 sm:mb-1">New Launch</div>
                <div className="font-serif text-xs sm:text-lg text-brand-deep leading-tight">Baby Wipes</div>
                <div className="text-[10px] sm:text-xs text-brand font-medium truncate">72 Wipes • 99% Pure Water</div>
              </div>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- Marquee ---------- */
function Marquee() {
  const items = [
    "99% Pure Water",
    "Alcohol Free",
    "Superior Softness",
    "Dermatologically Tested",
    "Soft • Strong • Safe",
    "Made in Bharat",
  ];
  return (
    <div className="bg-brand-dark text-cream py-3 sm:py-5 overflow-hidden">
      <div className="flex w-max animate-marquee">
        {[...items, ...items, ...items, ...items].map((t, i) => (
          <span key={i} className="flex items-center gap-5 sm:gap-8 px-5 sm:px-8 font-serif text-lg sm:text-2xl italic whitespace-nowrap">
            {t} <Logo className="w-5 h-5 sm:w-6 sm:h-6 opacity-70" />
          </span>
        ))}
      </div>
    </div>
  );
}

/* ---------- Our Products Showcase ---------- */
function Products({ onSelectProduct }: { onSelectProduct: (p: ProductKey) => void }) {
  return (
    <section id="products" className="py-11 sm:py-24 lg:py-32 bg-sand/35 border-b border-sand">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-3 sm:gap-6 mb-7 sm:mb-14 lg:mb-16">
          <Reveal>
            <p className="text-[11px] sm:text-xs tracking-[0.3em] sm:tracking-[0.35em] uppercase text-brand mb-2 sm:mb-4">Our Collection</p>
            <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl text-brand-deep leading-tight">
              Crafted for <span className="italic text-brand-dark">everyday care</span>
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <p className="text-brand-deep/75 max-w-md text-sm sm:text-lg leading-relaxed">
              Two essential personal care lines designed with gentle fibers, skin-safe purity, and thoughtful packaging.
            </p>
          </Reveal>
        </div>

        <div className="grid md:grid-cols-2 gap-5 sm:gap-6 lg:gap-8">
          {/* Product 1: Facial Tissues */}
          <Reveal>
            <article className="group h-full rounded-3xl sm:rounded-[2.5rem] bg-cream border border-sand p-4 sm:p-8 flex flex-col justify-between shadow-xl shadow-brand/5 hover:border-brand/35 transition">
              <div>
                <div className="relative rounded-2xl sm:rounded-[1.8rem] overflow-hidden aspect-[16/10] sm:aspect-[4/3] bg-sand/60">
                  <picture>
                    <source srcSet="/images/hero-box.webp" type="image/webp" />
                    <img
                      src="/images/hero-box.jpg"
                      alt="Orneco 2-Ply Facial Tissues 100 Pulls Box"
                      width={1024}
                      height={765}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
                    />
                  </picture>
                  <span className="absolute top-3 left-3 sm:top-4 sm:left-4 rounded-full bg-cream/95 backdrop-blur px-3 sm:px-4 py-1 sm:py-1.5 text-[10px] sm:text-xs font-medium tracking-[0.15em] sm:tracking-[0.18em] uppercase text-brand-deep shadow">
                    01 · Facial Care
                  </span>
                </div>

                <div className="mt-4 sm:mt-7 flex flex-wrap items-center justify-between gap-2 sm:gap-3">
                  <h3 className="font-serif text-2xl sm:text-3xl lg:text-4xl text-brand-deep">Orneco Facial Tissues</h3>
                  <span className="rounded-full bg-sand px-3 sm:px-4 py-1 sm:py-1.5 text-[11px] sm:text-xs font-semibold text-brand-deep">100 Pulls • 2 Ply</span>
                </div>

                <p className="mt-2.5 sm:mt-4 text-sm sm:text-base text-brand-deep/75 leading-relaxed">
                  Ultra-soft, strong, and highly absorbent 2-ply tissues crafted from 100% virgin wood pulp. Free from optical brighteners and safe for sensitive faces.
                </p>

                <div className="mt-4 sm:mt-6 flex flex-wrap gap-1.5 sm:gap-2 text-[11px] sm:text-xs font-medium text-brand-dark">
                  <span className="rounded-full bg-brand/10 px-3 sm:px-3.5 py-1 sm:py-1.5">200 Sheets (18 × 19 cm)</span>
                  <span className="rounded-full bg-brand/10 px-3 sm:px-3.5 py-1 sm:py-1.5">100% Virgin Pulp</span>
                  <span className="rounded-full bg-brand/10 px-3 sm:px-3.5 py-1 sm:py-1.5">Chlorine &amp; OBA Free</span>
                </div>
              </div>

              <div className="mt-5 pt-4 sm:mt-7 sm:pt-5 border-t border-sand space-y-3">
                <div>
                  <p className="text-[10px] sm:text-[11px] tracking-[0.2em] uppercase text-brand-deep/55 font-medium mb-2">
                    Buy Now Online
                  </p>
                  <FacialTissueBuyButtons />
                </div>

                <div className="pt-3 border-t border-sand/70 flex flex-wrap items-center justify-between gap-2.5 sm:gap-3">
                  <a
                    href={getWhatsAppUrl(WHATSAPP_OPTIONS[1].message)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 sm:gap-2 rounded-full bg-brand/15 hover:bg-brand hover:text-cream text-brand-dark px-4 sm:px-5 py-2 sm:py-2.5 text-xs font-medium tracking-wide transition"
                  >
                    {Icon.whatsapp}
                    <span>Chat on WhatsApp</span>
                  </a>
                  <a
                    href="#details"
                    onClick={() => onSelectProduct("tissues")}
                    className="inline-flex items-center gap-2 rounded-full border border-brand/35 bg-sand/60 hover:bg-sand text-brand-deep px-4 sm:px-5 py-2 sm:py-2.5 text-xs font-medium tracking-wide transition"
                  >
                    View Specs <span>→</span>
                  </a>
                </div>
              </div>
            </article>
          </Reveal>

          {/* Product 2: Baby Wipes */}
          <Reveal delay={140}>
            <article className="group h-full rounded-3xl sm:rounded-[2.5rem] bg-gradient-to-b from-sand/85 to-cream border-2 border-brand/25 p-4 sm:p-8 flex flex-col justify-between shadow-xl shadow-brand/10 hover:border-brand/50 transition">
              <div>
                <div className="relative rounded-2xl sm:rounded-[1.8rem] overflow-hidden aspect-[16/10] sm:aspect-[4/3] bg-brand/10">
                  <picture>
                    <source srcSet="/images/baby-wipes.webp" type="image/webp" />
                    <img
                      src="/images/baby-wipes.jpg"
                      alt="Orneco Baby Wipes 72 Wipes Pack with 99% Pure Water and Flip-Top Lid"
                      width={1024}
                      height={764}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
                    />
                  </picture>
                  <div className="absolute top-3 left-3 sm:top-4 sm:left-4 flex flex-wrap gap-1.5 sm:gap-2">
                    <span className="rounded-full bg-brand-dark text-cream px-3 sm:px-4 py-1 sm:py-1.5 text-[10px] sm:text-xs font-medium tracking-[0.15em] sm:tracking-[0.18em] uppercase shadow">
                      02 · New Launch
                    </span>
                    <span className="rounded-full bg-sand text-brand-deep px-3 sm:px-3.5 py-1 sm:py-1.5 text-[10px] sm:text-xs font-semibold shadow">
                      Clinically Tested
                    </span>
                  </div>
                </div>

                <div className="mt-4 sm:mt-7 flex flex-wrap items-center justify-between gap-2 sm:gap-3">
                  <h3 className="font-serif text-2xl sm:text-3xl lg:text-4xl text-brand-deep">Orneco Baby Wipes</h3>
                  <span className="rounded-full bg-brand-dark text-cream px-3 sm:px-4 py-1 sm:py-1.5 text-[11px] sm:text-xs font-semibold">72 Wipes</span>
                </div>

                <p className="mt-2.5 sm:mt-4 text-sm sm:text-base text-brand-deep/75 leading-relaxed">
                  Crafted with 99% pure water and ultra-soft fabric for delicate baby skin. Packed in a moisture-lock flip-top dispenser that keeps every wipe fresh, strong, and soothing.
                </p>

                <div className="mt-4 sm:mt-6 flex flex-wrap gap-1.5 sm:gap-2 text-[11px] sm:text-xs font-medium text-brand-dark">
                  <span className="rounded-full bg-white/80 border border-brand/20 px-3 sm:px-3.5 py-1 sm:py-1.5">✓ 99% Pure Water</span>
                  <span className="rounded-full bg-white/80 border border-brand/20 px-3 sm:px-3.5 py-1 sm:py-1.5">✓ Alcohol Free</span>
                  <span className="rounded-full bg-white/80 border border-brand/20 px-3 sm:px-3.5 py-1 sm:py-1.5">✓ Ultra Soft</span>
                  <span className="rounded-full bg-white/80 border border-brand/20 px-3 sm:px-3.5 py-1 sm:py-1.5">✓ Dermatologically Tested</span>
                </div>
              </div>

              <div className="mt-5 pt-4 sm:mt-8 sm:pt-6 border-t border-brand/15 flex flex-wrap items-center justify-between gap-2.5 sm:gap-3">
                <a
                  href={getWhatsAppUrl(WHATSAPP_OPTIONS[0].message)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 sm:gap-2 rounded-full bg-brand-dark hover:bg-brand-deep text-cream px-4 sm:px-5 py-2.5 sm:py-3 text-xs font-medium tracking-wide transition shadow-sm"
                >
                  {Icon.whatsapp}
                  <span>Chat on WhatsApp</span>
                </a>
                <a
                  href="#details"
                  onClick={() => onSelectProduct("wipes")}
                  className="inline-flex items-center gap-2 rounded-full border border-brand/35 bg-sand/60 hover:bg-sand text-brand-deep px-4 sm:px-5 py-2.5 sm:py-3 text-xs font-medium tracking-wide transition"
                >
                  View Specs <span>→</span>
                </a>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------- About ---------- */
function About() {
  return (
    <section id="about" className="relative py-11 sm:py-24 lg:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-7 sm:gap-10 lg:gap-14 items-center">
        <Reveal className="lg:col-span-5 relative mb-2 sm:mb-8 lg:mb-0">
          <div className="relative rounded-3xl sm:rounded-[2rem] overflow-hidden aspect-[4/3] sm:aspect-[4/5] shadow-2xl shadow-brand/15 border border-sand">
            <picture>
              <source srcSet="/images/texture.webp" type="image/webp" />
              <img
                src="/images/texture.jpg"
                alt="Soft and absorbent 2-ply tissue paper texture"
                width={1920}
                height={1280}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover hover:scale-105 transition duration-[1.5s]"
              />
            </picture>
          </div>
          <div className="absolute bottom-3 right-3 sm:-bottom-8 sm:-right-4 lg:-right-10 bg-brand-dark text-cream rounded-2xl sm:rounded-3xl p-3.5 sm:p-7 max-w-[175px] sm:max-w-[230px] shadow-xl">
            <Logo className="w-6 h-6 sm:w-10 sm:h-10 mb-1.5 sm:mb-3 opacity-85" />
            <p className="font-serif text-sm sm:text-xl leading-snug italic">"Soft, strong, and safe for every moment"</p>
          </div>
        </Reveal>

        <div className="lg:col-span-7 lg:pl-10">
          <Reveal>
            <p className="text-[11px] sm:text-xs tracking-[0.3em] sm:tracking-[0.35em] uppercase text-brand mb-2 sm:mb-4">Our Philosophy</p>
            <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl text-brand-deep leading-tight">
              Why <span className="text-brand-dark italic">Orneco</span>
              <span className="text-brand-dark">?</span>
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <p className="mt-4 sm:mt-8 text-[15px] sm:text-lg leading-relaxed text-brand-deep/75">
              At Orneco, we believe everyday essentials should feel anything but ordinary. Whether it is our 2-ply facial tissues or our 99% pure water baby wipes, we combine <strong className="text-brand-dark font-medium">softness, strength, hygiene,</strong> and <strong className="text-brand-dark font-medium">refined design</strong> for complete family trust.
            </p>
          </Reveal>
          <Reveal delay={200}>
            <p className="mt-3 sm:mt-5 text-[15px] sm:text-lg leading-relaxed text-brand-deep/75">
              From ultra-gentle virgin fibers to clinically and dermatologically tested formulas, every detail is thoughtfully considered.
            </p>
          </Reveal>
          <Reveal delay={280}>
            <div className="mt-6 sm:mt-12 grid grid-cols-3 gap-2.5 sm:gap-4">
              {[["Soft", "Gentle on skin"], ["Strong", "Won't tear apart"], ["Safe", "Alcohol & OBA free"]].map(([t, s], i) => (
                <div key={t} className="rounded-xl sm:rounded-2xl border border-sand bg-sand/40 p-3 sm:p-5 hover:border-brand/40 hover:-translate-y-1 transition">
                  <div className="font-serif text-xl sm:text-3xl text-brand/40">0{i + 1}</div>
                  <div className="font-medium text-sm sm:text-base mt-1 sm:mt-2">{t}</div>
                  <div className="text-[11px] sm:text-sm text-brand-deep/65 leading-snug mt-0.5">{s}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------- Benefits ---------- */
function Benefits() {
  const items = [
    {
      icon: Icon.droplet,
      title: "99% Pure & Gentle",
      text: "Baby wipes formulated with 99% pure water and zero alcohol, while our facial tissues use 100% pure virgin wood pulp.",
    },
    {
      icon: Icon.feather,
      title: "Ultra Soft Touch",
      text: "Cloud-like, feather-light texture engineered for gentle cleansing without redness or friction, even with frequent daily use.",
    },
    {
      icon: Icon.skin,
      title: "Clinically & Skin Tested",
      text: "Dermatologically tested safety crafted for newborn delicate skin, sensitive faces, makeup removal, and everyday hygiene.",
    },
  ];
  return (
    <section id="benefits" className="relative bg-brand-deep text-cream py-11 sm:py-24 lg:py-32 overflow-hidden">
      <Logo className="absolute -right-24 sm:-right-32 -bottom-24 sm:-bottom-32 w-[280px] sm:w-[560px] h-[280px] sm:h-[560px] text-lavender opacity-[0.06] pointer-events-none" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
        <Reveal className="text-center max-w-2xl mx-auto">
          <p className="text-[11px] sm:text-xs tracking-[0.3em] sm:tracking-[0.35em] uppercase text-lavender/75 mb-2 sm:mb-4">Benefits</p>
          <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl leading-tight">
            Care you can <span className="italic text-lavender">feel</span>
          </h2>
        </Reveal>
        <div className="mt-8 sm:mt-16 lg:mt-20 grid sm:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-5 lg:gap-6">
          {items.map((b, i) => (
            <Reveal key={b.title} delay={i * 130}>
              <div className="group relative h-full rounded-3xl sm:rounded-[2rem] border border-lavender/20 bg-cream/[0.04] p-5 sm:p-8 lg:p-10 hover:bg-cream hover:text-brand-deep transition-all duration-500">
                <div className="absolute inset-2.5 sm:inset-3 rounded-[1.25rem] sm:rounded-[1.6rem] border border-dashed border-lavender/20 group-hover:border-brand/25 pointer-events-none transition" />
                <div className="w-12 h-12 sm:w-20 sm:h-20 rounded-full bg-lavender/15 text-lavender group-hover:bg-brand-dark group-hover:text-cream grid place-items-center transition [&>svg]:w-7 [&>svg]:h-7 sm:[&>svg]:w-12 sm:[&>svg]:h-12">
                  {b.icon}
                </div>
                <h3 className="font-serif text-xl sm:text-3xl mt-4 sm:mt-8">{b.title}</h3>
                <p className="mt-2 sm:mt-4 text-sm sm:text-base text-cream/75 group-hover:text-brand-deep/75 leading-relaxed transition">{b.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- What makes better ---------- */
function Better() {
  const points = [
    ["99% Pure Water Care", "Ultra-pure hydration in every baby wipe without harsh chemicals."],
    ["Alcohol & OBA Free", "Zero alcohol in wipes and zero optical brighteners in tissues."],
    ["Dermatologically Tested", "Clinically evaluated for delicate newborn and sensitive adult skin."],
    ["Moisture-Lock Packaging", "Flip-top baby wipe lid and sleek tissue dispenser keep sheets fresh."],
    ["Soft • Strong • Safe", "Interlocking fibers that never shred or leave lint behind."],
    ["Made for Everyday Life", "Nursery, diaper bag, home, office, car or travel — always ready."],
  ];
  return (
    <section id="why" className="py-11 sm:py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-12 gap-4 sm:gap-10 lg:gap-12 items-end mb-7 sm:mb-16">
          <Reveal className="lg:col-span-7">
            <p className="text-[11px] sm:text-xs tracking-[0.3em] sm:tracking-[0.35em] uppercase text-brand mb-2 sm:mb-4">The Difference</p>
            <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl text-brand-deep leading-tight">
              What makes <span className="italic text-brand-dark">Orneco</span> better?
            </h2>
          </Reveal>
          <Reveal delay={120} className="lg:col-span-5">
            <p className="text-brand-deep/70 text-sm sm:text-lg leading-relaxed">
              Six promises we keep in every box and pack — because the little moments in family life deserve gentle care.
            </p>
          </Reveal>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-brand/15 rounded-3xl sm:rounded-[2rem] overflow-hidden border border-brand/15">
          {points.map(([t, d], i) => (
            <Reveal key={t} delay={(i % 3) * 100} className="bg-cream">
              <div className="group p-5 sm:p-8 lg:p-10 h-full hover:bg-sand/40 transition">
                <div className="flex items-center justify-between">
                  <span className="w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-brand/10 text-brand-dark grid place-items-center group-hover:bg-brand-dark group-hover:text-cream transition">
                    {Icon.check}
                  </span>
                  <span className="font-serif text-3xl sm:text-5xl text-brand/15 group-hover:text-brand/30 transition">0{i + 1}</span>
                </div>
                <h3 className="font-medium text-base sm:text-xl mt-3.5 sm:mt-6">{t}</h3>
                <p className="text-brand-deep/65 mt-1.5 sm:mt-2 leading-relaxed text-xs sm:text-base">{d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Lifestyle banner ---------- */
function Lifestyle() {
  return (
    <section className="relative h-[44vh] min-h-[300px] sm:h-[70vh] sm:min-h-[520px] lg:h-[80vh] overflow-hidden">
      <picture>
        <source srcSet="/images/lifestyle.webp" type="image/webp" />
        <img
          src="/images/lifestyle.jpg"
          alt="Orneco facial tissue box in a modern home living room"
          width={1920}
          height={1280}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover"
        />
      </picture>
      <div className="absolute inset-0 bg-gradient-to-r from-brand-deep/90 via-brand-deep/60 to-brand-deep/20 sm:to-transparent" />
      <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 flex items-center">
        <Reveal className="max-w-xl text-cream">
          <Logo className="w-9 h-9 sm:w-14 sm:h-14 mb-3 sm:mb-6 text-lavender opacity-95" />
          <h2 className="font-serif text-3xl sm:text-5xl lg:text-7xl leading-[1.05] italic">
            For every face, every baby, every day.
          </h2>
          <p className="mt-3 sm:mt-6 text-cream/85 text-sm sm:text-lg">Thoughtful care and gentle hygiene for your nursery, home, office, and travel.</p>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- Details / Specs ---------- */
function Details({ activeTab, onSelectTab }: { activeTab: ProductKey; onSelectTab: (p: ProductKey) => void }) {
  const tissueSpecs = [
    ["Product", "Orneco 2-Ply Facial Tissues"],
    ["Net Quantity", "100 N"],
    ["No. of Sheets", "200 Sheets"],
    ["Sheet Size", "18 × 19 cm"],
    ["Ply & Pulls", "2 Ply • 100 Pulls"],
    ["Material", "100% Virgin Wood Pulp (OBA Free)"],
  ];

  const wipeSpecs = [
    ["Product", "Orneco Baby Wipes"],
    ["Pack Quantity", "72 Wipes"],
    ["Water Purity", "99% Pure Water"],
    ["Formulation", "Alcohol Free & Gentle"],
    ["Skin Safety", "Clinically & Dermatologically Tested"],
    ["Packaging", "Flip-Top Moisture-Lock Lid"],
  ];

  const isWipes = activeTab === "wipes";
  const specs = isWipes ? wipeSpecs : tissueSpecs;

  return (
    <section id="details" className="py-11 sm:py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 mb-7 sm:mb-14">
          <button
            onClick={() => onSelectTab("wipes")}
            className={`rounded-full px-4 sm:px-6 py-2 sm:py-3 text-xs sm:text-sm font-medium transition ${
              isWipes
                ? "bg-brand-dark text-cream shadow-lg shadow-brand/25"
                : "bg-sand/60 text-brand-deep hover:bg-sand"
            }`}
          >
            Baby Wipes
          </button>
          <button
            onClick={() => onSelectTab("tissues")}
            className={`rounded-full px-4 sm:px-6 py-2 sm:py-3 text-xs sm:text-sm font-medium transition ${
              !isWipes
                ? "bg-brand-dark text-cream shadow-lg shadow-brand/25"
                : "bg-sand/60 text-brand-deep hover:bg-sand"
            }`}
          >
            Facial Tissues
          </button>
        </div>

        <div className="grid lg:grid-cols-2 gap-7 sm:gap-10 lg:gap-16 items-center">
          <Reveal>
            <div className="relative rounded-3xl sm:rounded-[2.5rem] bg-brand-dark p-6 sm:p-10 lg:p-14 text-cream overflow-hidden shadow-2xl shadow-brand/20">
              <Logo className="absolute -right-10 sm:-right-16 -top-10 sm:-top-16 w-40 sm:w-80 h-40 sm:h-80 opacity-10 text-sand pointer-events-none" />
              <div className="relative">
                <span className="inline-block border border-dashed border-sand/50 text-sand rounded-full px-3.5 sm:px-4 py-1 text-[10px] sm:text-xs tracking-[0.25em] sm:tracking-[0.3em] uppercase">
                  {isWipes ? "Baby Wipes" : "Facial Tissues"}
                </span>
                <div className="font-serif text-4xl sm:text-6xl lg:text-7xl mt-5 sm:mt-8 leading-none">
                  {isWipes ? "72 Wipes" : "2 Ply"}
                </div>
                <div className="font-serif text-3xl sm:text-5xl lg:text-6xl leading-none italic text-sand mt-1.5 sm:mt-2">
                  {isWipes ? "99% Pure Water" : "100 Pulls"}
                </div>
                <div className="mt-6 sm:mt-10 h-px bg-cream/20" />
                <div className="mt-5 sm:mt-8 flex flex-wrap sm:flex-nowrap items-center gap-3.5 sm:gap-6">
                  <div className="flex -space-x-2.5 sm:-space-x-3 shrink-0">
                    {(isWipes ? ["Soft", "Strong", "Safe"] : ["Pure", "Soft", "Safe"]).map((t) => (
                      <span key={t} className="w-11 h-11 sm:w-16 sm:h-16 rounded-full bg-sand text-brand-deep grid place-items-center text-[10px] sm:text-xs font-semibold border-[3px] sm:border-4 border-brand-dark">
                        {t}
                      </span>
                    ))}
                  </div>
                  <p className="text-cream/80 text-xs sm:text-sm">
                    {isWipes
                      ? "Alcohol free & dermatologically tested,\nproudly Made in Bharat."
                      : "Selected premium tissue,\nproudly Made in Bharat."}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          <div>
            <Reveal>
              <p className="text-[11px] sm:text-xs tracking-[0.3em] sm:tracking-[0.35em] uppercase text-brand mb-2 sm:mb-4">Product Details</p>
              <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl text-brand-deep leading-tight">
                Inside every <span className="italic text-brand-dark">{isWipes ? "pack" : "box"}</span>
              </h2>
            </Reveal>
            <Reveal delay={120}>
              <dl className="mt-5 sm:mt-10 divide-y divide-brand/15 border-y border-brand/15">
                {specs.map(([k, v]) => (
                  <div key={k} className="flex justify-between items-center gap-4 py-3 sm:py-5 group">
                    <dt className="text-xs sm:text-base text-brand-deep/65 group-hover:text-brand-dark transition shrink-0">{k}</dt>
                    <dd className="text-xs sm:text-base font-medium text-brand-deep text-right">{v}</dd>
                  </div>
                ))}
              </dl>
              {!isWipes && (
                <div className="mt-6 sm:mt-8">
                  <p className="text-[10px] sm:text-[11px] tracking-[0.2em] uppercase text-brand-deep/55 font-medium mb-2.5">
                    Buy Facial Tissues Online
                  </p>
                  <FacialTissueBuyButtons />
                </div>
              )}
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- FAQ ---------- */
function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const faqs = [
    {
      q: "Are Orneco Baby Wipes safe for newborn and sensitive baby skin?",
      a: "Yes. Orneco Baby Wipes are crafted with 99% pure water and an alcohol-free formula. They are both clinically tested and dermatologically tested to be ultra-soft, gentle, and safe for delicate newborn and toddler skin.",
    },
    {
      q: "How many wipes are in each pack, and how does it stay moist?",
      a: "Each pack contains 72 ultra-soft, strong wipes sealed beneath a durable flip-top plastic lid over a resealable inner opening, locking in moisture from the first wipe to the last.",
    },
    {
      q: "Are Orneco facial tissues suitable for sensitive or allergy-prone skin?",
      a: "Yes, absolutely. Orneco facial tissues are crafted from 100% selected virgin wood pulp and are completely free from Optical Brightening Agents (OBA), harsh dyes, and chlorine bleach. Their feather-light texture is gentle for everyday use on delicate skin.",
    },
    {
      q: "Can Orneco facial tissues be used for makeup removal and wet face cleansing?",
      a: "Yes. Our tissues feature an engineered 2-ply bonded construction that provides superior wet strength. Each box includes 100 pulls (200 sheets) measuring 18 × 19 cm that hold together cleanly without leaving lint.",
    },
    {
      q: "Where are Orneco products manufactured, and can I place bulk or distribution orders?",
      a: "Orneco is proudly Made in Bharat by Orneco Health Care Pvt. Ltd. in Ahmedabad, Gujarat. For distributor inquiries, baby care retail stockists, corporate gifting, or bulk orders, please email care@ornecoindia.com or call +91 72038 55015.",
    },
  ];

  return (
    <section id="faq" className="py-11 sm:py-24 lg:py-32 bg-sand/30 border-t border-sand">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <Reveal className="text-center max-w-2xl mx-auto mb-7 sm:mb-16">
          <p className="text-[11px] sm:text-xs tracking-[0.3em] sm:tracking-[0.35em] uppercase text-brand mb-2 sm:mb-4">Got Questions?</p>
          <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl text-brand-deep leading-tight">
            Frequently Asked <span className="italic text-brand-dark">Questions</span>
          </h2>
          <p className="mt-3 sm:mt-5 text-brand-deep/70 text-sm sm:text-lg">
            Everything you need to know about Orneco Baby Wipes, Facial Tissues, and everyday skin safety.
          </p>
        </Reveal>

        <div className="space-y-2.5 sm:space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <Reveal key={faq.q} delay={idx * 80}>
                <div className={`rounded-2xl sm:rounded-3xl border transition-all duration-300 overflow-hidden ${isOpen ? "bg-white border-brand/40 shadow-lg shadow-brand/5" : "bg-cream/85 border-sand hover:border-brand/25"}`}>
                  <button
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="w-full py-3.5 px-4 sm:py-6 sm:px-8 flex items-center justify-between text-left gap-3 sm:gap-4"
                    aria-expanded={isOpen}
                  >
                    <span className="font-serif text-base sm:text-xl lg:text-2xl text-brand-deep">
                      {faq.q}
                    </span>
                    <span className={`w-8 h-8 sm:w-9 sm:h-9 shrink-0 rounded-full grid place-items-center transition-all duration-300 ${isOpen ? "bg-brand-dark text-cream rotate-180" : "bg-brand/10 text-brand-dark"}`}>
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path d="M19 9l-7 7-7-7" />
                      </svg>
                    </span>
                  </button>
                  {isOpen && (
                    <div className="px-4 pb-4 sm:px-8 sm:pb-7 pt-1 text-brand-deep/75 leading-relaxed text-xs sm:text-base border-t border-brand/10">
                      {faq.a}
                    </div>
                  )}
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------- Policy Content ---------- */
const POLICIES: Record<string, { title: string; content: string[] }> = {
  privacy: {
    title: "Privacy Policy",
    content: [
      "Orneco Health Care Pvt. Ltd. ('Orneco', 'we', 'our') respects your privacy and is committed to protecting your personal information. This Privacy Policy outlines our practices regarding data collection and usage.",
      "1. Information We Collect: When you contact us via telephone or email, we may collect your name, email address, phone number, and enquiry details.",
      "2. Use of Information: We use customer information exclusively to respond to inquiries, process orders, provide customer support, and improve our personal and baby hygiene products.",
      "3. Data Security: We maintain strict operational and administrative safeguards. We never sell, rent, or trade your personal information to third parties.",
      "4. Contact: For privacy-related queries, reach our Data Officer at care@ornecoindia.com.",
    ],
  },
  terms: {
    title: "Terms of Service",
    content: [
      "Welcome to Orneco. By accessing our website or purchasing our products, you agree to these Terms of Service.",
      "1. Product Information: We strive to ensure all descriptions, sheet counts (200 sheets / 100 pulls for facial tissues; 72 wipes per pack for baby wipes), dimensions (18 × 19 cm), and specifications are accurate.",
      "2. Intellectual Property: All trademarks, logos (Orneco™), brand designs, and copy on this site are the exclusive property of Orneco Health Care Pvt. Ltd.",
      "3. Governing Law: These terms are governed by and construed under the laws of India, with jurisdiction in Ahmedabad, Gujarat.",
    ],
  },
  shipping: {
    title: "Shipping & Delivery Policy",
    content: [
      "Orneco ships personal and baby care products across India through reliable courier and logistics partners.",
      "1. Dispatch Time: Standard orders are dispatched within 24 to 48 hours of order confirmation.",
      "2. Delivery Timeline: Estimated delivery is typically 3 to 7 business days depending on delivery location.",
      "3. Tracking: Tracking details are shared via email and SMS once the shipment is dispatched.",
    ],
  },
  refund: {
    title: "Return & Refund Policy",
    content: [
      "Customer satisfaction and hygiene safety are our top priorities at Orneco.",
      "1. Eligibility: Due to the personal hygiene nature of facial tissues and baby wipes, returns are accepted within 7 days of delivery only if the product is damaged in transit or incorrect.",
      "2. Refund Process: Approved refunds are processed to the original payment method within 5–7 business days of inspection.",
      "3. Support: To request a return or report damaged items, contact care@ornecoindia.com or call +91 72038 55015.",
    ],
  },
};

/* ---------- Contact ---------- */
function Contact() {
  return (
    <section id="contact" className="py-11 sm:py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <Reveal>
          <div className="relative rounded-3xl sm:rounded-[2.5rem] bg-sand/70 overflow-hidden px-4 py-8 sm:px-8 sm:py-16 lg:p-20 text-center border border-sand">
            <Logo className="w-10 h-10 sm:w-16 sm:h-16 mx-auto text-brand-dark" />
            <p className="text-[11px] sm:text-xs tracking-[0.3em] sm:tracking-[0.35em] uppercase text-brand mt-3.5 sm:mt-6">Mfg &amp; Mktd by</p>
            <h2 className="font-serif text-2xl sm:text-4xl lg:text-6xl text-brand-deep mt-2 sm:mt-3">Orneco Health Care Pvt. Ltd.</h2>
            <p className="mt-2.5 sm:mt-5 text-xs sm:text-base text-brand-deep/70 max-w-xl mx-auto">
              Have a question, feedback, or a distribution enquiry? Our customer care team is happy to help.
            </p>

            <div className="mt-6 sm:mt-12 max-w-6xl mx-auto space-y-3 sm:space-y-5">
              <a
                href={getWhatsAppUrl("Hi Orneco Team, I have an enquiry from ornecoindia.com.")}
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-cream rounded-2xl sm:rounded-3xl p-4 sm:p-6 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4 text-left border border-brand/20 hover:border-brand/50 hover:shadow-xl hover:shadow-brand/10 hover:-translate-y-0.5 transition"
              >
                <div className="flex items-center gap-3 sm:gap-4">
                  <span className="w-10 h-10 sm:w-12 sm:h-12 shrink-0 rounded-full bg-brand-dark text-cream grid place-items-center shadow-sm">
                    {Icon.whatsapp}
                  </span>
                  <div className="min-w-0">
                    <span className="block text-[10px] sm:text-[11px] tracking-[0.18em] sm:tracking-[0.2em] uppercase text-brand font-semibold">Instant WhatsApp Support</span>
                    <span className="block font-medium text-sm sm:text-lg text-brand-deep">Message Orneco Directly (+91 72038 55015)</span>
                  </div>
                </div>
                <span className="w-full sm:w-auto text-center rounded-full bg-brand-dark group-hover:bg-brand-deep text-cream text-xs font-medium tracking-wide px-5 sm:px-6 py-2.5 sm:py-3 transition shrink-0">
                  Start WhatsApp Chat →
                </span>
              </a>

              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
              <a href="tel:+917203855015" className="group bg-cream rounded-2xl sm:rounded-3xl p-3.5 sm:p-6 flex items-center gap-3 sm:gap-4 text-left hover:shadow-xl hover:shadow-brand/10 hover:-translate-y-1 transition">
                <span className="w-10 h-10 sm:w-12 sm:h-12 shrink-0 rounded-full bg-brand-dark text-cream grid place-items-center">
                  <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2" /></svg>
                </span>
                <span className="min-w-0">
                  <span className="block text-[10px] sm:text-[11px] tracking-[0.18em] sm:tracking-[0.2em] uppercase text-brand-deep/50">Customer Care</span>
                  <span className="block font-medium text-xs sm:text-base group-hover:text-brand-dark transition">+91 72038 55015</span>
                </span>
              </a>

              <a href="mailto:care@ornecoindia.com" className="group bg-cream rounded-2xl sm:rounded-3xl p-3.5 sm:p-6 flex items-center gap-3 sm:gap-4 text-left hover:shadow-xl hover:shadow-brand/10 hover:-translate-y-1 transition">
                <span className="w-10 h-10 sm:w-12 sm:h-12 shrink-0 rounded-full bg-brand-dark text-cream grid place-items-center">
                  <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></svg>
                </span>
                <span className="min-w-0">
                  <span className="block text-[10px] sm:text-[11px] tracking-[0.18em] sm:tracking-[0.2em] uppercase text-brand-deep/50">Corporate Email</span>
                  <span className="block font-medium text-xs sm:text-base group-hover:text-brand-dark transition truncate">care@ornecoindia.com</span>
                </span>
              </a>

              <a href="mailto:ornecoindia@gmail.com" className="group bg-cream rounded-2xl sm:rounded-3xl p-3.5 sm:p-6 flex items-center gap-3 sm:gap-4 text-left hover:shadow-xl hover:shadow-brand/10 hover:-translate-y-1 transition">
                <span className="w-10 h-10 sm:w-12 sm:h-12 shrink-0 rounded-full bg-brand-dark text-cream grid place-items-center">
                  <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24"><path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                </span>
                <span className="min-w-0">
                  <span className="block text-[10px] sm:text-[11px] tracking-[0.18em] sm:tracking-[0.2em] uppercase text-brand-deep/50">Direct Mail</span>
                  <span className="block font-medium text-xs sm:text-base group-hover:text-brand-dark transition truncate">ornecoindia@gmail.com</span>
                </span>
              </a>

              <div className="bg-cream rounded-2xl sm:rounded-3xl p-3.5 sm:p-6 flex items-center gap-3 sm:gap-4 text-left">
                <span className="w-10 h-10 sm:w-12 sm:h-12 shrink-0 rounded-full bg-brand-dark text-cream grid place-items-center">
                  <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" /><circle cx="12" cy="9" r="2.5" /></svg>
                </span>
                <span className="min-w-0">
                  <span className="block text-[10px] sm:text-[11px] tracking-[0.18em] sm:tracking-[0.2em] uppercase text-brand-deep/50">Location</span>
                  <span className="block font-medium text-[11px] sm:text-xs text-brand-deep leading-snug">Heritage Hub, Ahmedabad, Gujarat 380015, Bharat</span>
                </span>
              </div>
            </div>
            </div>

            {/* Trust and Safety badges */}
            <div className="mt-6 sm:mt-12 flex flex-wrap justify-center gap-2 sm:gap-3 text-[11px] sm:text-xs text-brand-deep/85 font-medium">
              <span className="rounded-full bg-cream/85 border border-brand/20 px-3 sm:px-4 py-1.5 sm:py-2">✓ 99% Pure Water Baby Wipes</span>
              <span className="rounded-full bg-cream/85 border border-brand/20 px-3 sm:px-4 py-1.5 sm:py-2">✓ Alcohol &amp; OBA Free</span>
              <span className="rounded-full bg-cream/85 border border-brand/20 px-3 sm:px-4 py-1.5 sm:py-2">✓ Clinically &amp; Dermatologically Tested</span>
              <span className="rounded-full bg-cream/85 border border-brand/20 px-3 sm:px-4 py-1.5 sm:py-2">✓ 100% Virgin Wood Pulp</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Footer({ onOpenPolicy }: { onOpenPolicy: (key: string) => void }) {
  return (
    <footer className="bg-brand-deep text-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-9 sm:py-14 flex flex-col md:flex-row gap-6 sm:gap-8 items-center justify-between">
        <div className="text-center md:text-left">
          <Wordmark light />
          <p className="text-lavender/80 text-sm mt-3">Pure &amp; Soft Personal Care — Thoughtfully Made.</p>
          <p className="text-cream/45 text-xs mt-1">Orneco Health Care Pvt. Ltd. • Ahmedabad, Gujarat, Bharat</p>
        </div>
        <div className="flex flex-wrap justify-center gap-2.5 sm:gap-3 text-xs">
          {["Soft • Strong • Safe", "Made in Bharat", "Clinically Tested"].map((b) => (
            <span key={b} className="border border-lavender/30 rounded-full px-3.5 sm:px-4 py-2 tracking-wider text-lavender">{b}</span>
          ))}
        </div>
      </div>

      {/* Legal and policy navigation */}
      <div className="border-t border-cream/10 py-6 px-4 sm:px-6 max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-cream/60 text-center sm:text-left">
        <div>
          © {new Date().getFullYear()} Orneco Health Care Pvt. Ltd. All rights reserved.
        </div>
        <div className="flex flex-wrap justify-center gap-4 sm:gap-5 text-cream/70">
          <button onClick={() => onOpenPolicy("privacy")} className="hover:text-cream transition underline-offset-4 hover:underline">Privacy Policy</button>
          <button onClick={() => onOpenPolicy("terms")} className="hover:text-cream transition underline-offset-4 hover:underline">Terms of Service</button>
          <button onClick={() => onOpenPolicy("shipping")} className="hover:text-cream transition underline-offset-4 hover:underline">Shipping Policy</button>
          <button onClick={() => onOpenPolicy("refund")} className="hover:text-cream transition underline-offset-4 hover:underline">Return &amp; Refund</button>
        </div>
      </div>
    </footer>
  );
}

/* ---------- Floating WhatsApp Widget ---------- */
function WhatsAppWidget() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      {open && (
        <div
          className="fixed inset-0 z-30 bg-black/15"
          onClick={() => setOpen(false)}
          aria-hidden="true"
        />
      )}
      <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end gap-3">
        {open && (
          <div
            className="w-[calc(100vw-2rem)] max-w-xs rounded-3xl bg-cream text-brand-deep shadow-2xl border border-sand overflow-hidden"
            role="dialog"
            aria-label="WhatsApp Chat Options"
          >
            <div className="bg-[#128c7e] text-white px-5 py-4 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="w-9 h-9 rounded-full bg-[#25D366] text-[#072613] grid place-items-center shrink-0">
                  {Icon.whatsapp}
                </span>
                <div>
                  <div className="font-semibold text-sm leading-tight">Orneco on WhatsApp</div>
                  <div className="text-[11px] text-white/80 mt-0.5">Choose a topic to start chatting</div>
                </div>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="w-7 h-7 rounded-full hover:bg-white/15 grid place-items-center text-xs transition"
                aria-label="Close WhatsApp Menu"
              >
                ✕
              </button>
            </div>

            <div className="p-3 space-y-2">
              {WHATSAPP_OPTIONS.map((opt) => (
                <a
                  key={opt.title}
                  href={getWhatsAppUrl(opt.message)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                  className="group flex items-center justify-between gap-3 rounded-2xl border border-sand bg-white/80 hover:border-[#25D366] hover:bg-white p-3.5 transition"
                >
                  <div className="min-w-0">
                    <div className="font-medium text-sm text-brand-deep group-hover:text-[#15803d] transition truncate">
                      {opt.title}
                    </div>
                    <div className="text-[11px] text-brand-deep/60 truncate">{opt.subtitle}</div>
                  </div>
                  <span className="w-8 h-8 rounded-full bg-[#25D366]/15 text-[#15803d] group-hover:bg-[#25D366] group-hover:text-[#072613] grid place-items-center shrink-0 text-xs font-bold transition">
                    →
                  </span>
                </a>
              ))}
            </div>
          </div>
        )}

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label="Chat with Orneco on WhatsApp"
          className="group inline-flex items-center justify-center gap-2.5 h-12 w-12 sm:h-14 sm:w-auto sm:px-5 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-[#072613] font-semibold text-sm shadow-xl shadow-[#25D366]/35 hover:-translate-y-0.5 transition"
        >
          {Icon.whatsapp}
          <span className="hidden sm:inline">WhatsApp</span>
        </button>
      </div>
    </>
  );
}

export default function App() {
  useReveal();
  const [activePolicy, setActivePolicy] = useState<string | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<ProductKey>("wipes");

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActivePolicy(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <>
      <Nav />
      <main id="main" className="overflow-x-hidden">
        <Hero onSelectProduct={setSelectedProduct} />
        <Marquee />
        <Products onSelectProduct={setSelectedProduct} />
        <About />
        <Benefits />
        <Better />
        <Lifestyle />
        <Details activeTab={selectedProduct} onSelectTab={setSelectedProduct} />
        <FAQ />
        <Contact />
      </main>
      <Footer onOpenPolicy={(k) => setActivePolicy(k)} />
      <WhatsAppWidget />

      {activePolicy && POLICIES[activePolicy] && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm grid place-items-center p-4"
          onClick={() => setActivePolicy(null)}
          role="dialog"
          aria-modal="true"
          aria-label={POLICIES[activePolicy].title}
        >
          <div
            className="bg-cream text-brand-deep rounded-2xl sm:rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl relative border border-brand/20"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center mb-6 border-b border-brand/15 pb-4">
              <h3 className="font-serif text-2xl text-brand-dark">{POLICIES[activePolicy].title}</h3>
              <button
                onClick={() => setActivePolicy(null)}
                className="w-9 h-9 rounded-full bg-brand/10 hover:bg-brand-dark hover:text-cream grid place-items-center transition text-sm font-semibold"
                aria-label="Close"
              >
                ✕
              </button>
            </div>
            <div className="space-y-4 text-sm text-brand-deep/80 leading-relaxed max-h-[60vh] overflow-y-auto pr-2">
              {POLICIES[activePolicy].content.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
            <div className="mt-6 pt-4 border-t border-brand/15 text-right">
              <button
                onClick={() => setActivePolicy(null)}
                className="rounded-full bg-brand-dark text-cream px-6 py-2.5 text-xs font-medium hover:bg-brand-deep transition"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

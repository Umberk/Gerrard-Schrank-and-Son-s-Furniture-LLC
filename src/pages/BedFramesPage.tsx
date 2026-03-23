import { motion } from "framer-motion";
import { media } from "@/lib/media";

const products = [
  {
    name: "Small-Space Tatami-Style Slat Bed Frame",
    image: media.bedTatami,
    alt: "Small-space tatami-style slat bed frame, headboard-free with wide wooden slats",
    bullets: [
      "Headboard-free design for a more open, space-saving layout",
      "Upgraded thickened and widened slat system for sturdy support and noise-free construction",
    ],
  },
  {
    name: "Japanese-Style Minimalist Slat Bed / Platform Bed",
    image: media.bedJapanese,
    alt: "Japanese-style minimalist wooden slat platform bed, natural finish",
    bullets: [
      "Breathable bed panel made of MDF material",
      "No paint, no glue",
      "Edges sealed on all sides for breathability and dust protection, reducing cleaning hassle",
    ],
  },
];

const BedFramesPage = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.2, 0, 0, 1] }}
    >
      <div className="relative h-[min(58vh,600px)] md:h-[min(64vh,720px)] w-full overflow-hidden">
        <img
          src={media.heroBed}
          alt=""
          className="w-full h-full object-cover object-center"
          aria-hidden
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/25 to-black/55" />
        <div className="absolute inset-0 flex flex-col items-center justify-center px-5 sm:px-6 text-center pt-20 pb-10">
          <p className="text-[10px] sm:text-xs md:text-sm font-semibold uppercase tracking-[0.35em] text-white/90 mb-3 md:mb-4 [text-shadow:0_2px_18px_rgba(0,0,0,0.55)]">
            Bed Frames
          </p>
          <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-semibold leading-[0.95] text-white mb-5 md:mb-7 [text-shadow:0_4px_36px_rgba(0,0,0,0.5)]">
            Bed Frames
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-white max-w-2xl leading-relaxed [text-shadow:0_2px_16px_rgba(0,0,0,0.55)]">
            Sturdy construction and clean, functional design for restful sleep
          </p>
        </div>
      </div>

      <section className="max-w-5xl mx-auto px-6 py-20 md:py-28">
        <div className="space-y-24 md:space-y-32">
          {products.map((product, i) => (
            <motion.article
              key={product.name}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.55, ease: [0.2, 0, 0, 1] }}
              className="grid md:grid-cols-2 gap-12 md:gap-16 items-center"
              style={{ direction: i % 2 === 1 ? "rtl" : "ltr" }}
            >
              <div
                className="aspect-[4/3] md:aspect-square rounded-sm overflow-hidden bg-[hsl(30_20%_96%)] flex items-center justify-center p-4 border border-border/60"
                style={{ direction: "ltr" }}
              >
                <img
                  src={product.image}
                  alt={product.alt}
                  className="max-w-full max-h-full object-contain hover:scale-[1.02] transition-transform duration-500"
                />
              </div>
              <div style={{ direction: "ltr" }}>
                <h2 className="font-serif text-xl md:text-2xl text-[hsl(25_32%_18%)] mb-6 leading-snug">
                  {product.name}
                </h2>
                <ul className="space-y-3 text-muted-foreground leading-relaxed">
                  {product.bullets.map((line) => (
                    <li key={line} className="flex gap-2">
                      <span className="text-[hsl(35_30%_38%)] shrink-0">·</span>
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <footer className="py-14 px-6 text-center border-t border-border bg-secondary/30">
        <p className="text-sm text-muted-foreground font-serif">
          © {new Date().getFullYear()} Gerrard Schrank and Son&apos;s Furniture LLC
        </p>
      </footer>
    </motion.div>
  );
};

export default BedFramesPage;

import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { media } from "@/lib/media";

const Section = ({
  children,
  className = "",
  id,
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
}) => (
  <section id={id} className={`py-20 md:py-28 px-6 max-w-4xl mx-auto ${className}`}>
    {children}
  </section>
);

const AboutPage = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.2, 0, 0, 1] }}
    >
      <div className="relative overflow-hidden bg-[hsl(30_25%_97%)] border-b border-border">
        <div className="max-w-5xl mx-auto px-6 py-16 md:py-24 flex flex-col items-center text-center gap-8">
          <img
            src={media.logo}
            alt="Gerrard Schrank and Son's Furniture LLC"
            className="h-28 md:h-36 w-auto object-contain"
          />
          <div>
            <h1 className="font-serif text-3xl md:text-4xl lg:text-[2.35rem] font-medium text-[hsl(25_32%_18%)] tracking-tight leading-snug">
              Gerrard Schrank and Son&apos;s Furniture LLC
            </h1>
          </div>
        </div>
      </div>

      <Section id="positioning" className="text-center max-w-3xl">
        <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-3">Core Positioning</p>
        <p className="font-serif text-xl md:text-2xl text-[hsl(25_32%_22%)] leading-relaxed">
          Texas family business, craftsmanship, sofa and bed frame expert
        </p>
      </Section>

      <div className="bg-secondary/60 border-y border-border">
        <Section id="about" className="max-w-3xl">
          <h2 className="font-serif text-2xl md:text-3xl text-[hsl(25_32%_18%)] mb-8 text-center">
            About Us
          </h2>
          <div className="space-y-6 text-muted-foreground leading-[1.85] text-[15px] md:text-base">
            <p>
              <strong className="text-foreground font-medium">Gerrard Schrank and Son&apos;s Furniture LLC</strong> is
              a Texas-based furniture company built on a foundation of craftsmanship and family values. Specializing in
              sofas and bed frames, we are dedicated to creating products that blend comfort, durability, and timeless
              style for modern homes.
            </p>
            <p>
              Since our founding, we have remained committed to the principle of &ldquo;quality first, legacy
              driven.&rdquo; Every sofa is crafted with carefully selected materials and precision tailoring to achieve
              the ideal balance of support and comfort. Each bed frame combines sturdy construction with clean,
              functional design, offering reliable support for restful sleep. As a family-owned business, we understand
              the importance of a welcoming home, which is why we uphold rigorous standards at every stage—from
              material sourcing to final production. Our customers trust in the enduring quality of Texas craftsmanship.
            </p>
            <p>
              At Gerrard Schrank and Son&apos;s Furniture LLC, we continue to grow by staying true to our
              roots—providing honest service and well-crafted furniture that helps make any house feel like home.
            </p>
          </div>
        </Section>
      </div>

      <Section id="new" className="max-w-5xl">
        <div className="text-center mb-12">
          <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2">New Arrival</p>
          <h2 className="font-serif text-2xl md:text-3xl text-[hsl(25_32%_18%)]">Featured New Product</h2>
        </div>
        <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
          <div className="aspect-square rounded-sm overflow-hidden bg-[hsl(30_20%_96%)] flex items-center justify-center p-6 border border-border/60">
            <img
              src={media.armchairWhite}
              alt="Office / Living Room Single Armchair – White, faux leather with high-density foam"
              className="max-w-full max-h-full object-contain"
            />
          </div>
          <div>
            <h3 className="font-serif text-xl md:text-2xl text-[hsl(25_32%_18%)] mb-4">
              Office / Living Room Single Armchair – White
            </h3>
            <ul className="space-y-3 text-muted-foreground leading-relaxed">
              <li className="flex gap-2">
                <span className="text-[hsl(35_30%_38%)] shrink-0">·</span>
                <span>Faux leather fabric: durable, scratch-resistant, and easy to clean</span>
              </li>
              <li className="flex gap-2">
                <span className="text-[hsl(35_30%_38%)] shrink-0">·</span>
                <span>High-density foam maintains shape and support even after prolonged sitting</span>
              </li>
            </ul>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                to="/sofas"
                className="inline-flex items-center justify-center px-6 py-3 text-sm font-medium bg-[hsl(25_32%_22%)] text-[hsl(40_30%_98%)] hover:bg-[hsl(25_32%_18%)] transition-colors"
              >
                Shop Sofas
              </Link>
              <Link
                to="/bed-frames"
                className="inline-flex items-center justify-center px-6 py-3 text-sm font-medium border border-[hsl(25_32%_22%)] text-[hsl(25_32%_22%)] hover:bg-[hsl(30_25%_96%)] transition-colors"
              >
                Shop Bed Frames
              </Link>
            </div>
          </div>
        </div>
      </Section>

      <footer className="py-14 px-6 text-center border-t border-border bg-secondary/30">
        <p className="text-sm text-muted-foreground font-serif">
          © {new Date().getFullYear()} Gerrard Schrank and Son&apos;s Furniture LLC
        </p>
      </footer>
    </motion.div>
  );
};

export default AboutPage;

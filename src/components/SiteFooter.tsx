const CONTACT_EMAIL = "info@gerrardschrank.com";

const SiteFooter = () => (
  <footer className="py-14 px-6 text-center border-t border-border bg-secondary/30">
    <div className="max-w-2xl mx-auto space-y-5">
      <div>
        <h2 className="font-serif text-lg md:text-xl text-[hsl(25_32%_18%)] mb-3">Contact Us</h2>
        <div className="text-sm text-muted-foreground leading-relaxed space-y-2">
          <p>
            For any inquiries, please feel free to contact us at{" "}
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="text-[hsl(25_32%_22%)] underline underline-offset-2 hover:text-[hsl(25_32%_18%)] transition-colors"
            >
              {CONTACT_EMAIL}
            </a>
            .
          </p>
          <p>We look forward to hearing from you.</p>
        </div>
      </div>
      <p className="text-sm text-muted-foreground font-serif">
        © {new Date().getFullYear()} Gerrard Schrank and Son&apos;s Furniture LLC
      </p>
    </div>
  </footer>
);

export default SiteFooter;

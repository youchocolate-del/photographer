export function Footer() {
  return (
    <footer className="bg-white border-t border-border/50 py-12 mt-12">
      <div className="container mx-auto px-4 md:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="text-center md:text-left">
          <h2 className="font-serif text-2xl text-secondary mb-2">
            Екатерина Мамонтова
          </h2>
          <p className="text-sm text-foreground/70 font-light">
            Newborn & Family Photography
          </p>
        </div>

        <div className="flex flex-col md:flex-row items-center gap-2 md:gap-6 text-sm">
          <a
            href="tel:80000000000"
            data-testid="link-phone"
            className="text-foreground/70 hover:text-primary transition-colors"
          >
            8 (000) 000 00 00
          </a>
          <span
            data-testid="text-email"
            className="text-foreground/70"
          >
            info@example.com
          </span>
        </div>
      </div>
      <div className="container mx-auto px-4 md:px-8 mt-10 text-center">
        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} Екатерина Мамонтова. Все права защищены.
        </p>
      </div>
    </footer>
  );
}

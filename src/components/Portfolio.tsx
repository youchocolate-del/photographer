import { motion } from "framer-motion";
import portfolioVertical1 from "@assets/stock_images/newborn_portfolio_vertical_1.jpg";
import portfolioVertical2 from "@assets/stock_images/newborn_portfolio_vertical_2.jpg";
import portfolioHorizontal from "@assets/stock_images/newborn_portfolio_horizontal.jpg";

export function Portfolio() {
  // 6 images: mix of vertical (aspect-ratio 2:3) and horizontal (aspect-ratio 3:2)
  const items = [
    { id: 1, aspect: "2/3", src: portfolioVertical1 },
    { id: 2, aspect: "3/2", src: "https://images.unsplash.com/photo-1555252333-9f8e92e65df9?q=80&w=800&auto=format&fit=crop" },
    { id: 3, aspect: "2/3", src: "https://images.unsplash.com/photo-1519689680058-324335c77eba?q=80&w=800&auto=format&fit=crop" },
    { id: 4, aspect: "2/3", src: portfolioVertical2 },
    { id: 5, aspect: "3/2", src: portfolioHorizontal },
    { id: 6, aspect: "2/3", src: "https://images.unsplash.com/photo-1491013516836-7db643ee125a?q=80&w=800&auto=format&fit=crop" },
  ];

  return (
    <section id="portfolio" className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-8 max-w-6xl">
        {/* Section title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-serif text-secondary mb-4">Портфолио</h2>
          <div className="w-16 h-[1px] bg-accent mx-auto" />
        </motion.div>

        {/* Masonry-like asymmetric grid */}
        {/* Use CSS columns for a true masonry feel */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
          {items.map((item, idx) => (
            <motion.div
              key={item.id}
              data-testid={`portfolio-item-${item.id}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: idx * 0.08 }}
              className="break-inside-avoid mb-4 rounded-xl overflow-hidden group cursor-pointer"
            >
              <div
                className="w-full bg-muted relative overflow-hidden"
                style={{ aspectRatio: item.aspect }}
              >
                <img
                  src={item.src}
                  alt={`Newborn photography by Ekaterina Mamontova ${item.id}`}
                  className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-secondary/0 group-hover:bg-secondary/10 transition-colors duration-500" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

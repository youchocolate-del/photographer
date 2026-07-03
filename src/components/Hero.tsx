import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export function Hero() {
  const staggerContainer = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" as const } },
  };

  return (
    <section className="relative min-h-[100dvh] pt-24 pb-16 flex items-center bg-white overflow-hidden">
      <div className="container mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        {/* Text Content */}
        <motion.div
          className="max-w-xl z-10"
          variants={staggerContainer}
          initial="hidden"
          animate="show"
        >
          <motion.span
            variants={fadeInUp}
            className="inline-block text-primary uppercase tracking-[0.2em] text-sm font-semibold mb-6"
          >
            Newborn & Family Photographer
          </motion.span>
          <motion.h1
            variants={fadeInUp}
            className="text-4xl md:text-5xl lg:text-6xl font-serif text-secondary leading-[1.15] mb-8"
          >
            Екатерина Мамонтова <br />
            <span className="italic text-primary/90 text-3xl md:text-4xl lg:text-5xl mt-2 block">
              Фотограф, который замечает детали
            </span>
          </motion.h1>
          <motion.p
            variants={fadeInUp}
            className="text-lg text-foreground/90 leading-relaxed mb-10 max-w-md font-light"
          >
            Я сохраняю самые нежные и хрупкие моменты вашей семьи. Журнальная
            эстетика, теплый свет и абсолютный комфорт для вас и вашего ребенка.
          </motion.p>
          <motion.div variants={fadeInUp}>
            <Button
              asChild
              className="rounded-full bg-primary text-white hover:bg-secondary transition-colors h-14 px-8 text-base shadow-[0_8px_30px_rgb(88,129,87,0.2)]"
            >
              <a href="#form">Заказать съемку</a>
            </Button>
          </motion.div>
        </motion.div>

        {/* Image Area */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: "easeOut", delay: 0.3 }}
          className="relative h-[60vh] lg:h-[80vh] w-full rounded-2xl overflow-hidden shadow-2xl"
        >
          {/* A subtle background while image loads */}
          <div className="absolute inset-0 bg-[#F3F4F1] animate-pulse" />
          <img
            src="/hero-newborn.png"
            alt="Anna Mamontova photography"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
        </motion.div>
      </div>
    </section>
  );
}

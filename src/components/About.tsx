import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export function About() {
  return (
    <section id="about" className="py-24 bg-[#FAFAF8]">
      <div className="container mx-auto px-4 md:px-8 max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image column */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            {/* Large vertical portrait placeholder */}
            <img 
              src="/mi.avif" 
              alt="Фотограф Екатерина Мамонтова" 
              className="w-full aspect-[3/4] rounded-2xl overflow-hidden object-cover shadow-sm"
            />
            {/* Decorative element */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 rounded-full border border-border -z-10" />
          </motion.div>

          {/* Text column */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col gap-6"
          >
            <div>
              <span className="text-primary uppercase tracking-[0.2em] text-xs font-semibold mb-3 block">
                Обо мне
              </span>
              <h2 className="text-3xl md:text-4xl font-serif text-secondary leading-tight mb-6">
                Я снимаю то, что <br />
                <span className="italic">нельзя повторить</span>
              </h2>
            </div>

            <p className="text-foreground/80 leading-relaxed text-[16px]">
              Меня зовут Екатерина Мамонтова, и я занимаюсь семейной и
              newborn-фотографией уже более 7 лет. Для меня каждая съёмка — это
              не просто фотосессия, это история: история о первых мгновениях, о
              тёплых объятиях, о тишине, которую хочется сохранить навсегда.
            </p>

            <p className="text-foreground/80 leading-relaxed text-[16px]">
              Я работаю в документальном и художественном стиле — без наигранных
              поз и пластиковых улыбок. Только живые эмоции, мягкий свет и
              настоящие моменты, которые вы будете пересматривать через 20 лет.
            </p>

            <p className="text-foreground/80 leading-relaxed text-[16px]">
              Сотрудничаю с семьями в Москве и области. Выезжаю домой, в студию
              или на природу — туда, где вам комфортнее всего.
            </p>

            <div className="pt-2">
              <Button
                asChild
                className="rounded-full bg-transparent border border-primary text-primary hover:bg-primary hover:text-white transition-colors h-12 px-8 text-sm font-medium"
                variant="outline"
              >
                <a href="#form">Записаться на съёмку</a>
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

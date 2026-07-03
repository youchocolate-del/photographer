import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export function Tariffs() {
  const cards = [
    {
      title: "Тариф «Мини»",
      price: "4 900 руб.",
      description: "Съёмка на улице или дома, до 40 минут. Идеален для малышей, которые быстро устают, или для родителей, которым нужен качественный результат без переплат.",
      features: [
        "до 40 минут съёмки",
        "ваш дом или одна локация на улице (парк, сквер)",
        "только малыш (+1–2 кадра на руках у родителей)",
        "консультация по подготовке и подбору одежды",
        "базовый мобильный реквизит",
        "15–20 фото в цветокоррекции",
        "5 фото в детальной ретуши",
        "2–3 недели, доставка через закрытую галерею",
      ],
    },
    {
      title: "Тариф «Стандарт»",
      price: "9 900 руб.",
      description: "До 1,5 часов. Полноценная семейная история. Позволяет никуда не спешить, сменить локацию или образ малыша, сделать много семейных кадров.",
      features: [
        "до 1,5 часов (с перерывами на отдых ребёнка)",
        "дом, улица или фотостудия (аренда студии отдельно)",
        "малыш + родители (полноценные семейные портреты)",
        "помощь в стилизации для всей семьи",
        "смена 2 образов для малыша + реквизит",
        "40–50 фото в цветокоррекции",
        "15 фото в детальной ретуши",
        "🎁 Бонус: 1–2 Reels-видео",
        "3–4 недели (превью 3 фото через 3 дня)",
      ],
      featured: true,
    },
  ];

  return (
    <section id="tariffs" className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-8 max-w-6xl">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-serif text-secondary mb-4">Тарифы и условия</h2>
          <div className="w-16 h-[1px] bg-accent mx-auto" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {cards.map((card, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: idx * 0.2 }}
              className="flex flex-col h-full bg-white border border-border rounded-2xl p-8 md:p-12 hover:shadow-xl transition-shadow duration-500 relative overflow-hidden"
            >
              {/* Optional featured decoration */}
              {card.featured && (
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-[100px] -z-10" />
              )}
              
              <div className="mb-4">
                <h3 className="text-2xl font-serif text-secondary mb-2">{card.title}</h3>
                <div className="text-3xl font-semibold text-primary">{card.price}</div>
              </div>
              
              {card.description && (
                <p className="text-muted-foreground italic text-sm mb-6 leading-relaxed">
                  {card.description}
                </p>
              )}
              
              <ul className="flex-1 space-y-4 mb-10">
                {card.features.map((feature, fIdx) => (
                  <li key={fIdx} className="flex items-start text-foreground/80">
                    <span className="text-accent mr-3 mt-1 text-lg leading-none">•</span>
                    <span className="text-[15px] leading-relaxed">{feature}</span>
                  </li>
                ))}
              </ul>
              
              <Button
                asChild
                className={`w-full rounded-full h-14 text-base ${
                  card.featured 
                    ? "bg-primary text-white hover:bg-secondary" 
                    : "bg-transparent border border-primary text-primary hover:bg-primary hover:text-white"
                }`}
                variant={card.featured ? "default" : "outline"}
              >
                <a href="#form">Заказать съемку</a>
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
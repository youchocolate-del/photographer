import { motion } from "framer-motion";

const AvatarSVG = ({ seed }: { seed: number }) => {
  // Simple elegant line art variations for avatars based on seed
  const rotation = seed * 45;
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full text-secondary opacity-70"
    >
      <circle
        cx="50"
        cy="50"
        r="48"
        stroke="currentColor"
        strokeWidth="1"
        fill="#FFFFFF"
      />
      <g transform={`rotate(${rotation} 50 50)`}>
        <path
          d="M30 65 Q 50 75 70 65"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M35 45 Q 40 40 45 45"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M55 45 Q 60 40 65 45"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
};

export function Reviews() {
  const reviews = [
    {
      name: "Ольга",
      text: "Екатерина — настоящий профессионал своего дела! Съёмка прошла в уютной домашней атмосфере, малыш вёл себя спокойно и комфортно. Фотографии получились невероятно нежными и живыми — как будто остановила время. Уже рекомендую всем подругам!",
    },
    {
      name: "Татьяна",
      text: "Боялась, что 40 минут слишком мало, но Екатерина так профессионально и быстро всё организовала — мы успели всё! Малышка даже уснула прямо во время съёмки. Снимки — как из глянцевого журнала. Мы в восторге!",
    },
    {
      name: "Ирина",
      text: "Атмосфера во время съёмки была такой тёплой и расслабленной — я перестала волноваться уже через 10 минут. Екатерина чувствует детей, знает, когда нужно подождать и когда действовать. Результат превзошёл все ожидания!",
    },
    {
      name: "Мария",
      text: "Я заказала тариф «Стандарт» и не пожалела ни минуты. Фотографии такие художественные, что несколько я уже распечатала и повесила в рамку. Будто дорогой арт-альбом! Спасибо, Екатерина, это бесценные воспоминания.",
    },
  ];

  return (
    <section id="reviews" className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-8 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-24"
        >
          <h2 className="text-3xl md:text-4xl font-serif text-secondary mb-4">
            Истории счастливых мам
          </h2>
          <div className="w-16 h-[1px] bg-accent mx-auto" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-20">
          {reviews.map((review, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="relative"
            >
              {/* Avatar overlapping the box */}
              <div className="absolute left-1/2 -translate-x-1/2 -top-10 w-20 h-20 z-10 drop-shadow-sm">
                <AvatarSVG seed={idx} />
              </div>

              <div className="bg-muted/40 rounded-2xl pt-16 pb-10 px-8 h-full flex flex-col items-center text-center border border-border/50">
                <h3 className="font-sans font-semibold text-secondary text-lg mb-3">
                  {review.name}
                </h3>
                <div className="w-8 h-[1px] bg-accent mb-6" />
                <p className="text-foreground/80 italic leading-relaxed text-[15px]">
                  "{review.text}"
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

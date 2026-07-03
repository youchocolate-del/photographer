import { useState } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";

const formSchema = z.object({
  name: z.string().min(2, { message: "Пожалуйста, введите ваше имя" }),
  phone: z.string().min(10, { message: "Введите корректный номер телефона" }),
  date: z.string().min(2, { message: "Укажите желаемую дату или ПДР" }),
});

export function LeadForm() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      phone: "",
      date: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      form.reset();
      toast({
        title: "Заявка отправлена!",
        description: "Анна свяжется с вами в ближайшее время.",
        className: "bg-primary text-white border-none",
      });
    }, 1000);
  }

  return (
    <section id="form" className="py-24 bg-white relative">
      <div className="container mx-auto px-4 md:px-8 max-w-3xl">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-serif text-secondary mb-4">Запишитесь на съёмку</h2>
          <p className="text-foreground/80 mb-6 max-w-md mx-auto">
            Оставьте свои контакты, и мы обсудим все детали вашей идеальной фотосессии.
          </p>
          <div className="w-16 h-[1px] bg-accent mx-auto" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8 px-4 md:px-12">
              
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <Input 
                        placeholder="Ваше имя" 
                        {...field} 
                        className="border-0 border-b border-border rounded-none px-0 py-4 h-auto focus-visible:ring-0 focus-visible:border-primary text-lg transition-colors bg-transparent placeholder:text-muted-foreground/60"
                      />
                    </FormControl>
                    <FormMessage className="text-destructive/80 font-normal" />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="phone"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <Input 
                        type="tel"
                        placeholder="8 (000) 000 00 00" 
                        {...field} 
                        className="border-0 border-b border-border rounded-none px-0 py-4 h-auto focus-visible:ring-0 focus-visible:border-primary text-lg transition-colors bg-transparent placeholder:text-muted-foreground/60"
                      />
                    </FormControl>
                    <FormMessage className="text-destructive/80 font-normal" />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="date"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <Input 
                        placeholder="ПДР или желаемая дата съёмки" 
                        {...field} 
                        className="border-0 border-b border-border rounded-none px-0 py-4 h-auto focus-visible:ring-0 focus-visible:border-primary text-lg transition-colors bg-transparent placeholder:text-muted-foreground/60"
                      />
                    </FormControl>
                    <FormMessage className="text-destructive/80 font-normal" />
                  </FormItem>
                )}
              />

              <div className="pt-8 text-center">
                <Button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="rounded-full bg-primary text-white hover:bg-secondary transition-colors h-14 px-12 text-lg w-full md:w-auto shadow-lg shadow-primary/20"
                >
                  {isSubmitting ? "Отправка..." : "Отправить заявку"}
                </Button>
                <p className="text-xs text-muted-foreground mt-6 leading-relaxed max-w-md mx-auto">
                  Нажимая на кнопку, вы даёте согласие на обработку персональных данных и соглашаетесь с политикой конфиденциальности
                </p>
              </div>
              
            </form>
          </Form>
        </motion.div>
      </div>
    </section>
  );
}

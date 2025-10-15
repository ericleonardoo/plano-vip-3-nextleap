import { Star } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent } from '@/components/ui/card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';

const testimonials = [
  { name: 'Ana Silva', company: 'CEO, Luxo & Cia', text: 'Uma experiência digital incomparável. O Plano VIP superou todas as expectativas.', avatar: 'AS' },
  { name: 'Bruno Costa', company: 'Founder, Tech Solutions', text: 'Design cinematográfico e performance absurda. Recomendo de olhos fechados.', avatar: 'BC' },
  { name: 'Carla Martins', company: 'Creative Director, Studio M', text: 'O nível de detalhe e as animações são de outro mundo. Um verdadeiro trabalho de arte.', avatar: 'CM' },
  { name: 'Daniel Alves', company: 'E-commerce Specialist', text: 'Nosso site nunca foi tão rápido e elegante. O suporte VIP é realmente um diferencial.', avatar: 'DA' },
  { name: 'Elena Ferreira', company: 'Marketing, Global Brands', text: 'Impacto visual absoluto. Nossos clientes ficaram impressionados desde o primeiro segundo.', avatar: 'EF' },
];

const StarRating = () => (
    <div className="flex gap-1 text-accent">
        {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-current" />)}
    </div>
);


const TestimonialsSection = () => {
  return (
    <section id="testimonials" className="py-20 sm:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="font-headline text-4xl md:text-5xl font-bold text-foreground">
            Depoimentos VIP
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            A satisfação de quem escolheu a excelência.
          </p>
        </div>
        <div className="mt-16">
          <Carousel
            opts={{ align: 'start', loop: true }}
            className="w-full max-w-4xl mx-auto"
          >
            <CarouselContent>
              {testimonials.map((testimonial, index) => (
                <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/2">
                  <div className="p-4">
                    <Card className="bg-card/50 backdrop-blur-md border-accent/20 h-full flex flex-col justify-between">
                      <CardContent className="p-6">
                        <StarRating />
                        <p className="mt-4 font-body text-foreground italic">
                          “{testimonial.text}”
                        </p>
                      </CardContent>
                      <div className="flex items-center gap-4 p-6 bg-card/20 rounded-b-lg">
                        <Avatar>
                          <AvatarImage src={`https://i.pravatar.cc/40?u=${testimonial.name}`} />
                          <AvatarFallback className="bg-primary text-primary-foreground">{testimonial.avatar}</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-bold font-headline text-foreground">{testimonial.name}</p>
                          <p className="text-sm text-muted-foreground">{testimonial.company}</p>
                        </div>
                      </div>
                    </Card>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="text-accent border-accent/50 hover:bg-accent/20 hover:text-accent -left-12" />
            <CarouselNext className="text-accent border-accent/50 hover:bg-accent/20 hover:text-accent -right-12" />
          </Carousel>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;

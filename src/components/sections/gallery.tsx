import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent } from '@/components/ui/card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';

const GallerySection = () => {
  return (
    <section id="gallery" className="py-20 sm:py-32 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="font-headline text-4xl md:text-5xl font-bold text-foreground">
            Galeria de Design Premium
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Exemplos da excelência visual que podemos criar para você.
          </p>
        </div>
        <div className="mt-16">
          <Carousel
            opts={{
              align: 'start',
              loop: true,
            }}
            className="w-full max-w-5xl mx-auto"
          >
            <CarouselContent className="-ml-4">
              {PlaceHolderImages.map((img) => (
                <CarouselItem key={img.id} className="md:basis-1/2 lg:basis-1/3 pl-4">
                  <div className="p-1">
                    <Card className="overflow-hidden border-accent/20 group">
                      <CardContent className="p-0 relative aspect-video">
                        <Image
                          src={img.imageUrl}
                          alt={img.description}
                          fill
                          data-ai-hint={img.imageHint}
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                         <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent group-hover:from-black/20 transition-all duration-500" />
                         <div className="absolute inset-0 bg-gradient-to-r from-accent/10 via-transparent to-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                      </CardContent>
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

export default GallerySection;

import { ShieldCheck, Star, Award } from 'lucide-react';

const TrustSeal = ({ icon: Icon, text }: { icon: React.ElementType, text: string }) => (
    <div className="flex flex-col items-center text-center gap-2">
        <div className="p-4 rounded-full bg-accent/10 border-2 border-accent/30 text-accent transition-all duration-300 transform hover:scale-110 hover:shadow-lg hover:shadow-accent/20">
            <Icon className="h-10 w-10" />
        </div>
        <p className="font-headline text-sm text-muted-foreground">{text}</p>
    </div>
);

const TrustSection = () => {
    return (
        <section id="trust" className="py-20 sm:py-24 bg-card">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <h2 className="font-headline text-3xl md:text-4xl font-bold text-foreground">
                    Excelência garantida em cada detalhe.
                </h2>
                <div className="mt-12 grid grid-cols-2 md:grid-cols-3 gap-8 md:gap-16 items-center">
                    <TrustSeal icon={ShieldCheck} text="Segurança Premium" />
                    <TrustSeal icon={Star} text="Qualidade 5 Estrelas" />
                    <TrustSeal icon={Award} text="Desempenho Garantido" />
                </div>
            </div>
        </section>
    );
};

export default TrustSection;

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Gem,
  Globe,
  Wind,
  Infinity,
  MessageCircle,
  Paintbrush,
  Clapperboard,
  Palette,
  LayoutDashboard,
  Zap
} from 'lucide-react';

const benefits = [
  { icon: Gem, title: 'Até 10 Páginas Completas', description: 'Layouts únicos com animações e transições personalizadas.' },
  { icon: Globe, title: 'Domínio e Hospedagem Premium', description: 'Desempenho máximo com domínio personalizado incluso.' },
  { icon: Clapperboard, title: 'Design Cinematográfico 3D', description: 'Efeitos de profundidade, iluminação dinâmica e partículas.' },
  { icon: Zap, title: 'Carregamento Ultrarrápido', description: 'Otimização visual e técnica com pré-carregamento animado.' },
  { icon: Infinity, title: 'Alterações Ilimitadas', description: 'Liberdade total para ajustar textos e imagens sob agendamento.' },
  { icon: MessageCircle, title: 'Suporte VIP 24h', description: 'Atendimento prioritário via WhatsApp e E-mail.' },
  { icon: Paintbrush, title: 'Criação Visual Personalizada', description: 'Logo, banners e ícones animados, desenhados para o seu projeto.' },
  { icon: Palette, title: 'Modo Escuro/Luxo Automático', description: 'Troca dinâmica entre temas com brilho e reflexos sutis.' },
  { icon: LayoutDashboard, title: 'Painel Visual de Controle', description: 'Mockup interativo de uma área administrativa (somente visual).' },
];

const BenefitCard = ({
  icon: Icon,
  title,
  description,
}: {
  icon: React.ElementType;
  title: string;
  description: string;
}) => (
  <Card className="bg-card/50 backdrop-blur-lg border-accent/20 hover:border-accent/50 transition-all duration-300 transform hover:-translate-y-2 hover:shadow-2xl hover:shadow-accent/10">
    <CardHeader className="flex flex-row items-center gap-4 space-y-0 pb-2">
      <div className="p-3 rounded-full bg-accent/10 text-accent">
        <Icon className="h-6 w-6" />
      </div>
      <CardTitle className="font-headline text-lg text-foreground">{title}</CardTitle>
    </CardHeader>
    <CardContent>
      <p className="text-sm text-muted-foreground">{description}</p>
    </CardContent>
  </Card>
);

const BenefitsSection = () => {
  return (
    <section id="benefits" className="py-20 sm:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="font-headline text-4xl md:text-5xl font-bold text-foreground">
            Benefícios Premium
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Tudo que você precisa para uma presença digital impecável.
          </p>
        </div>
        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {benefits.map((benefit) => (
            <BenefitCard key={benefit.title} {...benefit} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;

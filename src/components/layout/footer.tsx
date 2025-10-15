import { Gem, Twitter, Linkedin, Instagram } from 'lucide-react';

const SocialIcon = ({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="text-accent/70 hover:text-accent transition-colors duration-300 glow-on-hover rounded-full p-2"
  >
    {children}
  </a>
);

const Footer = () => {
  return (
    <footer className="bg-card text-card-foreground py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
        <Gem className="h-10 w-10 text-accent mb-4" />
        <p className="font-headline text-2xl md:text-3xl max-w-2xl text-foreground">
          Plano VIP — mais do que um site, um legado digital.
        </p>
        <div className="flex space-x-4 my-8">
          <SocialIcon href="#">
            <Twitter className="h-6 w-6" />
          </SocialIcon>
          <SocialIcon href="#">
            <Linkedin className="h-6 w-6" />
          </SocialIcon>
          <SocialIcon href="#">
            <Instagram className="h-6 w-6" />
          </SocialIcon>
        </div>
        <p className="text-muted-foreground text-sm">
          &copy; {new Date().getFullYear()} VIP Digital Legacy. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
};

export default Footer;

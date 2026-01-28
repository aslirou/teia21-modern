import Link from 'next/link';
import Container from '../ui/Container';
import { Instagram, Facebook, Mail, MapPin } from 'lucide-react';

const footerLinks = {
  institucional: [
    { name: 'Sobre nos', href: '#sobre' },
    { name: 'Nossa missao', href: '#sobre' },
    { name: 'Programas', href: '#programas' },
  ],
  programas: [
    { name: 'Acolhimento para maes', href: '#programas' },
    { name: 'Aulas de teatro', href: '#programas' },
    { name: 'Oficinas pedagogicas', href: '#programas' },
    { name: 'Palestras', href: '#programas' },
  ],
  suporte: [
    { name: 'Contato', href: '#contato' },
    { name: 'Politica de Privacidade', href: '/privacidade' },
  ],
};

const socialLinks = [
  { name: 'Instagram', href: 'https://instagram.com/institutoteia21', icon: Instagram },
  { name: 'Facebook', href: 'https://facebook.com/institutoteia21', icon: Facebook },
];

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 pb-12 border-b border-gray-800">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-emerald-500 rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-lg">T</span>
              </div>
              <span className="font-bold text-xl text-white">
                Teia<span className="text-blue-400">21</span>
              </span>
            </Link>
            <p className="text-gray-400 mb-6 max-w-sm">
              OSC formada por maes dedicadas a criar um futuro mais inclusivo para
              pessoas com Sindrome de Down na Zona Norte de Sao Paulo.
            </p>
            <div className="space-y-3">
              <a href="mailto:contato@teia21.org.br" className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors">
                <Mail className="w-5 h-5" />
                contato@teia21.org.br
              </a>
              <div className="flex items-start gap-3 text-gray-400">
                <MapPin className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <span>
                  Rua Wilson Miranda, 40<br />
                  Vila Paulistana, Sao Paulo, SP<br />
                  CEP 02318-215
                </span>
              </div>
            </div>
          </div>

          {/* Links */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Institucional</h3>
            <ul className="space-y-3">
              {footerLinks.institucional.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-gray-400 hover:text-white transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4">Programas</h3>
            <ul className="space-y-3">
              {footerLinks.programas.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-gray-400 hover:text-white transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4">Suporte</h3>
            <ul className="space-y-3">
              {footerLinks.suporte.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-gray-400 hover:text-white transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <p className="text-gray-500 text-sm">CNPJ: 54.612.983/0001-46</p>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} Instituto Teia 21. Todos os direitos reservados.
          </p>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 hover:bg-blue-600 hover:text-white transition-all"
              >
                <social.icon className="w-5 h-5" />
              </a>
            ))}
          </div>
        </div>
      </Container>
    </footer>
  );
}

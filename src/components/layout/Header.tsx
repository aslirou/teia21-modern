'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import Container from '../ui/Container';
import Button from '../ui/Button';
import clsx from 'clsx';

const navigation = [
  { name: 'Inicio', href: '/' },
  { name: 'Sobre', href: '#sobre' },
  { name: 'Programas', href: '#programas' },
  { name: 'Impacto', href: '#impacto' },
  { name: 'Equipe', href: '#equipe' },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={clsx(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-sm py-3'
          : 'bg-transparent py-5'
      )}
    >
      <Container>
        <nav className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-emerald-500 rounded-xl flex items-center justify-center">
              <span className="text-white font-bold text-lg">T</span>
            </div>
            <span className="font-bold text-xl text-gray-900">
              Teia<span className="text-blue-600">21</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-6">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="font-medium text-gray-700 transition-colors hover:text-blue-600"
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* CTA Buttons - Desktop */}
          <div className="hidden lg:flex items-center gap-3">
            <Link href="#contato">
              <Button variant="outline" size="md">
                Contato
              </Button>
            </Link>
            <Link href="/doar">
              <Button variant="primary" size="md">
                Apoie a causa
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
          >
            {isOpen ? (
              <X className="w-6 h-6 text-gray-700" />
            ) : (
              <Menu className="w-6 h-6 text-gray-700" />
            )}
          </button>
        </nav>

        {/* Mobile Menu */}
        <div
          className={clsx(
            'lg:hidden overflow-hidden transition-all duration-300',
            isOpen ? 'max-h-[500px] mt-4' : 'max-h-0'
          )}
        >
          <div className="bg-white rounded-2xl shadow-lg p-4 space-y-2">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="block px-4 py-3 rounded-xl font-medium text-gray-700 hover:bg-gray-50 hover:text-blue-600 transition-colors"
              >
                {item.name}
              </Link>
            ))}
            <div className="pt-4 border-t border-gray-100 space-y-3">
              <Link href="#contato" onClick={() => setIsOpen(false)}>
                <Button variant="outline" size="md" className="w-full">
                  Contato
                </Button>
              </Link>
              <Link href="/doar" onClick={() => setIsOpen(false)}>
                <Button variant="primary" size="md" className="w-full">
                  Apoie a causa
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </header>
  );
}

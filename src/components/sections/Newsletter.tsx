'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Container from '../ui/Container';
import Button from '../ui/Button';
import { Mail, ArrowRight } from 'lucide-react';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const response = await fetch('/api/newsletter', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }),
      });

      if (response.ok) {
        setIsSuccess(true);
        setEmail('');
        setTimeout(() => setIsSuccess(false), 5000);
      }
    } catch (error) {
      console.error('Error subscribing:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="py-16 bg-white">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-gradient-to-br from-gray-50 to-blue-50 rounded-3xl p-8 md:p-12"
        >
          <div className="max-w-2xl mx-auto text-center">
            <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Mail className="w-7 h-7 text-blue-600" />
            </div>

            <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
              Receba nossas novidades
            </h3>

            <p className="text-gray-600 mb-8">
              Cadastre-se para receber noticias, eventos e historias inspiradoras
              diretamente no seu e-mail.
            </p>

            {isSuccess ? (
              <div className="p-4 bg-emerald-50 text-emerald-700 rounded-xl">
                Inscricao realizada com sucesso! Voce recebera nossas novidades em breve.
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                <input
                  type="email"
                  placeholder="Seu melhor e-mail"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="flex-1 px-6 py-4 rounded-full border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <Button type="submit" variant="primary" size="lg" isLoading={isLoading}>
                  Inscrever
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </form>
            )}

            <p className="text-sm text-gray-500 mt-4">
              Respeitamos sua privacidade. Cancele quando quiser.
            </p>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}

'use client';

import { motion } from 'framer-motion';
import Container from '../ui/Container';
import { Target, Heart, Users, Baby } from 'lucide-react';

const values = [
  {
    icon: Heart,
    title: 'Amor e Acolhimento',
    description: 'Acolhemos familias com amor, oferecendo suporte emocional e pratico desde o nascimento.',
    color: 'bg-rose-100 text-rose-600',
  },
  {
    icon: Users,
    title: 'Feito por Maes',
    description: 'Somos maes que entendem as necessidades de outras familias e criamos solucoes juntas.',
    color: 'bg-blue-100 text-blue-600',
  },
  {
    icon: Target,
    title: 'Desenvolvimento Integral',
    description: 'Acreditamos na capacidade de cada pessoa e promovemos seu desenvolvimento pleno.',
    color: 'bg-emerald-100 text-emerald-600',
  },
  {
    icon: Baby,
    title: 'Apoio Continuo',
    description: 'Acompanhamos do nascimento ate a vida adulta, promovendo autonomia e inclusao.',
    color: 'bg-amber-100 text-amber-600',
  },
];

export default function About() {
  return (
    <section id="sobre" className="py-24 bg-white">
      <Container>
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-blue-600 font-semibold text-sm uppercase tracking-wider">
              Sobre o Instituto
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mt-4 mb-6">
              Quem somos e{' '}
              <span className="gradient-text">o que fazemos</span>
            </h2>
            <p className="text-lg text-gray-600 mb-6">
              O Instituto Teia 21 e uma Organizacao da Sociedade Civil (OSC), sem fins
              lucrativos, fundada em 2021 por um grupo de maes de pessoas com Sindrome
              de Down (Trissomia 21) da Zona Norte de Sao Paulo.
            </p>
            <p className="text-lg text-gray-600 mb-8">
              Acreditamos na capacidade de cada pessoa e na importancia da familia.
              Nossas acoes visam oferecer apoio desde o nascimento ate a vida adulta,
              promovendo o desenvolvimento, a autonomia e a inclusao social e profissional.
            </p>

            {/* Mission & Vision */}
            <div className="grid sm:grid-cols-2 gap-6">
              <div className="p-6 bg-blue-50 rounded-2xl">
                <h3 className="font-bold text-gray-900 mb-2">Nossa Missao</h3>
                <p className="text-gray-600 text-sm">
                  Tecer uma rede de inclusao que permita as pessoas com Sindrome de Down
                  desenvolverem todo o seu potencial.
                </p>
              </div>
              <div className="p-6 bg-emerald-50 rounded-2xl">
                <h3 className="font-bold text-gray-900 mb-2">Diretora Executiva</h3>
                <p className="text-gray-600 text-sm">
                  Aline Heyn, Pediatra, lidera o Instituto com dedicacao e conhecimento
                  especializado.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Values Grid */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid sm:grid-cols-2 gap-6"
          >
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="p-6 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg transition-shadow"
              >
                <div className={`w-12 h-12 ${value.color} rounded-xl flex items-center justify-center mb-4`}>
                  <value.icon className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">{value.title}</h3>
                <p className="text-gray-600 text-sm">{value.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </Container>
    </section>
  );
}

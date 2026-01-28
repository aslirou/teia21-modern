'use client';

import { motion } from 'framer-motion';
import Container from '../ui/Container';
import { Heart, Users, Calendar, MapPin } from 'lucide-react';

const highlights = [
  {
    icon: Calendar,
    title: 'Fundado em 2021',
    description: 'Por maes dedicadas a causa da inclusao',
  },
  {
    icon: MapPin,
    title: 'Zona Norte de SP',
    description: 'Atuando na comunidade local',
  },
  {
    icon: Users,
    title: 'Feito por Maes',
    description: 'Que entendem as necessidades das familias',
  },
  {
    icon: Heart,
    title: 'Sem Fins Lucrativos',
    description: 'OSC dedicada a causa da inclusao',
  },
];

export default function Impact() {
  return (
    <section id="impacto" className="py-24 bg-white">
      <Container>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-blue-600 font-semibold text-sm uppercase tracking-wider">
            Nossa Historia
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mt-4 mb-6">
            Construindo uma rede de{' '}
            <span className="gradient-text">inclusao</span>
          </h2>
          <p className="text-lg text-gray-600">
            O Instituto Teia 21 nasceu do sonho de maes que decidiram se dedicar
            e criar de forma ativa um futuro mais inclusivo para pessoas com
            Sindrome de Down.
          </p>
        </motion.div>

        {/* Highlights Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {highlights.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="text-center p-8 bg-gradient-to-br from-gray-50 to-white rounded-3xl border border-gray-100"
            >
              <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <item.icon className="w-7 h-7 text-blue-600" />
              </div>
              <div className="text-xl font-bold text-gray-900 mb-2">{item.title}</div>
              <div className="text-sm text-gray-500">{item.description}</div>
            </motion.div>
          ))}
        </div>

        {/* Mission Statement */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-gradient-to-br from-blue-50 to-emerald-50 rounded-3xl p-8 md:p-12"
        >
          <div className="max-w-3xl mx-auto text-center">
            <div className="text-5xl text-blue-300 font-serif mb-6">"</div>
            <blockquote className="text-xl md:text-2xl text-gray-700 mb-6 italic">
              A missao do Instituto Teia 21 e tecer uma rede de inclusao que permita
              as pessoas com Sindrome de Down desenvolverem todo o seu potencial.
            </blockquote>
            <div className="flex items-center justify-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-emerald-400 rounded-full flex items-center justify-center text-white font-bold">
                A
              </div>
              <div className="text-left">
                <div className="font-semibold text-gray-900">Aline Heyn</div>
                <div className="text-sm text-gray-500">Pediatra e Diretora Executiva</div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Values */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-16 text-center"
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-8">
            No que acreditamos
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-6 bg-white rounded-2xl border border-gray-100">
              <h4 className="font-bold text-gray-900 mb-2">Capacidade Individual</h4>
              <p className="text-gray-600 text-sm">
                Acreditamos na capacidade de cada pessoa e no seu potencial de desenvolvimento.
              </p>
            </div>
            <div className="p-6 bg-white rounded-2xl border border-gray-100">
              <h4 className="font-bold text-gray-900 mb-2">Importancia da Familia</h4>
              <p className="text-gray-600 text-sm">
                A familia e fundamental no processo de desenvolvimento e inclusao.
              </p>
            </div>
            <div className="p-6 bg-white rounded-2xl border border-gray-100">
              <h4 className="font-bold text-gray-900 mb-2">Inclusao e Autonomia</h4>
              <p className="text-gray-600 text-sm">
                Promovemos a inclusao social e profissional para uma vida autonoma.
              </p>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}

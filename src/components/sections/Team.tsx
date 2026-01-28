'use client';

import { motion } from 'framer-motion';
import Container from '../ui/Container';
import { Heart, Users, Stethoscope } from 'lucide-react';

export default function Team() {
  return (
    <section id="equipe" className="py-24 bg-gray-50">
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
            Nossa Equipe
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mt-4 mb-6">
            Feito por{' '}
            <span className="gradient-text">maes</span>
          </h2>
          <p className="text-lg text-gray-600">
            O Instituto Teia 21 foi fundado por maes de pessoas com Sindrome de Down
            que decidiram se dedicar a criar um futuro mais inclusivo.
          </p>
        </motion.div>

        {/* Leadership */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-md mx-auto mb-16"
        >
          <div className="bg-white rounded-3xl overflow-hidden shadow-lg">
            {/* Image */}
            <div className="aspect-square relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-emerald-400">
                <div className="w-full h-full flex items-center justify-center">
                  <Stethoscope className="w-24 h-24 text-white/50" />
                </div>
              </div>
            </div>

            {/* Info */}
            <div className="p-8 text-center">
              <h3 className="font-bold text-gray-900 text-2xl mb-1">Aline Heyn</h3>
              <p className="text-blue-600 font-medium mb-4">Pediatra e Diretora Executiva</p>
              <p className="text-gray-600">
                Liderando o Instituto com dedicacao, conhecimento especializado
                e o amor de mae que entende as necessidades das familias.
              </p>
            </div>
          </div>
        </motion.div>

        {/* About the founders */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-white rounded-3xl p-8"
          >
            <div className="w-14 h-14 bg-rose-100 rounded-2xl flex items-center justify-center mb-6">
              <Heart className="w-7 h-7 text-rose-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-4">Fundado por Maes</h3>
            <p className="text-gray-600">
              Em 2021, um grupo de maes de pessoas com Sindrome de Down da Zona Norte
              de Sao Paulo se uniu para criar o Instituto Teia 21. Elas entendiam na
              pele as necessidades das familias e decidiram agir.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-white rounded-3xl p-8"
          >
            <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center mb-6">
              <Users className="w-7 h-7 text-blue-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-4">Uma Comunidade Unida</h3>
            <p className="text-gray-600">
              Mais do que um instituto, somos uma comunidade de familias, profissionais
              e voluntarios unidos pelo mesmo proposito: construir um futuro mais
              inclusivo para pessoas com T21.
            </p>
          </motion.div>
        </div>

        {/* Join Team CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center"
        >
          <div className="bg-gradient-to-r from-blue-600 to-emerald-500 rounded-3xl p-12 text-white">
            <h3 className="text-2xl sm:text-3xl font-bold mb-4">
              Faca parte dessa rede
            </h3>
            <p className="text-blue-100 mb-8 max-w-2xl mx-auto">
              Estamos sempre em busca de pessoas apaixonadas pela causa da inclusao.
              Seja voluntario, apoiador ou parceiro, venha fazer a diferenca conosco.
            </p>
            <a
              href="#contato"
              className="inline-flex items-center px-8 py-4 bg-white text-blue-600 rounded-full font-semibold hover:bg-blue-50 transition-colors"
            >
              Entre em contato
            </a>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}

'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Container from '../ui/Container';
import Button from '../ui/Button';
import { Heart, Theater, BookOpen, Mic, ArrowRight } from 'lucide-react';

const programs = [
  {
    icon: Heart,
    title: 'Acolhimento para Maes',
    description: 'Apoio emocional e pratico para maes de pessoas com Sindrome de Down, criando uma rede de suporte e troca de experiencias.',
    features: ['Grupos de apoio', 'Orientacao familiar', 'Troca de experiencias', 'Suporte emocional'],
    color: 'from-rose-500 to-rose-600',
    bgColor: 'bg-rose-50',
  },
  {
    icon: Theater,
    title: 'Aulas de Teatro',
    description: 'Expressao artistica e desenvolvimento de habilidades sociais atraves do teatro, promovendo autoconfianca e comunicacao.',
    features: ['Expressao corporal', 'Improvisacao', 'Trabalho em equipe', 'Apresentacoes'],
    color: 'from-purple-500 to-purple-600',
    bgColor: 'bg-purple-50',
  },
  {
    icon: BookOpen,
    title: 'Oficinas Pedagogicas',
    description: 'Atividades educacionais adaptadas que promovem o aprendizado e desenvolvimento cognitivo de forma ludica.',
    features: ['Atividades ludicas', 'Desenvolvimento cognitivo', 'Habilidades motoras', 'Aprendizado adaptado'],
    color: 'from-blue-500 to-blue-600',
    bgColor: 'bg-blue-50',
  },
  {
    icon: Mic,
    title: 'Palestras e Materiais',
    description: 'Palestras informativas e materiais educativos sobre inclusao, educacao e desenvolvimento para familias e sociedade.',
    features: ['Palestras sobre inclusao', 'Material informativo', 'Orientacao educacional', 'Conscientizacao'],
    color: 'from-emerald-500 to-emerald-600',
    bgColor: 'bg-emerald-50',
  },
];

export default function Programs() {
  return (
    <section id="programas" className="py-24 bg-gray-50">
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
            Nossos Programas
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mt-4 mb-6">
            Programas e{' '}
            <span className="gradient-text">servicos</span>
          </h2>
          <p className="text-lg text-gray-600">
            Oferecemos programas especializados para apoiar pessoas com Sindrome de Down
            e suas familias, promovendo desenvolvimento, autonomia e inclusao.
          </p>
        </motion.div>

        {/* Programs Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {programs.map((program, index) => (
            <motion.div
              key={program.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all group"
            >
              <div className="p-8">
                {/* Icon */}
                <div className={`w-14 h-14 ${program.bgColor} rounded-2xl flex items-center justify-center mb-6`}>
                  <program.icon className="w-7 h-7 text-gray-700" />
                </div>

                {/* Content */}
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{program.title}</h3>
                <p className="text-gray-600 mb-6">{program.description}</p>

                {/* Features */}
                <ul className="space-y-3 mb-6">
                  {program.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3 text-gray-700">
                      <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${program.color}`} />
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <Button variant="ghost" className="group/btn p-0 hover:bg-transparent">
                  Saiba mais
                  <ArrowRight className="ml-2 w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                </Button>
              </div>

              {/* Bottom Gradient Bar */}
              <div className={`h-1 bg-gradient-to-r ${program.color} transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left`} />
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-12"
        >
          <Link href="#contato">
            <Button variant="primary" size="lg">
              Entre em contato
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </motion.div>
      </Container>
    </section>
  );
}

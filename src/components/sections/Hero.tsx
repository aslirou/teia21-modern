'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Container from '../ui/Container';
import Button from '../ui/Button';
import { ArrowRight, Heart, Users, Sparkles } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-emerald-50" />

      {/* Decorative Elements */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-blue-200 rounded-full blur-3xl opacity-30" />
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-emerald-200 rounded-full blur-3xl opacity-30" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-blue-100 to-emerald-100 rounded-full blur-3xl opacity-20" />

      <Container className="relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Sparkles className="w-4 h-4" />
              Sindrome de Down - Trissomia 21
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
              Tecendo uma rede de{' '}
              <span className="gradient-text">
                inclusao
              </span>
            </h1>

            <p className="text-lg sm:text-xl text-gray-600 mb-8 max-w-xl">
              O Instituto Teia 21 e uma OSC formada por maes dedicadas a criar um futuro
              mais inclusivo para pessoas com Sindrome de Down, oferecendo apoio desde o
              nascimento ate a vida adulta.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <Link href="#programas">
                <Button variant="primary" size="lg" className="group">
                  Conheca nosso trabalho
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link href="/doar">
                <Button variant="outline" size="lg">
                  Apoie nossa causa
                </Button>
              </Link>
            </div>

            {/* Info Cards */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 border border-gray-100">
                <div className="text-blue-600 font-bold text-lg">Fundado em 2021</div>
                <div className="text-gray-600 text-sm">Por maes da Zona Norte de SP</div>
              </div>
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 border border-gray-100">
                <div className="text-emerald-600 font-bold text-lg">OSC</div>
                <div className="text-gray-600 text-sm">Organizacao sem fins lucrativos</div>
              </div>
            </div>
          </motion.div>

          {/* Image/Illustration */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="relative aspect-square max-w-lg mx-auto">
              {/* Main Image Placeholder */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-emerald-400 rounded-3xl transform rotate-3" />
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-emerald-500 rounded-3xl overflow-hidden">
                <div className="w-full h-full bg-[url('/hero-image.jpg')] bg-cover bg-center" />
                {/* Fallback gradient pattern */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center text-white p-8">
                    <Heart className="w-20 h-20 mx-auto mb-4 opacity-80" />
                    <p className="text-2xl font-medium opacity-90">Teia 21</p>
                    <p className="text-lg opacity-70">Zona Norte - Sao Paulo</p>
                  </div>
                </div>
              </div>

              {/* Floating Cards */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="absolute -left-8 top-1/4 bg-white rounded-2xl shadow-xl p-4 flex items-center gap-3"
              >
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                  <Users className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <div className="font-bold text-gray-900">Feito por maes</div>
                  <div className="text-sm text-gray-500">Para familias</div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.7 }}
                className="absolute -right-8 bottom-1/4 bg-white rounded-2xl shadow-xl p-4 flex items-center gap-3"
              >
                <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center">
                  <Heart className="w-6 h-6 text-emerald-600" />
                </div>
                <div>
                  <div className="font-bold text-gray-900">Apoio integral</div>
                  <div className="text-sm text-gray-500">Do nascimento a vida adulta</div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}

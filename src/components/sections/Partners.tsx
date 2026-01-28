'use client';

import { motion } from 'framer-motion';
import Container from '../ui/Container';

const partners = [
  { name: 'Empresa A', logo: 'A' },
  { name: 'Empresa B', logo: 'B' },
  { name: 'Empresa C', logo: 'C' },
  { name: 'Empresa D', logo: 'D' },
  { name: 'Empresa E', logo: 'E' },
  { name: 'Empresa F', logo: 'F' },
];

export default function Partners() {
  return (
    <section id="parceiros" className="py-16 bg-white border-y border-gray-100">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-gray-500 font-medium">
            Empresas que acreditam na inclusao
          </p>
        </motion.div>

        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12">
          {partners.map((partner, index) => (
            <motion.div
              key={partner.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="w-32 h-16 bg-gray-100 rounded-xl flex items-center justify-center text-2xl font-bold text-gray-400 hover:bg-gray-200 hover:text-gray-600 transition-all cursor-pointer"
            >
              {partner.logo}
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}

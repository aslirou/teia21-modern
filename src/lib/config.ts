// Site configuration
export const siteConfig = {
  name: 'Instituto Teia 21',
  shortName: 'Teia21',
  description: 'Promovendo a inclusao e o desenvolvimento de pessoas com Sindrome de Down',
  url: process.env.NEXT_PUBLIC_BASE_URL || 'https://www.teia21.org.br',

  // Contact information
  contact: {
    email: 'contato@teia21.org.br',
    phone: '(11) 99999-9999',
    address: {
      street: 'Rua da Inclusao, 123',
      city: 'Sao Paulo',
      state: 'SP',
      country: 'Brasil',
      zip: '01234-567',
    },
  },

  // Social media links
  social: {
    instagram: 'https://instagram.com/teia21',
    facebook: 'https://facebook.com/teia21',
    linkedin: 'https://linkedin.com/company/teia21',
    youtube: 'https://youtube.com/teia21',
    twitter: 'https://twitter.com/teia21',
  },

  // Organization information
  organization: {
    cnpj: '00.000.000/0001-00',
    foundedYear: 2009,
  },

  // Navigation links
  navigation: {
    main: [
      { name: 'Inicio', href: '/' },
      { name: 'Sobre', href: '#sobre' },
      { name: 'Programas', href: '#programas' },
      { name: 'Impacto', href: '#impacto' },
      { name: 'Equipe', href: '#equipe' },
      { name: 'Contato', href: '#contato' },
    ],
    footer: {
      institucional: [
        { name: 'Sobre nos', href: '#sobre' },
        { name: 'Nossa equipe', href: '#equipe' },
        { name: 'Parceiros', href: '#parceiros' },
        { name: 'Transparencia', href: '/transparencia' },
      ],
      programas: [
        { name: 'Capacitacao', href: '/programas/capacitacao' },
        { name: 'Inclusao', href: '/programas/inclusao' },
        { name: 'Empregabilidade', href: '/programas/empregabilidade' },
        { name: 'Eventos', href: '/eventos' },
      ],
      suporte: [
        { name: 'FAQ', href: '/faq' },
        { name: 'Contato', href: '#contato' },
        { name: 'Politica de Privacidade', href: '/privacidade' },
        { name: 'Termos de Uso', href: '/termos' },
      ],
    },
  },

  // Feature flags
  features: {
    donations: true,
    newsletter: true,
    blog: false, // Enable when ready
    events: false, // Enable when ready
    memberArea: false, // Enable when ready
  },
};

// API endpoints configuration
export const apiConfig = {
  baseUrl: process.env.NEXT_PUBLIC_API_URL || '',
  endpoints: {
    contact: '/api/contact',
    newsletter: '/api/newsletter',
    donations: '/api/donations',
    programs: '/api/programs',
  },
};

// Theme configuration
export const themeConfig = {
  colors: {
    primary: '#2563eb', // Blue
    secondary: '#10b981', // Emerald
    accent: '#f59e0b', // Amber
  },
  fonts: {
    sans: 'Inter, system-ui, sans-serif',
    mono: 'JetBrains Mono, monospace',
  },
};

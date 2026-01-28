import type {
  ContactFormData,
  NewsletterData,
  DonationData,
  DonationStats,
  Program,
  ProgramRegistration,
  ApiResponse,
} from '@/types';

const API_BASE = process.env.NEXT_PUBLIC_API_URL || '';

// Generic fetch helper
async function fetcher<T>(
  endpoint: string,
  options?: RequestInit
): Promise<T> {
  const response = await fetch(`${API_BASE}${endpoint}`, {
    headers: {
      'Content-Type': 'application/json',
      ...options?.headers,
    },
    ...options,
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.message || 'Erro na requisicao');
  }

  return response.json();
}

// Contact API
export const contactApi = {
  submit: (data: ContactFormData) =>
    fetcher<ApiResponse<null>>('/api/contact', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
};

// Newsletter API
export const newsletterApi = {
  subscribe: (data: NewsletterData) =>
    fetcher<ApiResponse<null>>('/api/newsletter', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
};

// Donations API
export const donationsApi = {
  create: (data: DonationData) =>
    fetcher<ApiResponse<{ donationId: string; checkoutUrl?: string }>>('/api/donations', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  getStats: () =>
    fetcher<DonationStats>('/api/donations'),
};

// Programs API
export const programsApi = {
  getAll: (category?: string) =>
    fetcher<{ programs: Program[] }>(
      `/api/programs${category ? `?category=${category}` : ''}`
    ),

  getBySlug: (slug: string) =>
    fetcher<{ program: Program }>(`/api/programs?slug=${slug}`),

  register: (data: ProgramRegistration) =>
    fetcher<ApiResponse<{ registrationId: string }>>('/api/programs', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
};

// External API integration helpers
export const externalApis = {
  // Stripe
  createStripeCheckout: async (amount: number, frequency: 'one-time' | 'monthly') => {
    // Implementation would go here
    console.log('Stripe checkout:', { amount, frequency });
  },

  // Mailchimp
  subscribeToMailchimp: async (email: string, tags?: string[]) => {
    // Implementation would go here
    console.log('Mailchimp subscribe:', { email, tags });
  },

  // Google Analytics events
  trackEvent: (eventName: string, params?: Record<string, unknown>) => {
    if (typeof window !== 'undefined' && (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag) {
      (window as unknown as { gtag: (...args: unknown[]) => void }).gtag('event', eventName, params);
    }
  },

  // Facebook Pixel events
  trackFacebookEvent: (eventName: string, params?: Record<string, unknown>) => {
    if (typeof window !== 'undefined' && (window as unknown as { fbq?: (...args: unknown[]) => void }).fbq) {
      (window as unknown as { fbq: (...args: unknown[]) => void }).fbq('track', eventName, params);
    }
  },
};

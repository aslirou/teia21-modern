'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Header, Footer } from '@/components/layout';
import Container from '@/components/ui/Container';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import { Heart, CreditCard, QrCode, FileText, Check, ArrowRight } from 'lucide-react';

const donationAmounts = [10, 25, 50, 100, 250, 500];

export default function DoarPage() {
  const [selectedAmount, setSelectedAmount] = useState<number | null>(50);
  const [customAmount, setCustomAmount] = useState('');
  const [frequency, setFrequency] = useState<'one-time' | 'monthly'>('one-time');
  const [paymentMethod, setPaymentMethod] = useState<'pix' | 'credit-card' | 'boleto'>('pix');
  const [step, setStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);

  const [donorInfo, setDonorInfo] = useState({
    name: '',
    email: '',
    phone: '',
    cpf: '',
  });

  const finalAmount = customAmount ? parseFloat(customAmount) : selectedAmount || 0;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const response = await fetch('/api/donations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount: finalAmount,
          frequency,
          paymentMethod,
          donor: donorInfo,
        }),
      });

      if (response.ok) {
        setStep(3);
      }
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <Header />
      <main className="pt-24 pb-16 min-h-screen bg-gradient-to-br from-blue-50 via-white to-emerald-50">
        <Container size="md">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-emerald-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Heart className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Faca sua <span className="gradient-text">doacao</span>
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Sua contribuicao transforma vidas. Cada doacao ajuda a manter nossos
              programas e impactar positivamente pessoas com Sindrome de Down.
            </p>
          </motion.div>

          {/* Progress Steps */}
          <div className="flex items-center justify-center gap-4 mb-12">
            {[1, 2, 3].map((s) => (
              <div key={s} className="flex items-center gap-2">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-colors ${
                    step >= s
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-200 text-gray-500'
                  }`}
                >
                  {step > s ? <Check className="w-5 h-5" /> : s}
                </div>
                {s < 3 && (
                  <div
                    className={`w-16 h-1 rounded ${
                      step > s ? 'bg-blue-600' : 'bg-gray-200'
                    }`}
                  />
                )}
              </div>
            ))}
          </div>

          <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
            {/* Step 1: Choose Amount */}
            {step === 1 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="p-8"
              >
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                  Escolha o valor da doacao
                </h2>

                {/* Frequency Toggle */}
                <div className="flex gap-4 mb-8">
                  <button
                    onClick={() => setFrequency('one-time')}
                    className={`flex-1 py-4 px-6 rounded-xl font-semibold transition-all ${
                      frequency === 'one-time'
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    Doacao unica
                  </button>
                  <button
                    onClick={() => setFrequency('monthly')}
                    className={`flex-1 py-4 px-6 rounded-xl font-semibold transition-all ${
                      frequency === 'monthly'
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    Doacao mensal
                  </button>
                </div>

                {/* Amount Grid */}
                <div className="grid grid-cols-3 gap-4 mb-6">
                  {donationAmounts.map((amount) => (
                    <button
                      key={amount}
                      onClick={() => {
                        setSelectedAmount(amount);
                        setCustomAmount('');
                      }}
                      className={`py-4 rounded-xl font-semibold text-lg transition-all ${
                        selectedAmount === amount && !customAmount
                          ? 'bg-blue-600 text-white shadow-lg'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      R$ {amount}
                    </button>
                  ))}
                </div>

                {/* Custom Amount */}
                <div className="mb-8">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Ou digite outro valor
                  </label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 font-semibold">
                      R$
                    </span>
                    <input
                      type="number"
                      min="5"
                      placeholder="0,00"
                      value={customAmount}
                      onChange={(e) => {
                        setCustomAmount(e.target.value);
                        setSelectedAmount(null);
                      }}
                      className="w-full pl-12 pr-4 py-4 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 text-lg"
                    />
                  </div>
                </div>

                {/* Impact Message */}
                {finalAmount > 0 && (
                  <div className="bg-emerald-50 rounded-xl p-6 mb-8">
                    <p className="text-emerald-700">
                      Com <strong>R$ {finalAmount}</strong> voce ajuda a:
                    </p>
                    <ul className="mt-2 space-y-1 text-emerald-600 text-sm">
                      {finalAmount >= 10 && <li>- Fornecer material didatico para 1 aluno</li>}
                      {finalAmount >= 50 && <li>- Custear 1 semana de atividades educacionais</li>}
                      {finalAmount >= 100 && <li>- Financiar 1 mes de acompanhamento profissional</li>}
                      {finalAmount >= 250 && <li>- Apoiar a capacitacao de 1 participante</li>}
                    </ul>
                  </div>
                )}

                <Button
                  variant="primary"
                  size="lg"
                  className="w-full"
                  onClick={() => setStep(2)}
                  disabled={finalAmount < 5}
                >
                  Continuar
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </motion.div>
            )}

            {/* Step 2: Payment Method & Info */}
            {step === 2 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="p-8"
              >
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                  Dados para doacao
                </h2>

                <form onSubmit={handleSubmit}>
                  {/* Payment Method */}
                  <div className="mb-8">
                    <label className="block text-sm font-medium text-gray-700 mb-3">
                      Forma de pagamento
                    </label>
                    <div className="grid grid-cols-3 gap-4">
                      {[
                        { id: 'pix', label: 'PIX', icon: QrCode },
                        { id: 'credit-card', label: 'Cartao', icon: CreditCard },
                        { id: 'boleto', label: 'Boleto', icon: FileText },
                      ].map((method) => (
                        <button
                          key={method.id}
                          type="button"
                          onClick={() => setPaymentMethod(method.id as typeof paymentMethod)}
                          className={`flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all ${
                            paymentMethod === method.id
                              ? 'border-blue-600 bg-blue-50'
                              : 'border-gray-200 hover:border-gray-300'
                          }`}
                        >
                          <method.icon className={`w-6 h-6 ${
                            paymentMethod === method.id ? 'text-blue-600' : 'text-gray-500'
                          }`} />
                          <span className={`font-medium ${
                            paymentMethod === method.id ? 'text-blue-600' : 'text-gray-700'
                          }`}>
                            {method.label}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Donor Info */}
                  <div className="space-y-4 mb-8">
                    <Input
                      label="Nome completo"
                      placeholder="Seu nome"
                      value={donorInfo.name}
                      onChange={(e) => setDonorInfo({ ...donorInfo, name: e.target.value })}
                      required
                    />
                    <div className="grid sm:grid-cols-2 gap-4">
                      <Input
                        label="E-mail"
                        type="email"
                        placeholder="seu@email.com"
                        value={donorInfo.email}
                        onChange={(e) => setDonorInfo({ ...donorInfo, email: e.target.value })}
                        required
                      />
                      <Input
                        label="Telefone"
                        placeholder="(11) 99999-9999"
                        value={donorInfo.phone}
                        onChange={(e) => setDonorInfo({ ...donorInfo, phone: e.target.value })}
                      />
                    </div>
                    {paymentMethod !== 'pix' && (
                      <Input
                        label="CPF"
                        placeholder="000.000.000-00"
                        value={donorInfo.cpf}
                        onChange={(e) => setDonorInfo({ ...donorInfo, cpf: e.target.value })}
                        required
                      />
                    )}
                  </div>

                  {/* Summary */}
                  <div className="bg-gray-50 rounded-xl p-6 mb-8">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-gray-600">Valor</span>
                      <span className="font-semibold">R$ {finalAmount.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-gray-600">Frequencia</span>
                      <span className="font-semibold">
                        {frequency === 'monthly' ? 'Mensal' : 'Unica'}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Pagamento</span>
                      <span className="font-semibold">
                        {paymentMethod === 'pix' ? 'PIX' : paymentMethod === 'credit-card' ? 'Cartao' : 'Boleto'}
                      </span>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <Button
                      type="button"
                      variant="outline"
                      size="lg"
                      className="flex-1"
                      onClick={() => setStep(1)}
                    >
                      Voltar
                    </Button>
                    <Button
                      type="submit"
                      variant="primary"
                      size="lg"
                      className="flex-1"
                      isLoading={isLoading}
                    >
                      Doar R$ {finalAmount.toFixed(2)}
                    </Button>
                  </div>
                </form>
              </motion.div>
            )}

            {/* Step 3: Success */}
            {step === 3 && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-8 text-center"
              >
                <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Check className="w-10 h-10 text-emerald-600" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  Obrigado pela sua doacao!
                </h2>
                <p className="text-gray-600 mb-8 max-w-md mx-auto">
                  Sua generosidade faz toda a diferenca. Voce recebera um e-mail
                  com os detalhes da sua doacao e o comprovante.
                </p>

                {paymentMethod === 'pix' && (
                  <div className="bg-gray-50 rounded-xl p-6 mb-8">
                    <p className="text-gray-700 mb-4">
                      Escaneie o QR Code ou copie o codigo PIX:
                    </p>
                    <div className="w-48 h-48 bg-white border-2 border-dashed border-gray-300 rounded-xl mx-auto mb-4 flex items-center justify-center">
                      <QrCode className="w-12 h-12 text-gray-400" />
                    </div>
                    <Button variant="outline" size="md">
                      Copiar codigo PIX
                    </Button>
                  </div>
                )}

                <Button
                  variant="primary"
                  size="lg"
                  onClick={() => window.location.href = '/'}
                >
                  Voltar para o inicio
                </Button>
              </motion.div>
            )}
          </div>

          {/* Trust Badges */}
          <div className="mt-12 flex flex-wrap items-center justify-center gap-6 text-gray-500 text-sm">
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
              </svg>
              Pagamento seguro
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              Instituicao certificada
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
              </svg>
              100% do valor vai para a causa
            </div>
          </div>
        </Container>
      </main>
      <Footer />
    </>
  );
}

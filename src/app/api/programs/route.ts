import { NextRequest, NextResponse } from 'next/server';

// This would typically come from a database
const programs = [
  {
    id: '1',
    slug: 'educacao-inclusiva',
    title: 'Educacao Inclusiva',
    shortDescription: 'Programas educacionais adaptados para desenvolvimento cognitivo.',
    fullDescription: 'Nosso programa de Educacao Inclusiva oferece metodologias adaptadas que promovem o aprendizado de forma ludica e eficaz. Trabalhamos com alfabetizacao, matematica funcional, habilidades digitais e muito mais.',
    features: ['Alfabetizacao', 'Matematica funcional', 'Habilidades digitais', 'Leitura e escrita'],
    image: '/programs/educacao.jpg',
    schedule: 'Segunda a Sexta, 8h as 12h',
    vacancies: 20,
    enrolled: 15,
    category: 'education',
    isActive: true,
    createdAt: '2024-01-01',
  },
  {
    id: '2',
    slug: 'empregabilidade',
    title: 'Empregabilidade',
    shortDescription: 'Capacitacao profissional e insercao no mercado de trabalho.',
    fullDescription: 'O programa de Empregabilidade prepara nossos participantes para o mercado de trabalho, oferecendo capacitacao profissional, desenvolvimento de soft skills e conexao com empresas parceiras.',
    features: ['Qualificacao profissional', 'Soft skills', 'Parcerias empresariais', 'Acompanhamento pos-emprego'],
    image: '/programs/empregabilidade.jpg',
    schedule: 'Segunda a Sexta, 14h as 18h',
    vacancies: 15,
    enrolled: 12,
    category: 'professional',
    isActive: true,
    createdAt: '2024-01-01',
  },
  {
    id: '3',
    slug: 'inclusao-social',
    title: 'Inclusao Social',
    shortDescription: 'Atividades que promovem integracao social.',
    fullDescription: 'Atividades em grupo, eventos comunitarios e lazer adaptado que promovem a integracao social e o desenvolvimento de habilidades interpessoais.',
    features: ['Atividades em grupo', 'Eventos comunitarios', 'Lazer adaptado', 'Suporte familiar'],
    image: '/programs/inclusao.jpg',
    schedule: 'Sabados, 9h as 13h',
    vacancies: 30,
    enrolled: 25,
    category: 'social',
    isActive: true,
    createdAt: '2024-01-01',
  },
  {
    id: '4',
    slug: 'arte-cultura',
    title: 'Arte e Cultura',
    shortDescription: 'Expressao artistica como ferramenta de desenvolvimento.',
    fullDescription: 'A arte como forma de expressao e comunicacao. Oferecemos oficinas de artes plasticas, musica, danca e teatro.',
    features: ['Artes plasticas', 'Musica', 'Danca', 'Teatro'],
    image: '/programs/arte.jpg',
    schedule: 'Terca e Quinta, 14h as 17h',
    vacancies: 25,
    enrolled: 20,
    category: 'art',
    isActive: true,
    createdAt: '2024-01-01',
  },
];

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get('category');
  const slug = searchParams.get('slug');

  let filteredPrograms = programs.filter(p => p.isActive);

  if (category) {
    filteredPrograms = filteredPrograms.filter(p => p.category === category);
  }

  if (slug) {
    const program = filteredPrograms.find(p => p.slug === slug);
    if (program) {
      return NextResponse.json({ program });
    }
    return NextResponse.json({ error: 'Programa nao encontrado' }, { status: 404 });
  }

  return NextResponse.json({ programs: filteredPrograms });
}

// Program registration
export async function POST(request: NextRequest) {
  try {
    const data = await request.json();

    // Validate required fields
    if (!data.programId || !data.participant?.name || !data.participant?.email) {
      return NextResponse.json(
        { error: 'Dados obrigatorios nao preenchidos' },
        { status: 400 }
      );
    }

    // Here you would:
    // 1. Check program availability
    // 2. Save registration to database
    // 3. Send confirmation email
    // 4. Notify staff

    console.log('Program registration:', data);

    return NextResponse.json({
      success: true,
      message: 'Inscricao realizada com sucesso!',
      registrationId: `REG-${Date.now()}`,
    });
  } catch (error) {
    console.error('Error processing registration:', error);
    return NextResponse.json(
      { error: 'Erro ao processar inscricao' },
      { status: 500 }
    );
  }
}

export async function OPTIONS() {
  return new NextResponse(null, {
    status: 200,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    },
  });
}

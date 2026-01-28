import { NextRequest, NextResponse } from 'next/server';

interface NewsletterData {
  email: string;
}

export async function POST(request: NextRequest) {
  try {
    const data: NewsletterData = await request.json();

    // Validate email
    if (!data.email) {
      return NextResponse.json(
        { error: 'Email e obrigatorio' },
        { status: 400 }
      );
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
      return NextResponse.json(
        { error: 'Email invalido' },
        { status: 400 }
      );
    }

    // Here you would integrate with your email marketing service
    // Examples:
    // 1. Mailchimp
    // 2. ConvertKit
    // 3. SendinBlue (Brevo)
    // 4. HubSpot
    // 5. Your own database

    // Example: Mailchimp integration
    // const response = await fetch(
    //   `https://${process.env.MAILCHIMP_DC}.api.mailchimp.com/3.0/lists/${process.env.MAILCHIMP_LIST_ID}/members`,
    //   {
    //     method: 'POST',
    //     headers: {
    //       'Content-Type': 'application/json',
    //       'Authorization': `apikey ${process.env.MAILCHIMP_API_KEY}`,
    //     },
    //     body: JSON.stringify({
    //       email_address: data.email,
    //       status: 'subscribed',
    //     }),
    //   }
    // );

    console.log('Newsletter subscription:', data.email);

    return NextResponse.json(
      {
        success: true,
        message: 'Inscricao realizada com sucesso!'
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error processing newsletter subscription:', error);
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
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    },
  });
}

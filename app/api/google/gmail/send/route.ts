import { NextRequest, NextResponse } from 'next/server';

function makeRawEmail(to: string, from: string, subject: string, message: string): string {
  const utf8Subject = `=?utf-8?B?${Buffer.from(subject).toString('base64')}?=`;
  const emailLines = [
    `To: ${to}`,
    `From: ${from || 'me'}`,
    `Subject: ${utf8Subject}`,
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: 8bit',
    '',
    message
  ];
  const email = emailLines.join('\r\n');
  return Buffer.from(email)
    .toString('base64')
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '');
}

export async function POST(req: NextRequest) {
  try {
    const authHeader = req.headers.get('Authorization');
    const token = authHeader?.replace('Bearer ', '');
    const body = await req.json();
    const { to, subject, body: emailBody, fromEmail, accessToken } = body;

    const activeToken = token || accessToken;

    if (!to || !subject || !emailBody) {
      return NextResponse.json(
        { error: 'Paramètres manquants: to, subject, body sont requis.' },
        { status: 400 }
      );
    }

    if (!activeToken) {
      // Simulate real response with warning for unauthenticated dev mode
      return NextResponse.json({
        success: true,
        mock: true,
        message: 'Mode démonstration : Connectez votre compte Google dans Paramètres > Intégrations pour un envoi réel immédiat.',
        id: `mock-msg-${Date.now()}`
      });
    }

    const raw = makeRawEmail(to, fromEmail || 'me', subject, emailBody);

    const gmailRes = await fetch('https://gmail.googleapis.com/gmail/v1/users/me/messages/send', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${activeToken}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ raw })
    });

    if (!gmailRes.ok) {
      const errData = await gmailRes.json().catch(() => ({}));
      return NextResponse.json(
        { 
          error: errData?.error?.message || `Erreur API Gmail (${gmailRes.status})`,
          details: errData 
        },
        { status: gmailRes.status }
      );
    }

    const result = await gmailRes.json();
    return NextResponse.json({
      success: true,
      id: result.id,
      threadId: result.threadId
    });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Erreur serveur lors de l\'envoi Gmail' },
      { status: 500 }
    );
  }
}

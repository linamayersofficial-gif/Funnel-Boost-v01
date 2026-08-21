import { NextRequest, NextResponse } from 'next/server';

export async function GET(req: NextRequest) {
  const authHeader = req.headers.get('Authorization');
  const token = authHeader?.replace('Bearer ', '');

  if (!token) {
    return NextResponse.json({
      connected: false,
      message: 'Aucun token d\'authentification Google fourni.'
    });
  }

  try {
    // Validate token with Google tokeninfo endpoint
    const response = await fetch(`https://oauth2.googleapis.com/tokeninfo?access_token=${token}`);
    if (!response.ok) {
      return NextResponse.json({
        connected: false,
        valid: false,
        error: 'Token expiré ou invalide'
      }, { status: 401 });
    }

    const data = await response.json();
    return NextResponse.json({
      connected: true,
      valid: true,
      email: data.email,
      scope: data.scope,
      expiresIn: data.expires_in
    });
  } catch (error: any) {
    return NextResponse.json({
      connected: false,
      error: error.message || 'Erreur lors de la vérification du token'
    }, { status: 500 });
  }
}

import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { trigger, payload, automations } = body;

    if (!trigger || !payload) {
      return NextResponse.json({ error: 'Trigger et payload requis' }, { status: 400 });
    }

    // In Next.js server route, we acknowledge and report execution
    return NextResponse.json({
      success: true,
      trigger,
      timestamp: new Date().toISOString(),
      message: `Automatisations pour l'événement "${trigger}" enregistrées.`
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Erreur moteur d\'automatisation' }, { status: 500 });
  }
}

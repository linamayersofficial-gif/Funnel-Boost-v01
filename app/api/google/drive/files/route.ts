import { NextRequest, NextResponse } from 'next/server';

export async function GET(req: NextRequest) {
  try {
    const authHeader = req.headers.get('Authorization');
    const token = authHeader?.replace('Bearer ', '');
    const { searchParams } = new URL(req.url);
    const query = searchParams.get('q');
    const pageSize = searchParams.get('pageSize') || '30';

    if (!token) {
      // Return sample mock drive items if not connected so UI preview works smoothly
      return NextResponse.json({
        connected: false,
        files: [
          {
            id: 'sample-drive-file-1',
            name: 'Formation-E-commerce-Afrique-2026.pdf',
            mimeType: 'application/pdf',
            iconLink: 'https://ssl.gstatic.com/docs/doclist/images/icon_10_pdf_list.png',
            webViewLink: 'https://drive.google.com/file/d/sample-1/view',
            size: '15420000',
            modifiedTime: new Date().toISOString()
          },
          {
            id: 'sample-drive-file-2',
            name: 'Templates-Funnels-Prets-a-l-emploi.zip',
            mimeType: 'application/zip',
            iconLink: 'https://ssl.gstatic.com/docs/doclist/images/icon_9_archive_list.png',
            webViewLink: 'https://drive.google.com/file/d/sample-2/view',
            size: '48200000',
            modifiedTime: new Date(Date.now() - 86400000 * 2).toISOString()
          },
          {
            id: 'sample-drive-file-3',
            name: 'Checklist-Conversion-WhatsApp-VIP.docx',
            mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
            iconLink: 'https://ssl.gstatic.com/docs/doclist/images/icon_11_word_list.png',
            webViewLink: 'https://drive.google.com/file/d/sample-3/view',
            size: '2300000',
            modifiedTime: new Date(Date.now() - 86400000 * 5).toISOString()
          }
        ]
      });
    }

    const q = query 
      ? `trashed = false and name contains '${query.replace(/'/g, "\\'")}'` 
      : 'trashed = false';

    const fields = 'files(id, name, mimeType, thumbnailLink, iconLink, webViewLink, webContentLink, size, modifiedTime)';
    const url = `https://www.googleapis.com/drive/v3/files?q=${encodeURIComponent(q)}&pageSize=${pageSize}&fields=${encodeURIComponent(fields)}&orderBy=modifiedTime desc`;

    const res = await fetch(url, {
      headers: { Authorization: `Bearer ${token}` }
    });

    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      return NextResponse.json({ error: err?.error?.message || 'Erreur Google Drive' }, { status: res.status });
    }

    const data = await res.json();
    return NextResponse.json({
      connected: true,
      files: data.files || []
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Erreur serveur Drive' }, { status: 500 });
  }
}

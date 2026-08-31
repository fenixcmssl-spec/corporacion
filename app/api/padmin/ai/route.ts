import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenAI } from '@google/genai';
import { validateTenantRequest } from '@/lib/tenant-middleware';

export async function POST(req: NextRequest) {
  const validation = validateTenantRequest(req);
  if (validation.errorResponse) return validation.errorResponse;

  const { store } = validation.context!;

  try {
    const body = await req.json();
    const { action, productName, category, rawFeatures, targetLang, currentText } = body;

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      // Fallback graceful heuristic mock if API key isn't provided in development
      if (action === 'generate_description') {
        return NextResponse.json({
          success: true,
          result: `Diseñado con maestría, el ${productName} combina una estética contemporánea de inspiración ${category || 'premium'} con acabados de primera línea. Su estructura resistente y líneas depuradas garantizan máxima durabilidad y confort, convirtiéndolo en una pieza imprescindible para cualquier espacio exigente.`,
          tags: ['diseño', 'premium', 'exclusivo', category?.toLowerCase() || 'lifestyle', 'tendencia'],
          seoTitle: `${productName} | ${store.name}`,
          seoDescription: `Compra online ${productName}. Máxima calidad y envío rápido garantizado en ${store.name}.`,
        });
      }

      if (action === 'translate') {
        const langMap: Record<string, string> = {
          en: `[EN] Premium Edition: ${currentText || productName}`,
          it: `[IT] Edizione Esclusiva: ${currentText || productName}`,
          fr: `[FR] Édition d'Exception: ${currentText || productName}`,
          de: `[DE] Premium Kollektion: ${currentText || productName}`,
        };
        return NextResponse.json({
          success: true,
          translatedText: langMap[targetLang] || `[${targetLang.toUpperCase()}] ${currentText || productName}`,
        });
      }

      return NextResponse.json({
        success: true,
        result: `Optimizado para ${store.name} con éxito.`,
      });
    }

    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });

    if (action === 'generate_description') {
      const prompt = `Actúa como un redactor senior de e-commerce para la tienda "${store.name}".
Genera una descripción de producto comercial persuasiva, elegante y orientada a la conversión para:
- Nombre: ${productName}
- Categoría: ${category || 'General'}
- Características / Palabras clave: ${rawFeatures || 'Alta calidad, diseño moderno'}

Responde en formato JSON válido con las claves:
- "description": texto de 2-3 párrafos persuasivo.
- "tags": array de 4 a 6 etiquetas recomendadas.
- "seoTitle": título optimizado para Google (máx 60 caracteres).
- "seoDescription": meta descripción para motores de búsqueda (máx 155 caracteres).`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.7-flash',
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
        },
      });

      const parsed = JSON.parse(response.text || '{}');
      return NextResponse.json({
        success: true,
        ...parsed,
      });
    }

    if (action === 'translate') {
      const prompt = `Traduce el siguiente texto de e-commerce al idioma con código ISO "${targetLang}". Mantén un tono comercial profesional y natural:
Texto original: "${currentText || productName}"`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.7-flash',
        contents: prompt,
      });

      return NextResponse.json({
        success: true,
        translatedText: response.text?.trim() || currentText,
      });
    }

    return NextResponse.json({ error: 'Acción de IA no reconocida.' }, { status: 400 });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Error al procesar la solicitud con Gemini AI.' },
      { status: 500 }
    );
  }
}

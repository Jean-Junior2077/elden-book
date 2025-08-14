import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const sessionId = searchParams.get('session_id')

    if (!sessionId) {
      return NextResponse.json(
        { error: 'Session ID é obrigatório' },
        { status: 400 }
      )
    }

    // Em produção, você buscaria os dados do banco de dados
    // Por enquanto, vamos tentar recuperar do localStorage via query params
    const itemsParam = searchParams.get('items')
    
    let purchaseItems = []
    let totalAmount = 0

    if (itemsParam) {
      try {
        purchaseItems = JSON.parse(decodeURIComponent(itemsParam))
        totalAmount = purchaseItems.reduce((sum: number, item: any) => sum + (item.price * 100), 0)
      } catch (e) {
        console.error('Erro ao parsear itens:', e)
      }
    }

    // Se não conseguiu recuperar os itens, usar dados padrão (fallback)
    if (purchaseItems.length === 0) {
      purchaseItems = [
        {
          id: 1,
          title: "E-book de Demonstração",
          author: "Autor Demo",
          price: 29.90,
          cover: "/placeholder.svg?height=64&width=48&text=Demo",
          pages: 200
        }
      ]
      totalAmount = 2990 // R$ 29.90 em centavos
    }

    // Converter para formato esperado pela página de sucesso
    const lineItems = purchaseItems.map((item: any) => ({
      description: `E-book por ${item.author} - ${item.pages} páginas`,
      amount_total: Math.round(item.price * 100),
      price: {
        product: {
          name: item.title,
          description: `E-book por ${item.author} - ${item.pages} páginas`,
          images: [item.cover || '/placeholder.svg?height=64&width=48&text=E-book']
        }
      }
    }))

    const mockPurchaseData = {
      id: sessionId,
      amount_total: totalAmount,
      customer_email: 'cliente@exemplo.com',
      line_items: lineItems
    }

    return NextResponse.json(mockPurchaseData)
  } catch (error: any) {
    console.error('Erro ao buscar detalhes da compra:', error)
    return NextResponse.json(
      { error: 'Erro interno do servidor' },
      { status: 500 }
    )
  }
}

import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const { items, paymentMethod } = await request.json()

    if (!items || items.length === 0) {
      return NextResponse.json(
        { error: 'Nenhum item no carrinho' },
        { status: 400 }
      )
    }

    // Validar método de pagamento
    const allowed = ['card', 'pix', 'boleto', 'paypal']
    const pm = allowed.includes(paymentMethod) ? paymentMethod : 'card'

    // Validar estrutura dos itens
    const validItems = items.filter((item: any) => 
      item.id && item.title && (item.author !== undefined) && item.price && item.pages
    )

    if (validItems.length === 0) {
      return NextResponse.json(
        { error: 'Itens do carrinho inválidos' },
        { status: 400 }
      )
    }

    // Criar sessão com os dados reais do carrinho
    const sessionId = `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
    
    // Simular delay de processamento
    await new Promise(resolve => setTimeout(resolve, 800))

    // Armazenar dados da sessão (em produção seria no banco de dados)
    const sessionData = {
      sessionId,
      items: validItems,
      totalAmount: validItems.reduce((sum: number, item: any) => sum + item.price, 0),
      paymentMethod: pm,
      timestamp: new Date().toISOString()
    }

    // Em produção, você salvaria isso no banco de dados
    
    return NextResponse.json({ 
      sessionId,
      isDemo: true,
      message: 'Demonstração - Pagamento simulado com sucesso!',
      paymentMethod: pm,
      sessionData
    })
  } catch (error: any) {
    console.error('Erro ao criar sessão de checkout:', error)
    return NextResponse.json(
      { error: 'Erro interno do servidor. Tente novamente.' },
      { status: 500 }
    )
  }
}

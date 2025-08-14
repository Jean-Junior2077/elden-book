"use client"

import { useEffect, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import { CheckCircle, Download, Mail, ArrowLeft, Gift, CreditCard, QrCode, Barcode, Wallet } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Alert, AlertDescription } from '@/components/ui/alert'
import Link from 'next/link'

interface PurchaseDetails {
  id: string
  amount_total: number
  customer_email: string
  line_items: Array<{
    description: string
    amount_total: number
    price: {
      product: {
        name: string
        description: string
        images: string[]
      }
    }
  }>
}

type PaymentMethod = "card" | "pix" | "boleto" | "paypal"

const pmMap: Record<PaymentMethod, { label: string; Icon: any }> = {
  card: { label: "Cartão de crédito", Icon: CreditCard },
  pix: { label: "Pix", Icon: QrCode },
  boleto: { label: "Boleto bancário", Icon: Barcode },
  paypal: { label: "PayPal", Icon: Wallet },
}

export default function SuccessPage() {
  const searchParams = useSearchParams()
  const sessionId = searchParams.get('session_id')
  const itemsParam = searchParams.get('items')
  const pmParam = (searchParams.get('pm') as PaymentMethod) || 'card'
  const [purchaseDetails, setPurchaseDetails] = useState<PurchaseDetails | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (sessionId) {
      fetchPurchaseDetails(sessionId, itemsParam)
    }
  }, [sessionId, itemsParam])

  const fetchPurchaseDetails = async (sessionId: string, itemsParam: string | null) => {
    try {
      let url = `/api/purchase-details?session_id=${sessionId}`
      if (itemsParam) url += `&items=${itemsParam}`
      const response = await fetch(url)
      const data = await response.json()
      setPurchaseDetails(data)
    } catch (error) {
      console.error('Erro ao buscar detalhes da compra:', error)
      if (itemsParam) {
        try {
          const items = JSON.parse(decodeURIComponent(itemsParam))
          const fallbackData: PurchaseDetails = {
            id: sessionId!,
            amount_total: items.reduce((sum: number, item: any) => sum + (item.price * 100), 0),
            customer_email: 'cliente@exemplo.com',
            line_items: items.map((item: any) => ({
              description: `E-book por ${item.author || "Autor"} - ${item.pages} páginas`,
              amount_total: Math.round(item.price * 100),
              price: {
                product: {
                  name: item.title,
                  description: `E-book por ${item.author || "Autor"} - ${item.pages} páginas`,
                  images: [item.cover || '/placeholder.svg?height=64&width=48&text=E-book']
                }
              }
            }))
          }
          setPurchaseDetails(fallbackData)
        } catch (parseError) {
          console.error('Erro ao fazer parse dos itens:', parseError)
        }
      }
    } finally {
      setLoading(false)
    }
  }

  const handleDownload = (bookTitle: string) => {
    const link = document.createElement('a')
    link.href = `data:text/plain;charset=utf-8,${encodeURIComponent(`E-book: ${bookTitle}

Este é um arquivo de demonstração.
Em um ambiente real, este seria o arquivo PDF do e-book.

Obrigado pela sua compra!

- Equipe Elden Book`)}`
    link.download = `${bookTitle.toLowerCase().replace(/\s+/g, '-')}.txt`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    
    const toast = document.createElement('div')
    toast.innerHTML = `✓ Download de "${bookTitle}" iniciado!`
    toast.className = 'fixed top-4 right-4 bg-green-600 text-white px-4 py-2 rounded-lg z-50 max-w-sm'
    document.body.appendChild(toast)
    setTimeout(() => {
      if (document.body.contains(toast)) {
        document.body.removeChild(toast)
      }
    }, 3000)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Processando sua compra...</p>
        </div>
      </div>
    )
  }

  const pmMeta = pmMap[pmParam as PaymentMethod] || pmMap.card

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50">
      {/* Demo Alert */}
      <div className="bg-green-50 border-b border-green-200">
        <div className="max-w-4xl mx-auto px-4 py-3">
          <Alert className="border-green-300 bg-green-50">
            <Gift className="h-4 w-4" />
            <AlertDescription>
              <strong>Demonstração Concluída:</strong> Esta é uma simulação de compra bem-sucedida. Em produção, você receberia os e-books reais.
            </AlertDescription>
          </Alert>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-16">
        <div className="text-center mb-8">
          <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Compra Realizada com Sucesso!
          </h1>
          <p className="text-xl text-gray-600">
            Obrigado pela sua compra. Seus e-books estão prontos para download.
          </p>
        </div>

        {purchaseDetails && (
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span className="flex items-center">
                  <Mail className="h-5 w-5 mr-2" />
                  Detalhes da Compra (Demonstração)
                </span>
                <span className="inline-flex items-center gap-2 text-sm font-medium px-3 py-1 rounded-full bg-purple-100 text-purple-700">
                  <pmMeta.Icon className="h-4 w-4" />
                  {pmMeta.label}
                </span>
              </CardTitle>
              <CardDescription>
                ID da Transação: {purchaseDetails.id}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div>
                  <p className="text-sm text-gray-600">E-mail:</p>
                  <p className="font-medium">{purchaseDetails.customer_email}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Total Pago:</p>
                  <p className="font-medium text-green-600">
                    R$ {(purchaseDetails.amount_total / 100).toFixed(2)}
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="font-semibold text-lg">Seus E-books ({purchaseDetails.line_items.length}):</h3>
                {purchaseDetails.line_items.map((item, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-4">
                      <img
                        src={item.price.product.images[0] || '/placeholder.svg?height=64&width=48&text=E-book'}
                        alt={item.price.product.name}
                        className="w-12 h-16 object-cover rounded"
                      />
                      <div>
                        <h4 className="font-medium">{item.price.product.name}</h4>
                        <p className="text-sm text-gray-600">{item.price.product.description}</p>
                        <p className="text-sm font-semibold text-purple-600">
                          R$ {(item.amount_total / 100).toFixed(2)}
                        </p>
                      </div>
                    </div>
                    <Button
                      onClick={() => handleDownload(item.price.product.name)}
                      className="bg-purple-600 hover:bg-purple-700"
                    >
                      <Download className="h-4 w-4 mr-2" />
                      Baixar (Demo)
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-8">
          <h3 className="font-semibold text-blue-900 mb-2">Informações da Demonstração:</h3>
          <ul className="text-blue-800 space-y-1 text-sm">
            <li>• Esta é uma demonstração - nenhum pagamento real foi processado</li>
            <li>• Os downloads são arquivos de texto simulados</li>
            <li>• Em produção, você receberia e-books em PDF, EPUB e MOBI</li>
            <li>• O sistema enviaria um e-mail de confirmação com os links</li>
            <li>• Método de pagamento escolhido: {pmMeta.label}</li>
          </ul>
        </div>

        <div className="text-center">
          <Link href="/">
            <Button variant="outline" className="mr-4">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Voltar à Loja
            </Button>
          </Link>
          <Button className="bg-purple-600 hover:bg-purple-700">
            <Mail className="h-4 w-4 mr-2" />
            Suporte
          </Button>
        </div>
      </div>
    </div>
  )
}

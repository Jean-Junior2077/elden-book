"use client"

import { useState } from "react"
import { ShoppingCart, Star, BookOpen, Users, Award, CreditCard } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import Link from "next/link"
import { FeaturedReviews } from "@/components/featured-reviews"
import { PaymentMethodSelector, type PaymentMethod } from "@/components/payment-method-selector"

interface EBook {
  id: number
  title: string
  author: string
  price: number
  originalPrice?: number
  rating: number
  reviews: number
  cover: string
  description: string
  pages: number
  category: string
}

interface CartItem extends EBook {
  cartId: string // ID único para o item no carrinho
}

const ebooks: EBook[] = [
  {
    id: 1,
    title: "Alimentação Funcional: Coma de Forma Inteligente e Transforme sua Saúde",
    author: "",
    price: 12.0,
    rating: 4.9,
    reviews: 234,
    cover: "/functional-nutrition-book-cover.png",
    description: "Descubra como a alimentação funcional pode transformar sua saúde e prevenir doenças",
    pages: 180,
    category: "Saúde",
  },
]

// Função para simular redirecionamento com método de pagamento
const simulateCheckoutRedirect = (sessionId: string, cartItems: CartItem[], method: PaymentMethod) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const itemsData = encodeURIComponent(
        JSON.stringify(
          cartItems.map((item) => ({
            id: item.id,
            title: item.title,
            author: item.author,
            price: item.price,
            cover: item.cover,
            pages: item.pages,
          })),
        ),
      )
      window.location.href = `/success?session_id=${sessionId}&items=${itemsData}&pm=${method}`
      resolve({ error: null })
    }, 1200)
  })
}

export default function EBookStore() {
  const [cart, setCart] = useState<CartItem[]>([])
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [isProcessing, setIsProcessing] = useState(false)
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("card")

  const addToCart = (ebook: EBook) => {
    const existingItem = cart.find((item) => item.id === ebook.id)
    if (existingItem) {
      alert("Este e-book já está no seu carrinho!")
      return
    }

    const cartItem: CartItem = {
      ...ebook,
      cartId: `${ebook.id}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    }
    setCart((prevCart) => [...prevCart, cartItem])

    const toast = document.createElement("div")
    toast.innerHTML = `✓ ${ebook.title} adicionado ao carrinho!`
    toast.className = "fixed top-4 right-4 bg-green-600 text-white px-4 py-2 rounded-lg z-50 max-w-sm"
    document.body.appendChild(toast)
    setTimeout(() => {
      if (document.body.contains(toast)) document.body.removeChild(toast)
    }, 3000)
  }

  const removeFromCart = (cartId: string) => {
    setCart((prevCart) => prevCart.filter((item) => item.cartId !== cartId))
  }

  const clearCart = () => {
    setCart([])
  }

  const totalPrice = cart.reduce((sum, item) => sum + item.price, 0)
  const totalItems = cart.length

  const handleCheckout = async () => {
    try {
      if (cart.length === 0) {
        alert("Seu carrinho está vazio!")
        return
      }
      setIsProcessing(true)

      const itemsForCheckout = cart.map((item) => ({
        id: item.id,
        title: item.title,
        author: item.author,
        price: item.price,
        cover: item.cover,
        pages: item.pages,
        category: item.category,
      }))

      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: itemsForCheckout,
          paymentMethod,
        }),
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || "Erro ao processar checkout")
      }

      const { sessionId, isDemo } = await response.json()

      if (isDemo) {
        const currentCartItems = [...cart]
        clearCart()
        setIsCartOpen(false)
        await simulateCheckoutRedirect(sessionId, currentCartItems, paymentMethod)
      }
    } catch (error: any) {
      console.error("Erro ao processar checkout:", error)
      alert("Erro ao processar checkout: " + error.message)
    } finally {
      setIsProcessing(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50">
      {/* Demo Alert */}
      <div className="bg-yellow-50 border-b border-yellow-200">
        <div className="max-w-7xl mx-auto px-4 py-3">
          <Alert className="border-yellow-300 bg-yellow-50">
            <CreditCard className="h-4 w-4" />
            <AlertDescription>
              <strong>Modo Demonstração:</strong> Este é um site de demonstração. O pagamento é simulado e nenhuma
              cobrança real será feita.
            </AlertDescription>
          </Alert>
        </div>
      </div>

      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <BookOpen className="h-8 w-8 text-purple-600" />
              <span className="text-2xl font-bold text-gray-900">Elden Book</span>
              <Badge variant="secondary" className="ml-2">
                DEMO
              </Badge>
            </div>
            <Button variant="outline" onClick={() => setIsCartOpen(!isCartOpen)} className="relative">
              <ShoppingCart className="h-4 w-4 mr-2" />
              Carrinho ({totalItems})
              {totalItems > 0 && <Badge className="absolute -top-2 -right-2 bg-purple-600">{totalItems}</Badge>}
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Transforme seu conhecimento em
            <span className="text-purple-600"> sucesso</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Descubra nossa coleção exclusiva de e-books escritos por especialistas. Conhecimento de qualidade para
            impulsionar sua carreira e negócios.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <div className="flex items-center space-x-2 text-gray-600">
              <Users className="h-5 w-5" />
              <span>Mais de 10.000 leitores satisfeitos</span>
            </div>
            <div className="flex items-center space-x-2 text-gray-600">
              <Award className="h-5 w-5" />
              <span>Conteúdo premium garantido</span>
            </div>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
            Transforme sua Saúde com Alimentação Funcional
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {ebooks.map((ebook) => {
              const isInCart = cart.some((item) => item.id === ebook.id)

              return (
                <Card key={ebook.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                  <Link href={`/ebook/${ebook.id}`}>
                    <div className="aspect-[3/4] relative cursor-pointer">
                      <img
                        src={ebook.cover || "/placeholder.svg"}
                        alt={ebook.title}
                        className="w-full h-full object-cover"
                      />
                      {isInCart && <Badge className="absolute top-2 left-2 bg-green-500">No Carrinho</Badge>}
                    </div>
                  </Link>
                  <CardHeader className="pb-2">
                    <Badge variant="secondary" className="w-fit mb-2">
                      {ebook.category}
                    </Badge>
                    <Link href={`/ebook/${ebook.id}`}>
                      <CardTitle className="text-lg line-clamp-2 hover:text-purple-600 cursor-pointer">
                        {ebook.title}
                      </CardTitle>
                    </Link>
                    {ebook.author && <CardDescription>por {ebook.author}</CardDescription>}
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center mb-2">
                      <div className="flex items-center">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`h-4 w-4 ${
                              i < Math.floor(ebook.rating) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-sm text-gray-600 ml-2">
                        {ebook.rating} ({ebook.reviews} avaliações)
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 mb-3 line-clamp-2">{ebook.description}</p>
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-2">
                        <span className="text-2xl font-bold text-purple-600">R$ {ebook.price.toFixed(2)}</span>
                      </div>
                      <span className="text-sm text-gray-500">{ebook.pages} páginas</span>
                    </div>
                    <Button
                      onClick={() => addToCart(ebook)}
                      className={`w-full ${
                        isInCart ? "bg-green-600 hover:bg-green-700" : "bg-purple-600 hover:bg-purple-700"
                      }`}
                      disabled={isInCart}
                    >
                      {isInCart ? (
                        <>✓ No Carrinho</>
                      ) : (
                        <>
                          <ShoppingCart className="h-4 w-4 mr-2" />
                          Adicionar ao Carrinho
                        </>
                      )}
                    </Button>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Featured Reviews */}
      <FeaturedReviews />

      {/* Cart Sidebar */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          <div className="absolute inset-0 bg-black bg-opacity-50" onClick={() => setIsCartOpen(false)} />
          <div className="absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-xl">
            <div className="flex flex-col h-full">
              <div className="flex items-center justify-between p-4 border-b">
                <h2 className="text-lg font-semibold">Carrinho de Compras</h2>
                <div className="flex items-center space-x-2">
                  {cart.length > 0 && (
                    <Button variant="ghost" size="sm" onClick={clearCart} className="text-red-600 hover:text-red-700">
                      Limpar
                    </Button>
                  )}
                  <Button variant="ghost" onClick={() => setIsCartOpen(false)}>
                    ✕
                  </Button>
                </div>
              </div>
              <div className="flex-1 overflow-y-auto p-4">
                {cart.length === 0 ? (
                  <div className="text-center mt-8">
                    <ShoppingCart className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                    <p className="text-gray-500">Seu carrinho está vazio</p>
                    <p className="text-sm text-gray-400 mt-2">Adicione alguns e-books para começar</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {cart.map((item) => (
                      <div key={item.cartId} className="flex items-center space-x-3 p-3 border rounded-lg">
                        <img
                          src={item.cover || "/placeholder.svg"}
                          alt={item.title}
                          className="w-12 h-16 object-cover rounded"
                        />
                        <div className="flex-1">
                          <h3 className="font-medium text-sm line-clamp-2">{item.title}</h3>
                          {item.author && <p className="text-xs text-gray-500 mb-1">por {item.author}</p>}
                          <p className="text-purple-600 font-semibold">R$ {item.price.toFixed(2)}</p>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => removeFromCart(item.cartId)}
                          className="text-red-600 hover:text-red-700"
                        >
                          ✕
                        </Button>
                      </div>
                    ))}
                  </div>
                )}
                {cart.length > 0 && (
                  <div className="mt-4">
                    {/* Compact payment selector inside scrollable area */}
                    <PaymentMethodSelector value={paymentMethod} onChange={setPaymentMethod} size="sm" />
                    <div className="my-4 h-px bg-gray-200" />
                  </div>
                )}
              </div>
              {cart.length > 0 && (
                <div className="border-t p-4 space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>
                        Subtotal ({totalItems} {totalItems === 1 ? "item" : "itens"}):
                      </span>
                      <span>R$ {totalPrice.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-sm text-green-600">
                      <span>Desconto:</span>
                      <span>R$ 0,00</span>
                    </div>
                    <div className="border-t pt-2">
                      <div className="flex justify-between items-center">
                        <span className="text-lg font-semibold">Total:</span>
                        <span className="text-2xl font-bold text-purple-600">R$ {totalPrice.toFixed(2)}</span>
                      </div>
                    </div>
                  </div>

                  <Button
                    className="w-full bg-purple-600 hover:bg-purple-700"
                    onClick={handleCheckout}
                    disabled={isProcessing}
                  >
                    {isProcessing ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                        Processando...
                      </>
                    ) : (
                      <>
                        <CreditCard className="h-4 w-4 mr-2" />
                        Finalizar Compra (DEMO)
                      </>
                    )}
                  </Button>
                  <p className="text-xs text-gray-500 text-center">Pagamento seguro e download instantâneo</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <BookOpen className="h-8 w-8 text-purple-400" />
                <span className="text-2xl font-bold">Elden Book</span>
              </div>
              <p className="text-gray-400">Sua fonte confiável de conhecimento digital premium.</p>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Categorias</h3>
              <ul className="space-y-2 text-gray-400">
                <li>Nutrição</li>
                <li>Saúde</li>
                <li>Bem-estar</li>
                <li>Alimentação</li>
                <li>Vida Saudável</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Suporte</h3>
              <ul className="space-y-2 text-gray-400">
                <li>Central de Ajuda</li>
                <li>Contato</li>
                <li>FAQ</li>
                <li>Política de Privacidade</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Contato</h3>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <a
                    href="mailto:jvblisinhas1@gmail.com"
                    className="text-purple-300 hover:text-white underline underline-offset-4"
                  >
                    jvblisinhas1@gmail.com
                  </a>
                </li>
                <li>(11) 99999-9999</li>
                <li>São Paulo, SP</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Elden Book. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

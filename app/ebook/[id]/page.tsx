"use client"

import { useState } from "react"
import { useParams } from "next/navigation"
import { ArrowLeft, ShoppingCart, Star, Download, BookOpen, Clock, User } from 'lucide-react'
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ReviewsSection } from "@/components/reviews-section"
import Link from "next/link"

interface Review {
  id: number
  userName: string
  userAvatar?: string
  rating: number
  title: string
  comment: string
  date: string
  helpful: number
  verified: boolean
}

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
  fullDescription?: string
  tableOfContents?: string[]
  userReviews?: Review[]
}

interface CartItem extends EBook {
  cartId: string
}

const ebooks: EBook[] = [
  {
    id: 1,
    title: "Alimentação Funcional: Coma de Forma Inteligente e Transforme sua Saúde",
    author: "",
    price: 12.00,
    rating: 4.9,
    reviews: 234,
    cover: "/functional-nutrition-book-cover.png",
    description: "Descubra como a alimentação funcional pode transformar sua saúde e prevenir doenças",
    pages: 180,
    category: "Saúde",
    fullDescription: `Vivemos em uma era em que o acesso à comida é mais fácil do que nunca e paradoxalmente, nunca estivemos tão doentes. Diabetes, obesidade, ansiedade, cansaço crônico e doenças autoimunes estão se tornando comuns em todas as faixas etárias.

Neste material, você vai descobrir como a alimentação funcional pode ser uma ferramenta poderosa para transformar sua saúde. Mais do que uma dieta da moda, ela é uma abordagem inteligente e consciente, que valoriza o alimento como fonte de cura, energia e equilíbrio.

A alimentação funcional é um conceito que vai além do simples "comer para saciar a fome". Ela propõe que o alimento deve ter uma função no organismo além da nutrição básica - como prevenir doenças, melhorar a saúde e até auxiliar no tratamento de condições crônicas.`,
    tableOfContents: [
      "O que é Alimentação Funcional?",
      "Exemplos Práticos de Alimentos Funcionais",
      "Como Montar uma Rotina Funcional",
      "Alimentação Funcional e Prevenção de Doenças",
      "Saúde Mental e Doenças Cardiovasculares",
      "Plano de 7 Dias com Alimentação Funcional",
      "Mitos e Verdades sobre Alimentação Funcional"
    ],
    userReviews: [
      {
        id: 1,
        userName: "Juliana Santos",
        rating: 5,
        title: "Mudou minha vida!",
        comment: "Nunca pensei que a alimentação pudesse ter tanto impacto na minha saúde. Seguindo as dicas do e-book, me sinto muito mais disposta e saudável.",
        date: "2024-01-20",
        helpful: 23,
        verified: true
      },
      {
        id: 2,
        userName: "Roberto Silva",
        rating: 5,
        title: "Conteúdo científico e prático",
        comment: "Excelente base científica combinada com aplicação prática. O plano de 7 dias é fantástico!",
        date: "2024-01-18",
        helpful: 18,
        verified: true
      },
      {
        id: 3,
        userName: "Fernanda Costa",
        rating: 4,
        title: "Muito informativo",
        comment: "Aprendi muito sobre alimentos funcionais. Algumas receitas poderiam ser mais detalhadas, mas no geral é excelente.",
        date: "2024-01-15",
        helpful: 11,
        verified: true
      },
      {
        id: 4,
        userName: "Pedro Oliveira",
        rating: 5,
        title: "Recomendo para todos",
        comment: "Este e-book deveria ser leitura obrigatória. Informações valiosas sobre como se alimentar de forma inteligente.",
        date: "2024-01-12",
        helpful: 16,
        verified: true
      },
      {
        id: 5,
        userName: "Carla Mendes",
        rating: 5,
        title: "Transformação real",
        comment: "Consegui reduzir significativamente minha ansiedade apenas mudando minha alimentação. Incrível!",
        date: "2024-01-10",
        helpful: 20,
        verified: true
      }
    ]
  }
]

export default function EBookDetailPage() {
  const params = useParams()
  const id = parseInt(params.id as string)
  const ebook = ebooks.find(book => book.id === id)
  const [isAddedToCart, setIsAddedToCart] = useState(false)

  if (!ebook) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">E-book não encontrado</h1>
          <Link href="/">
            <Button>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Voltar à Loja
            </Button>
          </Link>
        </div>
      </div>
    )
  }

  const handleAddToCart = () => {
    const isAlreadyInCart = Math.random() < 0.1
    if (isAlreadyInCart) {
      alert('Este e-book já está no seu carrinho!')
      return
    }

    setIsAddedToCart(true)

    const toast = document.createElement('div')
    toast.innerHTML = `✓ ${ebook.title} adicionado ao carrinho!`
    toast.className = 'fixed top-4 right-4 bg-green-600 text-white px-4 py-2 rounded-lg z-50 max-w-sm'
    document.body.appendChild(toast)

    setTimeout(() => {
      setIsAddedToCart(false)
      if (document.body.contains(toast)) {
        document.body.removeChild(toast)
      }
    }, 2000)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center h-16">
            <Link href="/">
              <Button variant="ghost" className="mr-4">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Voltar
              </Button>
            </Link>
            <div className="flex items-center space-x-2">
              <BookOpen className="h-8 w-8 text-purple-600" />
              <span className="text-2xl font-bold text-gray-900">Elden Book</span>
              <Badge variant="secondary" className="ml-2">DEMO</Badge>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Imagem do E-book */}
          <div className="flex justify-center">
            <div className="relative">
              <img
                src={ebook.cover || "/placeholder.svg"}
                alt={ebook.title}
                className="w-80 h-auto rounded-lg shadow-2xl"
              />
            </div>
          </div>

        {/* Informações do E-book */}
          <div className="space-y-6">
            <div>
              <Badge variant="secondary" className="mb-3">
                {ebook.category}
              </Badge>
              <h1 className="text-3xl font-bold text-gray-900 mb-4">
                {ebook.title}
              </h1>
              <div className="flex items-center space-x-4 mb-4">
                <div className="flex items-center">
                  <BookOpen className="h-4 w-4 text-gray-500 mr-1" />
                  <span className="text-gray-700">{ebook.pages} páginas</span>
                </div>
                <div className="flex items-center">
                  <Clock className="h-4 w-4 text-gray-500 mr-1" />
                  <span className="text-gray-700">~3h de leitura</span>
                </div>
              </div>
              
              <div className="flex items-center mb-6">
                <div className="flex items-center mr-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`h-5 w-5 ${
                        i < Math.floor(ebook.rating)
                          ? "fill-yellow-400 text-yellow-400"
                          : "text-gray-300"
                      }`}
                    />
                  ))}
                </div>
                <span className="text-lg font-medium text-gray-700">
                  {ebook.rating} ({ebook.reviews} avaliações)
                </span>
              </div>
            </div>

            {/* Preço e Compra */}
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-center mb-4">
                  <span className="text-4xl font-bold text-purple-600">
                    R$ {ebook.price.toFixed(2)}
                  </span>
                </div>
                
                <Button
                  onClick={handleAddToCart}
                  className="w-full bg-purple-600 hover:bg-purple-700 text-lg py-3"
                  disabled={isAddedToCart}
                >
                  {isAddedToCart ? (
                    <>✓ Adicionado ao Carrinho</>
                  ) : (
                    <>
                      <ShoppingCart className="h-5 w-5 mr-2" />
                      Adicionar ao Carrinho
                    </>
                  )}
                </Button>
                
                <div className="mt-4 text-center text-sm text-gray-600">
                  <div className="flex items-center justify-center space-x-4">
                    <span>✓ Download instantâneo</span>
                    <span>✓ Formatos PDF, EPUB, MOBI</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Tabs com Conteúdo */}
        <Tabs defaultValue="description" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="description">Descrição</TabsTrigger>
            <TabsTrigger value="contents">Conteúdo</TabsTrigger>
            <TabsTrigger value="reviews">Avaliações ({ebook.userReviews?.length || 0})</TabsTrigger>
          </TabsList>
          
          <TabsContent value="description" className="mt-8">
            <Card>
              <CardHeader>
                <CardTitle>Sobre este E-book</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="prose prose-gray max-w-none">
                  {ebook.fullDescription?.split('\n\n').map((paragraph, index) => (
                    <p key={index} className="mb-4 text-gray-700 leading-relaxed">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="contents" className="mt-8">
            <Card>
              <CardHeader>
                <CardTitle>Conteúdo do E-book</CardTitle>
                <CardDescription>
                  O que você vai aprender
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {ebook.tableOfContents?.map((chapter, index) => (
                    <li key={index} className="flex items-start">
                      <span className="flex-shrink-0 w-8 h-8 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center text-sm font-medium mr-4 mt-0.5">
                        {index + 1}
                      </span>
                      <span className="text-gray-700 text-lg">{chapter}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="reviews" className="mt-8">
            <ReviewsSection
              ebookId={ebook.id}
              reviews={ebook.userReviews || []}
              averageRating={ebook.rating}
              totalReviews={ebook.reviews}
            />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}

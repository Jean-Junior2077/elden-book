"use client"

import { Star, Quote } from 'lucide-react'
import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

interface FeaturedReview {
  userName: string
  rating: number
  comment: string
  ebookTitle: string
}

const featuredReviews: FeaturedReview[] = [
  {
    userName: "Juliana Santos",
    rating: 5,
    comment: "Nunca pensei que a alimentação pudesse ter tanto impacto na minha saúde. Me sinto muito mais disposta!",
    ebookTitle: "Alimentação Funcional"
  },
  {
    userName: "Roberto Silva",
    rating: 5,
    comment: "Excelente base científica combinada com aplicação prática. O plano de 7 dias é fantástico!",
    ebookTitle: "Alimentação Funcional"
  },
  {
    userName: "Carla Mendes",
    rating: 5,
    comment: "Consegui reduzir significativamente minha ansiedade apenas mudando minha alimentação. Incrível!",
    ebookTitle: "Alimentação Funcional"
  }
]

export function FeaturedReviews() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            O que nossos leitores dizem sobre "Alimentação Funcional"
          </h2>
          <p className="text-xl text-gray-600">
            Avaliações reais de quem já transformou sua vida com nosso e-book de Alimentação Funcional
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuredReviews.map((review, index) => (
            <Card key={index} className="relative">
              <CardContent className="pt-6">
                <Quote className="h-8 w-8 text-purple-200 mb-4" />
                <div className="flex items-center mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`h-4 w-4 ${
                        i < review.rating
                          ? "fill-yellow-400 text-yellow-400"
                          : "text-gray-300"
                      }`}
                    />
                  ))}
                </div>
                <p className="text-gray-700 mb-4 italic">
                  "{review.comment}"
                </p>
                <div className="flex items-center">
                  <Avatar className="h-10 w-10 mr-3">
                    <AvatarFallback>
                      {review.userName.split(' ').map(n => n[0]).join('').toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold text-gray-900">{review.userName}</p>
                    <p className="text-sm text-gray-600">{review.ebookTitle}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

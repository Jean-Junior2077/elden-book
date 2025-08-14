"use client"

import { useState } from "react"
import { Star, ThumbsUp, MessageCircle, User } from 'lucide-react'
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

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

interface ReviewsSectionProps {
  ebookId: number
  reviews: Review[]
  averageRating: number
  totalReviews: number
}

export function ReviewsSection({ ebookId, reviews, averageRating, totalReviews }: ReviewsSectionProps) {
  const [showReviewForm, setShowReviewForm] = useState(false)
  const [newReview, setNewReview] = useState({
    rating: 0,
    title: '',
    comment: '',
    userName: ''
  })
  const [sortBy, setSortBy] = useState<'recent' | 'helpful' | 'rating'>('recent')

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault()
    if (newReview.rating === 0 || !newReview.title || !newReview.comment || !newReview.userName) {
      alert('Por favor, preencha todos os campos e selecione uma avaliação.')
      return
    }
    
    // Simular envio da avaliação
    alert('Avaliação enviada com sucesso! Ela será analisada e publicada em breve.')
    setShowReviewForm(false)
    setNewReview({ rating: 0, title: '', comment: '', userName: '' })
  }

  const sortedReviews = [...reviews].sort((a, b) => {
    switch (sortBy) {
      case 'helpful':
        return b.helpful - a.helpful
      case 'rating':
        return b.rating - a.rating
      case 'recent':
      default:
        return new Date(b.date).getTime() - new Date(a.date).getTime()
    }
  })

  const ratingDistribution = [5, 4, 3, 2, 1].map(rating => ({
    rating,
    count: reviews.filter(r => r.rating === rating).length,
    percentage: (reviews.filter(r => r.rating === rating).length / reviews.length) * 100
  }))

  return (
    <div className="space-y-8">
      {/* Resumo das Avaliações */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <MessageCircle className="h-5 w-5 mr-2" />
            Avaliações dos Leitores
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Média Geral */}
            <div className="text-center">
              <div className="text-4xl font-bold text-purple-600 mb-2">
                {averageRating.toFixed(1)}
              </div>
              <div className="flex items-center justify-center mb-2">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`h-5 w-5 ${
                      i < Math.floor(averageRating)
                        ? "fill-yellow-400 text-yellow-400"
                        : "text-gray-300"
                    }`}
                  />
                ))}
              </div>
              <p className="text-gray-600">{totalReviews} avaliações</p>
            </div>

            {/* Distribuição das Avaliações */}
            <div className="space-y-2">
              {ratingDistribution.map(({ rating, count, percentage }) => (
                <div key={rating} className="flex items-center space-x-2">
                  <span className="text-sm w-8">{rating}★</span>
                  <div className="flex-1 bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-yellow-400 h-2 rounded-full"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                  <span className="text-sm text-gray-600 w-8">{count}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 flex flex-col sm:flex-row gap-4">
            <Button
              onClick={() => setShowReviewForm(!showReviewForm)}
              className="bg-purple-600 hover:bg-purple-700"
            >
              <Star className="h-4 w-4 mr-2" />
              Escrever Avaliação
            </Button>
            
            <div className="flex items-center space-x-2">
              <Label htmlFor="sort">Ordenar por:</Label>
              <select
                id="sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="border rounded px-3 py-1 text-sm"
              >
                <option value="recent">Mais Recentes</option>
                <option value="helpful">Mais Úteis</option>
                <option value="rating">Maior Avaliação</option>
              </select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Formulário de Nova Avaliação */}
      {showReviewForm && (
        <Card>
          <CardHeader>
            <CardTitle>Escreva sua Avaliação</CardTitle>
            <CardDescription>
              Compartilhe sua experiência com outros leitores
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmitReview} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="userName">Seu Nome</Label>
                  <Input
                    id="userName"
                    value={newReview.userName}
                    onChange={(e) => setNewReview({ ...newReview, userName: e.target.value })}
                    placeholder="Digite seu nome"
                  />
                </div>
                
                <div>
                  <Label>Sua Avaliação</Label>
                  <div className="flex items-center space-x-1 mt-1">
                    {[1, 2, 3, 4, 5].map((rating) => (
                      <button
                        key={rating}
                        type="button"
                        onClick={() => setNewReview({ ...newReview, rating })}
                        className="focus:outline-none"
                      >
                        <Star
                          className={`h-6 w-6 ${
                            rating <= newReview.rating
                              ? "fill-yellow-400 text-yellow-400"
                              : "text-gray-300 hover:text-yellow-400"
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <Label htmlFor="title">Título da Avaliação</Label>
                <Input
                  id="title"
                  value={newReview.title}
                  onChange={(e) => setNewReview({ ...newReview, title: e.target.value })}
                  placeholder="Resuma sua experiência em poucas palavras"
                />
              </div>

              <div>
                <Label htmlFor="comment">Seu Comentário</Label>
                <Textarea
                  id="comment"
                  value={newReview.comment}
                  onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })}
                  placeholder="Conte mais sobre sua experiência com este e-book..."
                  rows={4}
                />
              </div>

              <div className="flex space-x-4">
                <Button type="submit" className="bg-purple-600 hover:bg-purple-700">
                  Publicar Avaliação
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setShowReviewForm(false)}
                >
                  Cancelar
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      {/* Lista de Avaliações */}
      <div className="space-y-4">
        <h3 className="text-xl font-semibold">
          Todas as Avaliações ({reviews.length})
        </h3>
        
        {sortedReviews.map((review) => (
          <Card key={review.id}>
            <CardContent className="pt-6">
              <div className="flex items-start space-x-4">
                <Avatar>
                  <AvatarImage src={review.userAvatar || "/placeholder.svg"} />
                  <AvatarFallback>
                    {review.userName.split(' ').map(n => n[0]).join('').toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <h4 className="font-semibold">{review.userName}</h4>
                    {review.verified && (
                      <Badge variant="secondary" className="text-xs">
                        Compra Verificada
                      </Badge>
                    )}
                  </div>
                  
                  <div className="flex items-center space-x-2 mb-2">
                    <div className="flex items-center">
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
                    <span className="text-sm text-gray-600">
                      {new Date(review.date).toLocaleDateString('pt-BR')}
                    </span>
                  </div>
                  
                  <h5 className="font-medium mb-2">{review.title}</h5>
                  <p className="text-gray-700 mb-3">{review.comment}</p>
                  
                  <div className="flex items-center space-x-4">
                    <button className="flex items-center space-x-1 text-sm text-gray-600 hover:text-purple-600">
                      <ThumbsUp className="h-4 w-4" />
                      <span>Útil ({review.helpful})</span>
                    </button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}

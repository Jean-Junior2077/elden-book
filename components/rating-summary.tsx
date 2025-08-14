"use client"

import { Star } from 'lucide-react'

interface RatingSummaryProps {
  rating: number
  reviews: number
  size?: 'sm' | 'md' | 'lg'
  showText?: boolean
}

export function RatingSummary({ rating, reviews, size = 'md', showText = true }: RatingSummaryProps) {
  const starSize = {
    sm: 'h-3 w-3',
    md: 'h-4 w-4',
    lg: 'h-5 w-5'
  }

  const textSize = {
    sm: 'text-xs',
    md: 'text-sm',
    lg: 'text-base'
  }

  return (
    <div className="flex items-center">
      <div className="flex items-center">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            className={`${starSize[size]} ${
              i < Math.floor(rating)
                ? "fill-yellow-400 text-yellow-400"
                : "text-gray-300"
            }`}
          />
        ))}
      </div>
      {showText && (
        <span className={`${textSize[size]} text-gray-600 ml-2`}>
          {rating} ({reviews} {reviews === 1 ? 'avaliação' : 'avaliações'})
        </span>
      )}
    </div>
  )
}

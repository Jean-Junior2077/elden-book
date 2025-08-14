"use client"

import { Loader2 } from 'lucide-react'

export function CheckoutLoading() {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white p-8 rounded-lg text-center">
        <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4 text-purple-600" />
        <h3 className="text-lg font-semibold mb-2">Processando pagamento...</h3>
        <p className="text-gray-600">Você será redirecionado para o Stripe</p>
      </div>
    </div>
  )
}

// Versão simplificada sem dependência do Stripe
export const stripePromise = null

export const formatAmountForStripe = (amount: number): number => {
  return Math.round(amount * 100) // Converter para centavos
}

// Função para simular redirecionamento do Stripe
export const simulateStripeCheckout = (sessionId: string) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      // Simular redirecionamento para página de sucesso
      window.location.href = `/success?session_id=${sessionId}`
      resolve({ error: null })
    }, 2000)
  })
}

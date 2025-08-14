// Configurações do ambiente
export const config = {
  stripe: {
    publishableKey: process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY,
    secretKey: process.env.STRIPE_SECRET_KEY,
  },
  app: {
    url: process.env.NEXT_PUBLIC_DOMAIN || 'http://localhost:3000',
  },
}

// Validações
export const validateConfig = () => {
  const errors: string[] = []

  if (!config.stripe.publishableKey) {
    errors.push('NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY não está configurada')
  }

  if (!config.stripe.secretKey && typeof window === 'undefined') {
    errors.push('STRIPE_SECRET_KEY não está configurada')
  }

  if (errors.length > 0) {
    console.error('Erros de configuração:', errors)
    return false
  }

  return true
}

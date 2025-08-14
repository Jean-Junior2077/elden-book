"use client"

import Image from "next/image"
import { Download } from 'lucide-react'
import { Button } from "@/components/ui/button"
import BrandLogo from "@/components/brand-logo"

export default function BrandShowcasePage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50">
      <div className="max-w-5xl mx-auto px-4 py-14">
        <header className="mb-10">
          <BrandLogo size="xl" withIcon asLink={false} />
          <p className="text-gray-600 mt-2">
            Logo oficial “Book versi”. Baixe as variações abaixo (SVG e PNG).
          </p>
        </header>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="rounded-xl border bg-white shadow-sm p-6">
            <h2 className="font-semibold mb-4">Variação para Fundo Claro</h2>
            <div className="border rounded-lg p-6 flex items-center justify-center bg-white">
              <Image
                src="/brand/book-versi-logo-light.png"
                alt="Book versi logo fundo claro"
                width={640}
                height={160}
                className="w-full h-auto"
                priority
              />
            </div>
            <div className="flex gap-3 mt-4">
              <Button asChild className="bg-purple-600 hover:bg-purple-700">
                <a href="/brand/book-versi-logo-light.png" download>
                  <Download className="h-4 w-4 mr-2" />
                  Baixar SVG
                </a>
              </Button>
              <Button asChild variant="outline">
                <a href="/brand/book-versi-logo-light.png" download>
                  <Download className="h-4 w-4 mr-2" />
                  Baixar PNG
                </a>
              </Button>
            </div>
          </div>

          <div className="rounded-xl border bg-white shadow-sm p-6">
            <h2 className="font-semibold mb-4">Variação para Fundo Escuro</h2>
            <div className="rounded-lg p-6 flex items-center justify-center bg-gray-900">
              <Image
                src="/brand/book-versi-logo-dark.png"
                alt="Book versi logo fundo escuro"
                width={640}
                height={160}
                className="w-full h-auto"
              />
            </div>
            <div className="flex gap-3 mt-4">
              <Button asChild className="bg-purple-600 hover:bg-purple-700">
                <a href="/brand/book-versi-logo-dark.png" download>
                  <Download className="h-4 w-4 mr-2" />
                  Baixar SVG
                </a>
              </Button>
              <Button asChild variant="outline">
                <a href="/brand/book-versi-logo-dark.png" download>
                  <Download className="h-4 w-4 mr-2" />
                  Baixar PNG
                </a>
              </Button>
            </div>
          </div>
        </section>

        <section className="mt-12">
          <h3 className="font-semibold mb-4">Componentes de Uso</h3>
          <div className="rounded-xl border bg-white shadow-sm p-6 space-y-6">
            <div className="flex items-center gap-4">
              <BrandLogo size="sm" />
              <BrandLogo size="md" />
              <BrandLogo size="lg" />
              <BrandLogo size="xl" />
            </div>
            <p className="text-sm text-gray-600">
              Para usar no header:
            </p>
            <pre className="text-xs bg-gray-100 p-4 rounded-lg overflow-x-auto">
{`import BrandLogo from "@/components/brand-logo"

// ...
<BrandLogo size="md" withIcon asLink href="/" />`}
            </pre>
          </div>
        </section>
      </div>
    </main>
  )
}

"use client"

import { CreditCard, QrCode, Barcode, Wallet } from 'lucide-react'
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"

export type PaymentMethod = "card" | "pix" | "boleto" | "paypal"

const METHODS: Array<{
id: PaymentMethod
label: string
description: string
icon: React.ElementType
}> = [
{ id: "card", label: "Cartão de crédito", description: "Pagamento instantâneo (simulado)", icon: CreditCard },
{ id: "pix", label: "Pix", description: "Confirmação rápida (simulado)", icon: QrCode },
{ id: "boleto", label: "Boleto bancário", description: "Compensação em até 3 dias úteis (simulado)", icon: Barcode },
{ id: "paypal", label: "PayPal", description: "Pague com sua conta PayPal (simulado)", icon: Wallet },
]

interface PaymentMethodSelectorProps {
value: PaymentMethod
onChange: (value: PaymentMethod) => void
className?: string
size?: "sm" | "md"
}

export function PaymentMethodSelector({
value,
onChange,
className,
size = "md",
}: PaymentMethodSelectorProps) {
const isSm = size === "sm"

return (
  <div className={cn("space-y-2", className)}>
    <Label className={cn("font-medium", isSm ? "text-xs" : "text-sm")}>
      Método de pagamento
    </Label>
    <RadioGroup
      value={value}
      onValueChange={(val) => onChange(val as PaymentMethod)}
      className="grid gap-2"
    >
      {METHODS.map(({ id, label, description, icon: Icon }) => (
        <label
          key={id}
          htmlFor={`pm-${id}`}
          aria-label={label}
          className={cn(
            "flex items-center gap-2 rounded-lg border cursor-pointer",
            isSm ? "p-2" : "p-3",
            value === id ? "border-purple-600 bg-purple-50/50" : "border-gray-200 hover:bg-gray-50"
          )}
        >
          <RadioGroupItem value={id} id={`pm-${id}`} />
          <div className="flex items-center gap-2 min-w-0">
            <div className={cn(
              "rounded-md bg-purple-100 text-purple-700 flex items-center justify-center shrink-0",
              isSm ? "w-7 h-7" : "w-9 h-9"
            )}>
              <Icon className={cn(isSm ? "h-4 w-4" : "h-5 w-5")} />
            </div>
            <div className="min-w-0">
              <div className={cn("leading-none", isSm ? "text-sm font-medium" : "font-medium")}>
                {label}
              </div>
              <div className={cn("text-gray-600", isSm ? "text-[11px]" : "text-xs")}>
                {description}
              </div>
            </div>
          </div>
        </label>
      ))}
    </RadioGroup>
  </div>
)
}

export default PaymentMethodSelector

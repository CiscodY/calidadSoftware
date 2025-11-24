"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { PrimaryButton } from "@/components/primary-button"
import { useApp } from "@/lib/context"
import { Volume2, CreditCard, DollarSign } from "lucide-react"

export function RechargeCardScreen() {
  const { navigateTo, showNotification } = useApp()
  const [formData, setFormData] = useState({
    cardId: "",
    amount: "",
  })

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleRecharge = () => {
    if (formData.cardId && formData.amount) {
      showNotification("¡Recarga realizada exitosamente!", "success")
      setTimeout(() => {
        navigateTo("home")
      }, 1500)
    }
  }

    <div className="min-h-screen bg-gradient-to-b from-yellow-50 via-white to-orange-50 flex flex-col">
      <Header showBackButton={true} />

      <div className="flex-1 flex flex-col items-center justify-center px-4 py-8 gap-6">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900">Recargar Tarjeta</h1>
          <p className="text-gray-600 text-sm">Ingresa los detalles de recarga</p>
        </div>

        <div className="w-full max-w-sm bg-white rounded-3xl p-6 space-y-4 shadow-xl border-2 border-yellow-100">
          <p className="text-center font-semibold text-gray-700 mb-4">Completa los datos:</p>

          {/* Card ID Input */}
          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
              <CreditCard className="w-4 h-4 text-yellow-500" />
              ID de Tarjeta
            </label>
            <input
              type="text"
              placeholder="Nº ID de Tarjeta"
              value={formData.cardId}
              onChange={(e) => handleChange("cardId", e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-yellow-50 border-2 border-yellow-200 placeholder-gray-400 text-gray-900 focus:outline-none focus:ring-2 focus:ring-yellow-400 transition font-medium"
            />
          </div>

          {/* Amount Input */}
          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
              <DollarSign className="w-4 h-4 text-yellow-500" />
              Monto
            </label>
            <input
              type="number"
              placeholder="Monto a recargar"
              value={formData.amount}
              onChange={(e) => handleChange("amount", e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-yellow-50 border-2 border-yellow-200 placeholder-gray-400 text-gray-900 focus:outline-none focus:ring-2 focus:ring-yellow-400 transition font-medium"
            />
          </div>
        </div>

        <PrimaryButton label="Recargar" onClick={handleRecharge} color="yellow" />

        <div className="bg-gray-50 rounded-2xl p-4 w-full max-w-sm border-2 border-gray-200">
          <p className="text-center font-semibold text-gray-700 text-sm">Activar Asistente Inteligente - IA</p>
        </div>

        <div className="flex gap-3">
          <button className="bg-gradient-to-br from-blue-500 to-blue-600 text-white font-bold px-8 py-2 rounded-full hover:shadow-lg transition transform active:scale-95">
            SI
          </button>
          <button className="bg-gradient-to-br from-red-500 to-red-600 text-white font-bold px-8 py-2 rounded-full hover:shadow-lg transition transform active:scale-95">
            No
          </button>
        </div>

        <button className="flex items-center gap-2 text-gray-600 hover:text-yellow-600 transition">
          <Volume2 className="w-6 h-6" />
        </button>

        <div className="mt-4">
        </div>
      </div>
    </div>
  )
}
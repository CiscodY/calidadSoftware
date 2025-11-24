"use client"
import { Header } from "@/components/header"
import { PrimaryButton } from "@/components/primary-button"
import { useApp } from "@/lib/context"
import { Volume2, Smartphone } from "lucide-react"

export function NFCPaymentScreen() {
  const { navigateTo } = useApp()

    <div className="min-h-screen bg-gradient-to-b from-cyan-50 via-white to-blue-50 flex flex-col">
      <Header showBackButton={true} />

      <div className="flex-1 flex flex-col items-center justify-center px-4 py-8 gap-6">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Pago NFC</h1>
          <p className="text-gray-600 text-sm">Acerque el teléfono al dispositivo</p>
        </div>

        <div className="w-full max-w-sm bg-gradient-to-br from-cyan-200 via-blue-200 to-cyan-300 rounded-3xl p-8 shadow-xl">
          <div className="flex flex-col items-center justify-center gap-6 py-8">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-full blur-lg opacity-50"></div>
              <Smartphone className="w-24 h-24 text-white relative z-10" />
            </div>
            <div className="text-center">
              <p className="font-bold text-gray-800 text-lg">Medio de Pago NFC</p>
              <p className="text-sm text-gray-700 mt-1">Esperando contacto...</p>
            </div>
          </div>
        </div>

        <div className="w-full max-w-sm bg-gray-50 rounded-2xl p-4 border-2 border-gray-200">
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

        <button className="flex items-center gap-2 text-gray-600 hover:text-cyan-600 transition">
          <Volume2 className="w-6 h-6" />
        </button>

        <div className="mt-4">
        </div>
      </div>
    </div>
  )
}
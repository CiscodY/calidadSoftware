"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { PrimaryButton } from "@/components/primary-button"
import { useApp } from "@/lib/context"
import { Volume2, MapPin, Clock } from "lucide-react"

export function ReserveBusScreen() {
  const { navigateTo, showNotification } = useApp()
  const [formData, setFormData] = useState({
    origen: "",
    destino: "",
    horario: "",
  })

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleReserve = () => {
    if (formData.origen && formData.destino && formData.horario) {
      showNotification("¡Reserva realizada exitosamente!", "success")
      setTimeout(() => {
        navigateTo("home")
      }, 1500)
    }
  }

    <div className="min-h-screen bg-gradient-to-b from-orange-50 via-white to-yellow-50 flex flex-col">
      <Header showBackButton={true} />

      <div className="flex-1 flex flex-col items-center justify-center px-4 py-8 gap-6">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900">Reservar Bus</h1>
          <p className="text-gray-600 text-sm">Completa los detalles de tu viaje</p>
        </div>

        <div className="w-full max-w-sm bg-white rounded-3xl p-6 space-y-4 shadow-xl border-2 border-orange-100">
          {/* Origin Input */}
          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-700">Origen</label>
            <div className="flex items-center gap-3 bg-gradient-to-r from-orange-50 to-yellow-50 rounded-xl px-4 py-3 border-2 border-orange-200">
              <MapPin className="w-5 h-5 text-orange-500" />
              <input
                type="text"
                placeholder="Estación Origen"
                value={formData.origen}
                onChange={(e) => handleChange("origen", e.target.value)}
                className="bg-transparent flex-1 outline-none text-gray-900 placeholder-gray-400 font-medium"
              />
            </div>
          </div>

          {/* Destination Input */}
          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-700">Destino</label>
            <div className="flex items-center gap-3 bg-gradient-to-r from-orange-50 to-yellow-50 rounded-xl px-4 py-3 border-2 border-orange-200">
              <MapPin className="w-5 h-5 text-orange-500" />
              <input
                type="text"
                placeholder="Estación Destino"
                value={formData.destino}
                onChange={(e) => handleChange("destino", e.target.value)}
                className="bg-transparent flex-1 outline-none text-gray-900 placeholder-gray-400 font-medium"
              />
            </div>
          </div>

          {/* Time Input */}
          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-700">Horario</label>
            <div className="flex items-center gap-3 bg-gradient-to-r from-orange-50 to-yellow-50 rounded-xl px-4 py-3 border-2 border-orange-200">
              <Clock className="w-5 h-5 text-orange-500" />
              <input
                type="time"
                value={formData.horario}
                onChange={(e) => handleChange("horario", e.target.value)}
                className="bg-transparent flex-1 outline-none text-gray-900 font-medium"
              />
            </div>
          </div>
        </div>

        <PrimaryButton label="Reservar Bus" onClick={handleReserve} color="orange" />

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

        <button className="flex items-center gap-2 text-gray-600 hover:text-orange-600 transition">
          <Volume2 className="w-6 h-6" />
        </button>
      </div>
    </div>
  )
}
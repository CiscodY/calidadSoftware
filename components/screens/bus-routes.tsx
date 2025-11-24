"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { PrimaryButton } from "@/components/primary-button"
import { useApp } from "@/lib/context"
import { Volume2, Search, MapPin } from "lucide-react"

interface Route {
  id: string
  name: string
  image: string
}

export function BusRoutesScreen() {
  const { navigateTo } = useApp()
  const [selectedRoute, setSelectedRoute] = useState<string | null>(null)
  const [searchTerm, setSearchTerm] = useState("")

  const routes: Route[] = [
    {
      id: "1",
      name: "Ruta 1 - Centro a Norte",
      image: "/placeholder.svg?height=300&width=400",
    },
    {
      id: "2",
      name: "Ruta 2 - Este a Oeste",
      image: "/placeholder.svg?height=300&width=400",
    },
    {
      id: "3",
      name: "Ruta 3 - Sur a Centro",
      image: "/placeholder.svg?height=300&width=400",
    },
    {
      id: "4",
      name: "Ruta 4 - Circuito Completo",
      image: "/placeholder.svg?height=300&width=400",
    },
  ]

  const filteredRoutes = routes.filter((route) => route.name.toLowerCase().includes(searchTerm.toLowerCase()))

    <div className="min-h-screen bg-gradient-to-b from-pink-50 via-white to-magenta-50 flex flex-col">
      <Header showBackButton={true} />

      <div className="flex-1 flex flex-col px-4 py-6 gap-4 overflow-y-auto pb-32">
        <div className="text-center mb-2">
          <h1 className="text-2xl font-bold text-gray-900">Mapa de Rutas</h1>
          <p className="text-gray-600 text-sm">Selecciona una ruta para ver detalles</p>
        </div>

        <div className="bg-gradient-to-r from-gray-100 to-gray-50 rounded-2xl px-4 py-3 flex items-center gap-3 border-2 border-gray-200">
          <Search className="w-5 h-5 text-magenta-500" />
          <input
            type="text"
            placeholder="Buscar ruta..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="bg-transparent flex-1 outline-none text-gray-700 placeholder-gray-400 font-medium"
          />
        </div>

        <div className="space-y-2">
          {filteredRoutes.map((route) => (
            <button
              key={route.id}
              onClick={() => setSelectedRoute(route.id)}
              className={`w-full p-4 rounded-2xl font-bold text-center transition-all transform ${
                selectedRoute === route.id
                  ? "bg-gradient-to-r from-magenta-500 to-pink-500 text-white shadow-lg scale-105"
                  : "bg-gray-100 text-gray-900 hover:bg-gray-200 hover:shadow-md"
              }`}
            >
              <div className="flex items-center justify-center gap-2">
                <MapPin className="w-4 h-4" />
                {route.name}
              </div>
            </button>
          ))}
        </div>

        {selectedRoute && (
          <div className="mt-6 space-y-4">
            <div className="bg-white rounded-2xl overflow-hidden shadow-xl border-2 border-magenta-100">
              <img
                src={routes.find((r) => r.id === selectedRoute)?.image || "/placeholder.svg"}
                alt="Ruta seleccionada"
                className="w-full h-64 object-cover"
              />
            </div>

            <div className="bg-gray-50 rounded-2xl p-4 border-2 border-gray-200">
              <p className="text-center font-semibold text-gray-700 text-sm">Activar Asistente Inteligente - IA</p>
            </div>

            <div className="flex gap-3 justify-center">
              <button className="bg-gradient-to-br from-blue-500 to-blue-600 text-white font-bold px-8 py-2 rounded-full hover:shadow-lg transition transform active:scale-95">
                SI
              </button>
              <button className="bg-gradient-to-br from-red-500 to-red-600 text-white font-bold px-8 py-2 rounded-full hover:shadow-lg transition transform active:scale-95">
                No
              </button>
            </div>

            <button className="flex justify-center w-full text-gray-600 hover:text-magenta-600 transition">
              <Volume2 className="w-6 h-6" />
            </button>
          </div>
        )}

        <div className="fixed bottom-6 left-4 right-4 flex gap-3 max-w-sm mx-auto">
          <PrimaryButton label="Main" onClick={() => navigateTo("home")} color="yellow" />
        </div>
      </div>
    </div>
  )
}
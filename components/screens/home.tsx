"use client"
import { Header } from "@/components/header"
import { useApp } from "@/lib/context"
import { Smartphone, MapPin, Bus, CreditCard } from "lucide-react"

export function HomeScreen() {
  const { navigateTo } = useApp()

  const menuItems = [
    {
      id: "nfc",
      label: "Teléfono como\nTarjeta",
      icon: Smartphone,
      color: "from-cyan-300 to-cyan-500",
      textColor: "text-black",
      screen: "nfc-payment" as const,
    },
    {
      id: "routes",
      label: "Mapa Buses\ny Rutas",
      icon: MapPin,
      color: "from-pink-400 to-magenta-600",
      textColor: "text-white",
      screen: "bus-routes" as const,
    },
    {
      id: "reserve",
      label: "Reservar\nBus",
      icon: Bus,
      color: "from-orange-400 to-orange-600",
      textColor: "text-white",
      screen: "reserve-bus" as const,
    },
    {
      id: "recharge",
      label: "Recargar\nTarjeta",
      icon: CreditCard,
      color: "from-yellow-300 to-yellow-500",
      textColor: "text-black",
      screen: "recharge-card" as const,
    },
  ]

    <div className="min-h-screen bg-gradient-to-b from-blue-50 via-white to-gray-50 flex flex-col">
      <Header />

      <div className="flex-1 flex flex-col items-center justify-start px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Bienvenido</h1>
          <p className="text-gray-600 text-base">¿Qué deseas hacer?</p>
        </div>

        <div className="grid grid-cols-2 gap-5 w-full max-w-sm">
          {menuItems.map((item) => {
            const Icon = item.icon
              <button
                key={item.id}
                onClick={() => navigateTo(item.screen)}
                className={`bg-gradient-to-br ${item.color} rounded-3xl p-6 flex flex-col items-center justify-center gap-3 hover:shadow-2xl transition-all transform hover:scale-105 active:scale-95 h-40 shadow-lg`}
              >
                <Icon className={`w-10 h-10 ${item.textColor}`} />
                <span className={`font-bold text-sm text-center ${item.textColor} leading-tight`}>{item.label}</span>
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
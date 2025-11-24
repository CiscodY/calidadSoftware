"use client"

import { AppProvider, useApp } from "@/lib/context"
import { LoginScreen } from "@/components/screens/login"
import { RegisterScreen } from "@/components/screens/register"
import { HomeScreen } from "@/components/screens/home"
import { NFCPaymentScreen } from "@/components/screens/nfc-payment"
import { BusRoutesScreen } from "@/components/screens/bus-routes"
import { ReserveBusScreen } from "@/components/screens/reserve-bus"
import { RechargeCardScreen } from "@/components/screens/recharge-card"
import { Notification } from "@/components/notification"

function AppContent() {
  const { currentScreen } = useApp()

  const renderScreen = () => {
    switch (currentScreen) {
      case "login":
      case "register":
      case "home":
      case "nfc-payment":
      case "bus-routes":
      case "reserve-bus":
      case "recharge-card":
      default:
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 flex items-center justify-center p-4">
      <div className="relative w-full max-w-md bg-black rounded-3xl shadow-2xl overflow-hidden border-8 border-gray-950">
        {/* Phone notch */}
        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-40 h-7 bg-black rounded-b-3xl z-50 border-b-2 border-gray-950"></div>

        {/* Screen content */}
        <div className="bg-white min-h-screen overflow-hidden">
          {renderScreen()}
          <Notification />
        </div>

        {/* Phone home indicator */}
        <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-32 h-1 bg-black rounded-full z-50"></div>
      </div>
    </div>
  )
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  )
}
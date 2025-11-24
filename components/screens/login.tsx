"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { InputField } from "@/components/input-field"
import { PrimaryButton } from "@/components/primary-button"
import { useApp } from "@/lib/context"

export function LoginScreen() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const { navigateTo } = useApp()

  const handleLogin = () => {
    if (email === "1234" && password === "1234") {
      setError("")
      navigateTo("home")
    } else if (!email || !password) {
      setError("Completa todos los campos")
    } else {
      setError("Credenciales incorrectas. Usa: email 1234, contraseña 1234")
    }
  }

    <div className="min-h-screen bg-gradient-to-b from-blue-50 via-cyan-50 to-white flex flex-col">
      <Header />
      <div className="flex-1 flex flex-col items-center justify-center px-4 py-8">
        <div
          className="w-full max-w-sm bg-cover bg-center rounded-2xl mb-8 h-56 shadow-lg overflow-hidden"
          style={{
            backgroundImage:
              "url(/placeholder.svg?height=220&width=340&query=metropolitano+bus+yellow+dynamic+transport+city)",
          }}
        >
          <div className="w-full h-full bg-gradient-to-t from-black via-black/40 to-transparent flex items-center justify-center">
            <div className="text-center">
              <p className="text-yellow-300 font-bold text-3xl mb-2">METROPOLITANO</p>
              <p className="text-white font-semibold text-lg">EXPRESS CERO</p>
            </div>
          </div>
        </div>

        <div className="w-full bg-white rounded-3xl p-8 space-y-5 shadow-2xl">
          <div className="text-center mb-6">
            <h1 className="text-2xl font-bold text-gray-900">Bienvenido</h1>
            <p className="text-gray-500 text-sm mt-1">Inicia sesión para continuar</p>
          </div>

          <div className="space-y-4">
            <InputField placeholder="Correo" type="email" value={email} onChange={setEmail} />
            <InputField placeholder="Contraseña" type="password" value={password} onChange={setPassword} />
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-3 text-red-600 text-sm text-center">
              {error}
            </div>
          )}

          <PrimaryButton label="Ingresar" onClick={handleLogin} color="yellow" />

          <div className="space-y-2 text-sm text-center">
            <button
              onClick={() => {
                setEmail("")
                setPassword("")
                setError("")
                navigateTo("register")
              }}
              className="text-cyan-600 font-semibold hover:text-cyan-700 transition block w-full"
            >
              No tienes una cuenta? Registrate
            </button>
            <button className="text-gray-400 hover:text-gray-600 transition block w-full">
              ¿Olvidaste tu contraseña?
            </button>
          </div>

          <div className="mt-6 pt-4 border-t border-gray-200 bg-blue-50 rounded-lg p-3">
            <p className="text-xs text-gray-600 text-center">
              <span className="font-bold text-blue-600">Demo:</span> Usa email{" "}
              <span className="font-mono bg-white px-2 py-1 rounded">1234</span> y contraseña{" "}
              <span className="font-mono bg-white px-2 py-1 rounded">1234</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
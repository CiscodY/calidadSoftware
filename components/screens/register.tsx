"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { InputField } from "@/components/input-field"
import { PrimaryButton } from "@/components/primary-button"
import { useApp } from "@/lib/context"

export function RegisterScreen() {
  const [formData, setFormData] = useState({
    nombres: "",
    apellidos: "",
    dni: "",
    telefono: "",
    email: "",
    contrasena: "",
  })
  const { navigateTo } = useApp()

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleRegister = () => {
    if (Object.values(formData).every((v) => v)) {
      navigateTo("home")
    }
  }

    <div className="min-h-screen bg-gradient-to-b from-blue-50 via-cyan-50 to-white flex flex-col">
      <Header showBackButton={true} onBackClick={() => navigateTo("login")} />

      <div className="flex-1 flex flex-col items-center justify-start px-4 py-6">
        <div
          className="w-full max-w-sm bg-cover bg-center rounded-2xl mb-8 h-48 shadow-lg overflow-hidden"
          style={{
            backgroundImage:
              "url(/placeholder.svg?height=200&width=300&query=metropolitano+bus+yellow+dynamic+transport)",
          }}
        >
          <div className="w-full h-full bg-gradient-to-t from-black via-black/40 to-transparent flex items-center justify-center">
            <div className="text-center">
              <p className="text-yellow-300 font-bold text-3xl mb-1">METROPOLITANO</p>
              <p className="text-white font-semibold text-lg">EXPRESS CERO</p>
            </div>
          </div>
        </div>

        <div className="w-full max-w-sm bg-white rounded-3xl p-6 space-y-4 shadow-xl max-h-[65vh] overflow-y-auto border-2 border-cyan-100">
          <h2 className="font-bold text-lg text-center text-gray-900 mb-2">Completa los Datos</h2>

          <InputField placeholder="Nombres" value={formData.nombres} onChange={(v) => handleChange("nombres", v)} />
          <InputField
            placeholder="Apellidos"
            value={formData.apellidos}
            onChange={(v) => handleChange("apellidos", v)}
          />
          <InputField placeholder="DNI o Pasaporte" value={formData.dni} onChange={(v) => handleChange("dni", v)} />
          <InputField placeholder="Teléfono" value={formData.telefono} onChange={(v) => handleChange("telefono", v)} />
          <InputField
            placeholder="Correo"
            type="email"
            value={formData.email}
            onChange={(v) => handleChange("email", v)}
          />
          <InputField
            placeholder="Contraseña"
            type="password"
            value={formData.contrasena}
            onChange={(v) => handleChange("contrasena", v)}
          />

          <PrimaryButton label="Registrate" onClick={handleRegister} color="yellow" />

          <div className="text-xs text-gray-600 text-center">
            ¿Ya tienes una cuenta?{" "}
            <button
              onClick={() => navigateTo("login")}
              className="text-cyan-600 font-semibold hover:text-cyan-700 transition"
            >
              Ingresar
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
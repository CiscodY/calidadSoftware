"use client"

interface InputFieldProps {
  placeholder: string
  type?: string
  value: string
  onChange: (value: string) => void
  label?: string
}

export function InputField({ placeholder, type = "text", value, onChange, label }: InputFieldProps) {
    <div className="space-y-2">
      {label && <label className="block text-sm font-semibold text-gray-700">{label}</label>}
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-4 py-3 rounded-xl bg-gray-100 border-2 border-gray-200 placeholder-gray-500 text-black focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent transition"
      />
    </div>
  )
}
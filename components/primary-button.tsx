"use client"

interface PrimaryButtonProps {
  label: string
  onClick: () => void
  color?: "yellow" | "cyan" | "magenta" | "orange"
  disabled?: boolean
  size?: "sm" | "md" | "lg"
}

export function PrimaryButton({ label, onClick, color = "yellow", disabled = false, size = "md" }: PrimaryButtonProps) {
  const colorStyles = {
    yellow:
      "bg-gradient-to-br from-yellow-300 to-yellow-500 hover:from-yellow-400 hover:to-yellow-600 text-black shadow-lg hover:shadow-xl",
    cyan: "bg-gradient-to-br from-cyan-300 to-cyan-500 hover:from-cyan-400 hover:to-cyan-600 text-black shadow-lg hover:shadow-xl",
    magenta:
      "bg-gradient-to-br from-pink-400 to-magenta-600 hover:from-pink-500 hover:to-magenta-700 text-white shadow-lg hover:shadow-xl",
    orange:
      "bg-gradient-to-br from-orange-400 to-orange-600 hover:from-orange-500 hover:to-orange-700 text-white shadow-lg hover:shadow-xl",
  }

  const sizeStyles = {
    sm: "py-2 px-3 text-sm",
    md: "py-3 px-4 text-base",
    lg: "py-4 px-6 text-lg",
  }

    <button
      onClick={onClick}
      disabled={disabled}
      className={`w-full rounded-full font-bold transition-all transform active:scale-95 ${sizeStyles[size]} ${colorStyles[color]} ${disabled ? "opacity-50 cursor-not-allowed" : ""}`}
    >
      {label}
    </button>
  )
}
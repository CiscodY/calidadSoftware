"use client"
import { useApp } from "@/lib/context"

interface HeaderProps {
  showBackButton?: boolean
  onBackClick?: () => void
}

export function Header({ showBackButton = false, onBackClick }: HeaderProps) {
  const { navigateTo } = useApp()

  const handleMenuClick = () => {
    navigateTo("home")
  }

    <header className="bg-gradient-to-r from-yellow-400 via-orange-400 to-yellow-400 px-4 py-4 flex items-center justify-between sticky top-0 z-50 shadow-md">
      <div className="flex items-center gap-2">
        {showBackButton ? (
          <button
            onClick={onBackClick || (() => navigateTo("home"))}
            className="p-2 hover:bg-white/20 rounded-full transition"
          >
            <ChevronLeft className="w-6 h-6 text-black" />
          </button>
        ) : (
          <button onClick={handleMenuClick} className="p-2 hover:bg-white/20 rounded-full transition">
          </button>
        )}
      </div>
      <div className="text-center font-bold text-black text-sm">
        <div className="text-xs">METROPOLITANO</div>
        <div className="text-xs">EXPRESS CERO</div>
      </div>
      <div className="w-10" />
    </header>
  )
}
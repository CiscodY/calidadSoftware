export type Screen = "login" | "register" | "home" | "nfc-payment" | "bus-routes" | "reserve-bus" | "recharge-card"

export interface Notification {
  id: string
  message: string
  type: "success" | "error" | "info"
}

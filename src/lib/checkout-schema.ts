import { z } from "zod"

export const countries = {
  "Sri Lanka": ["Western", "Central", "Southern", "Northern", "Eastern"],
  India: ["Maharashtra", "Karnataka", "Tamil Nadu", "Delhi"],
  "United States": ["California", "New York", "Texas", "Washington"],
  "United Kingdom": ["England", "Scotland", "Wales", "Northern Ireland"],
  Australia: ["New South Wales", "Victoria", "Queensland"],
} as const satisfies Record<string, readonly string[]>

export type Country = keyof typeof countries
export const countryNames = Object.keys(countries) as Country[]

export const paymentMethods = ["card", "paypal", "gpay"] as const
export type PaymentMethod = (typeof paymentMethods)[number]

const digits = (v: string) => v.replace(/\D/g, "")

/** Card fields are optional in the shape and required (with simple format checks) only when Card is picked. */
export const checkoutSchema = z
  .object({
    country: z.enum(countryNames as [Country, ...Country[]]),
    province: z.string().optional(),
    method: z.enum(paymentMethods),
    cardName: z.string(),
    cardNumber: z.string(),
    expiry: z.string(),
    cvc: z.string(),
    saveCard: z.boolean(),
  })
  .superRefine((v, ctx) => {
    if (v.method !== "card") return
    const issue = (path: string, message: string) => ctx.addIssue({ code: "custom", path: [path], message })

    if (v.cardName.trim().length < 2) issue("cardName", "Enter the name shown on your card.")

    const n = digits(v.cardNumber)
    if (!n) issue("cardNumber", "Enter your card number.")
    else if (n.length < 13 || n.length > 19) issue("cardNumber", "Card numbers have 13 to 19 digits.")

    const m = /^(\d{2})\s*\/\s*(\d{2})$/.exec(v.expiry.trim())
    if (!v.expiry.trim()) issue("expiry", "Enter the expiry date.")
    else if (!m) issue("expiry", "Use the format MM / YY.")
    else {
      const month = Number(m[1])
      const year = 2000 + Number(m[2])
      const now = new Date()
      if (month < 1 || month > 12) issue("expiry", "The month must be between 01 and 12.")
      else if (year < now.getFullYear() || (year === now.getFullYear() && month < now.getMonth() + 1))
        issue("expiry", "This card has expired.")
    }

    if (!v.cvc) issue("cvc", "Enter the security code.")
    else if (!/^\d{3,4}$/.test(v.cvc)) issue("cvc", "The security code is 3 or 4 digits.")
  })

export type CheckoutValues = z.infer<typeof checkoutSchema>

/** "4242424242424242" → "4242 4242 4242 4242" (max 19 digits) */
export const formatCardNumber = (v: string) => digits(v).slice(0, 19).replace(/(\d{4})(?=\d)/g, "$1 ")
/** "1228" → "12 / 28" */
export const formatExpiry = (v: string) => {
  const d = digits(v).slice(0, 4)
  return d.length > 2 ? `${d.slice(0, 2)} / ${d.slice(2)}` : d
}

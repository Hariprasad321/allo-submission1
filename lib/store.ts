type Product = {
  id: string
  name: string
  total: number
  reserved: number
}

type Reservation = {
  id: string
  productId: string
  quantity: number
  status: "pending" | "confirmed" | "released"
  expiresAt: number
}

export const products: Product[] = [
  {
    id: "1",
    name: "iPhone 15",
    total: 5,
    reserved: 0,
  },
]

export const reservations: Reservation[] = []

let lock = false

export async function reserveProduct(productId: string) {
  while (lock) {
    await new Promise((r) => setTimeout(r, 10))
  }

  lock = true

  try {
    const product = products.find((p) => p.id === productId)

    if (!product) {
      throw new Error("Not found")
    }

    const available = product.total - product.reserved

    if (available < 1) {
      return null
    }

    product.reserved += 1

    const reservation = {
      id: crypto.randomUUID(),
      productId,
      quantity: 1,
      status: "pending" as const,
      expiresAt: Date.now() + 10 * 60 * 1000,
    }

    reservations.push(reservation)

    return reservation
  } finally {
    lock = false
  }
}
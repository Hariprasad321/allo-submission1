import { reservations, products } from "@/lib/store"
import { NextResponse } from "next/server"
//routelogic
export async function POST(
  req: Request,
  { params }: { params: { id: string } }
) {
  const reservation = reservations.find(
    (r) => r.id === params.id
  )

  if (!reservation) {
    return NextResponse.json(
      { error: "Not found" },
      { status: 404 }
    )
  }

  if (Date.now() > reservation.expiresAt) {
    reservation.status = "released"

    const product = products.find(
      (p) => p.id === reservation.productId
    )

    if (product) {
      product.reserved -= 1
    }

    return NextResponse.json(
      { error: "Reservation expired" },
      { status: 410 }
    )
  }

  reservation.status = "confirmed"

  const product = products.find(
    (p) => p.id === reservation.productId
  )

  if (product) {
    product.total -= 1
    product.reserved -= 1
  }

  return NextResponse.json(reservation)
}
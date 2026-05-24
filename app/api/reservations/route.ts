import { NextResponse } from "next/server"
import { reserveProduct } from "@/lib/store"

export async function POST(req: Request) {
  const body = await req.json()

  const reservation = await reserveProduct(
    body.productId
  )

  if (!reservation) {
    return NextResponse.json(
      { error: "Out of stock" },
      { status: 409 }
    )
  }

  return NextResponse.json(reservation)
}
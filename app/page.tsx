"use client"

import { useEffect, useState } from "react"

export default function Home() {
  const [products, setProducts] = useState<any[]>([])
  const [loading, setLoading] = useState(false)

  async function load() {
    const res = await fetch("/api/products-data")
    const data = await res.json()
    setProducts(data)
  }

  useEffect(() => {
    load()
  }, [])

  async function reserve(productId: string) {
    setLoading(true)

    const res = await fetch("/api/reservations", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ productId }),
    })

    const data = await res.json()

    setLoading(false)

    if (res.status === 409) {
      alert(data.error)
      return
    }

    window.location.href = `/reserve/${data.id}`
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg,#ff6ec4,#7873f5,#42e695)",
        padding: "40px",
        fontFamily: "Arial",
        animation: "bgmove 8s infinite alternate",
      }}
    >
      <style>{`
        @keyframes float {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
          100% { transform: translateY(0px); }
        }

        @keyframes glow {
          0% { box-shadow: 0 0 10px rgba(255,255,255,0.3); }
          50% { box-shadow: 0 0 30px rgba(255,255,255,0.7); }
          100% { box-shadow: 0 0 10px rgba(255,255,255,0.3); }
        }

        @keyframes bgmove {
          from {
            background-position: left;
          }
          to {
            background-position: right;
          }
        }
      `}</style>

      <h1
        style={{
          textAlign: "center",
          color: "white",
          fontSize: "56px",
          marginBottom: "10px",
          textShadow: "3px 3px 10px black",
        }}
      >
        🚀 Allo Inventory System
      </h1>

      <p
        style={{
          textAlign: "center",
          color: "white",
          fontSize: "20px",
          marginBottom: "50px",
        }}
      >
        Smart reservation platform for checkout flow
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit,minmax(320px,1fr))",
          gap: "30px",
        }}
      >
        {products.map((p) => {
          const available =
            p.total - p.reserved

          return (
            <div
              key={p.id}
              style={{
                background:
                  "rgba(255,255,255,0.15)",
                backdropFilter: "blur(10px)",
                borderRadius: "25px",
                padding: "30px",
                color: "white",
                animation:
                  "float 3s ease-in-out infinite, glow 3s infinite",
                transition: "0.3s",
                border:
                  "1px solid rgba(255,255,255,0.3)",
              }}
            >
              <h2
                style={{
                  fontSize: "32px",
                  marginBottom: "20px",
                }}
              >
                📦 {p.name}
              </h2>

              <div
                style={{
                  lineHeight: "2",
                  fontSize: "18px",
                }}
              >
                <p>
                  Total Units:
                  <b
                    style={{
                      color: "#ffe66d",
                    }}
                  >
                    {" "}
                    {p.total}
                  </b>
                </p>

                <p>
                  Reserved:
                  <b
                    style={{
                      color: "#ff9ff3",
                    }}
                  >
                    {" "}
                    {p.reserved}
                  </b>
                </p>

                <p>
                  Available:
                  <b
                    style={{
                      color: "#7bed9f",
                    }}
                  >
                    {" "}
                    {available}
                  </b>
                </p>
              </div>

              <button
                onClick={() => reserve(p.id)}
                disabled={loading}
                style={{
                  marginTop: "25px",
                  width: "100%",
                  padding: "16px",
                  borderRadius: "15px",
                  border: "none",
                  fontSize: "18px",
                  fontWeight: "bold",
                  cursor: "pointer",
                  background:
                    "linear-gradient(90deg,#f093fb,#f5576c)",
                  color: "white",
                  transition: "0.3s",
                }}
              >
                {loading
                  ? "Processing..."
                  : "✨ Reserve Now"}
              </button>
            </div>
          )
        })}
      </div>
    </div>
  )
}
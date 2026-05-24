"use client"

import { useEffect, useState } from "react"

export default function ReservePage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const [id, setId] = useState("")
  const [time, setTime] = useState(600)

  useEffect(() => {
    params.then((p) => {
      setId(p.id)
    })
  }, [params])

  useEffect(() => {
    const interval = setInterval(() => {
      setTime((t) => t - 1)
    }, 1000)

    return () => clearInterval(interval)
  }, [])
//print
  async function confirm() {
    const res = await fetch(
      `/api/reservations/${id}/confirm`,
      {
        method: "POST",
      }
    )
//code
    const data = await res.json()

    if (res.status === 410) {
      alert(data.error)
      return
    }
  
    alert("🎉 Purchase confirmed")
    window.location.href = "/"
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background:
          "linear-gradient(135deg,#00c6ff,#0072ff,#6a11cb)",
        fontFamily: "Arial",
      }}
    >
      <style>{`
        @keyframes pulse {
          0% { transform: scale(1); }
          50% { transform: scale(1.03); }
          100% { transform: scale(1); }
        }
      `}</style>

      <div
        style={{
          background: "rgba(255,255,255,0.15)",
          padding: "50px",
          borderRadius: "30px",
          color: "white",
          width: "450px",
          textAlign: "center",
          backdropFilter: "blur(12px)",
          animation: "pulse 2s infinite",
          boxShadow:
            "0 0 40px rgba(255,255,255,0.4)",
        }}
      >
        <h1
          style={{
            fontSize: "48px",
            marginBottom: "30px",
          }}
        >
          🛒 Checkout
        </h1>

        <div
          style={{
            background:
              "rgba(255,255,255,0.2)",
            padding: "20px",
            borderRadius: "20px",
            marginBottom: "30px",
            fontSize: "24px",
          }}
        >
          ⏳ Expires in{" "}
          <b style={{ color: "#ffe66d" }}>
            {time}s
          </b>
        </div>

        <button
          onClick={confirm}
          style={{
            width: "100%",
            padding: "18px",
            border: "none",
            borderRadius: "18px",
            fontSize: "20px",
            fontWeight: "bold",
            cursor: "pointer",
            background:
              "linear-gradient(90deg,#43e97b,#38f9d7)",
            color: "black",
          }}
        >
          ✅ Confirm Purchase
        </button>
      </div>
    </div>
  )
}
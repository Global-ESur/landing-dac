import { ImageResponse } from "next/og"

export const runtime = "edge"
export const alt = "IP.Arte - Licencias para uso de obras audiovisuales"
export const size = {
  width: 1200,
  height: 630,
}
export const contentType = "image/png"

export default async function Image() {
  return new ImageResponse(
    <div
      style={{
        background: "linear-gradient(135deg, #FF7700 0%, #5CB9F8 100%)",
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "80px",
      }}
    >
      <div
        style={{
          background: "white",
          borderRadius: "24px",
          padding: "60px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: "0 20px 60px rgba(0,0,0,0.3)",
        }}
      >
        <div
          style={{
            fontSize: 72,
            fontWeight: "bold",
            color: "#FF7700",
            marginBottom: "20px",
            textAlign: "center",
          }}
        >
          IP.Arte
        </div>
        <div
          style={{
            fontSize: 36,
            color: "#353D43",
            textAlign: "center",
            maxWidth: "900px",
            lineHeight: 1.4,
          }}
        >
          Licencias para uso de obras audiovisuales
        </div>
        <div
          style={{
            fontSize: 28,
            color: "#666",
            marginTop: "30px",
            textAlign: "center",
            maxWidth: "900px",
          }}
        >
          Hacé uso legal de tus pantallas y dale vida a tu negocio
        </div>
        <div
          style={{
            fontSize: 24,
            color: "#5CB9F8",
            marginTop: "20px",
            fontWeight: 600,
          }}
        >
          Empresa autorizada por DAC
        </div>
      </div>
    </div>,
    {
      ...size,
    },
  )
}

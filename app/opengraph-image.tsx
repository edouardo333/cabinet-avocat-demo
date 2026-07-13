import { ImageResponse } from "next/og";

export const runtime = "nodejs";
export const alt = "Côté Martineau, Avocats — Thetford Mines";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background:
            "linear-gradient(135deg, #0B1F3A 0%, #0B1F3A 55%, #112845 100%)",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 48,
            left: 48,
            right: 48,
            bottom: 48,
            border: "1px solid rgba(200,169,106,0.55)",
            display: "flex",
          }}
        />
        <div
          style={{
            display: "flex",
            width: 84,
            height: 2,
            background: "#C8A96A",
            marginBottom: 28,
          }}
        />
        <div
          style={{
            display: "flex",
            fontSize: 64,
            color: "#F7F5F2",
            letterSpacing: 2,
            fontWeight: 500,
          }}
        >
          Côté Martineau
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 30,
            color: "#C8A96A",
            letterSpacing: 8,
            marginTop: 4,
            textTransform: "uppercase",
          }}
        >
          Avocats
        </div>
        <div
          style={{
            display: "flex",
            width: 84,
            height: 2,
            background: "#C8A96A",
            marginTop: 28,
            marginBottom: 28,
          }}
        />
        <div
          style={{
            display: "flex",
            fontSize: 24,
            color: "#C9CDD4",
            letterSpacing: 1,
          }}
        >
          Médiation familiale · Droit criminel · Thetford Mines
        </div>
      </div>
    ),
    { ...size }
  );
}

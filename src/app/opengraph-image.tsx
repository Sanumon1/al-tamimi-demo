import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";

export const alt = "Al Tamimi Travels — Explore Kerala. Experience Happiness.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  let background = "";
  try {
    const file = await readFile(path.join(process.cwd(), "public", "images", "hero-kerala.jpg"));
    background = `data:image/jpeg;base64,${file.toString("base64")}`;
  } catch {
    background = "";
  }

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          backgroundColor: "#051a14",
          fontFamily: "sans-serif",
        }}
      >
        {background ? (
          <img
            src={background}
            width={1200}
            height={630}
            style={{ position: "absolute", inset: 0, objectFit: "cover" }}
          />
        ) : null}
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            backgroundImage:
              "linear-gradient(100deg, rgba(5,26,20,0.96) 0%, rgba(5,26,20,0.84) 46%, rgba(5,26,20,0.28) 100%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: -120,
            top: -140,
            width: 520,
            height: 520,
            borderRadius: 999,
            display: "flex",
            backgroundColor: "rgba(196,160,90,0.16)",
          }}
        />
        <div
          style={{
            position: "relative",
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "58px 72px 52px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div
              style={{
                width: 62,
                height: 62,
                borderRadius: 999,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: "#0d3a2c",
                border: "1.5px solid #c4a05a",
                color: "#e6cf99",
                fontSize: 24,
                fontWeight: 700,
                letterSpacing: 1,
              }}
            >
              AT
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span
                style={{
                  color: "#f8f5ed",
                  fontSize: 25,
                  fontWeight: 700,
                  letterSpacing: 4,
                }}
              >
                AL TAMIMI
              </span>
              <span
                style={{
                  color: "#e6cf99",
                  fontSize: 15,
                  fontWeight: 700,
                  letterSpacing: 7,
                  marginTop: 4,
                }}
              >
                TRAVELS
              </span>
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", maxWidth: 810 }}>
            <span
              style={{
                color: "#e6cf99",
                fontSize: 17,
                fontWeight: 700,
                letterSpacing: 5,
                textTransform: "uppercase",
              }}
            >
              Kerala · India
            </span>
            <span
              style={{
                color: "#ffffff",
                fontSize: 79,
                fontWeight: 700,
                lineHeight: 1.03,
                marginTop: 18,
                letterSpacing: -2,
              }}
            >
              Explore Kerala.
            </span>
            <span
              style={{
                color: "#f3dfae",
                fontSize: 62,
                fontStyle: "italic",
                lineHeight: 1.05,
                marginTop: 4,
                letterSpacing: -1,
              }}
            >
              Experience Happiness.
            </span>
            <div
              style={{
                display: "flex",
                marginTop: 30,
                height: 2,
                width: 120,
                backgroundColor: "#c4a05a",
              }}
            />
            <span
              style={{
                color: "rgba(248,245,237,0.72)",
                fontSize: 22,
                marginTop: 22,
              }}
            >
              Curated holidays, thoughtfully planned from Mukkom, Kozhikode.
            </span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              borderTop: "1px solid rgba(255,255,255,0.18)",
              paddingTop: 24,
            }}
          >
            <span style={{ color: "#e6cf99", fontSize: 22, fontWeight: 700 }}>
              +91 86065 44005
            </span>
            <span style={{ color: "rgba(248,245,237,0.6)", fontSize: 20 }}>
              altamimitravels.com
            </span>
          </div>
        </div>
      </div>
    ),
    size,
  );
}

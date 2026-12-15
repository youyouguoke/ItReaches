import { ImageResponse } from "next/og";

export const alt =
  "It Reaches Guide - Find the exact solution, every claim labeled by evidence level";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "center",
          padding: "80px",
          backgroundColor: "#0B0B0F",
          color: "#F5F5F5",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 28,
            fontWeight: 600,
            color: "#B91C1C",
            marginBottom: 32,
            letterSpacing: 2,
          }}
        >
          IT REACHES GUIDE
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 76,
            fontWeight: 700,
            lineHeight: 1.1,
          }}
        >
          Stuck in It Reaches?
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 52,
            fontWeight: 600,
            marginTop: 20,
          }}
        >
          Find the exact solution
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 28,
            marginTop: 40,
            color: "rgba(245, 245, 245, 0.75)",
          }}
        >
          Every claim labeled Verified, Community reported or Unverified
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}

import { ImageResponse } from "next/og";

export const runtime = "edge";

export const alt = "NoteBench - AI Lecture Notes Benchmark";
export const size = {
    width: 1200,
    height: 630,
};

export const contentType = "image/png";

export default async function Image() {
    return new ImageResponse(
        (
            <div
                style={{
                    height: "100%",
                    width: "100%",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    backgroundColor: "#09090b",
                    backgroundImage: "linear-gradient(to bottom right, #09090b, #18181b)",
                    fontFamily: "sans-serif",
                }}
            >
                <div
                    style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        marginBottom: 40,
                    }}
                >
                    {/* Logo SVG Inline */}
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 512 512"
                        width="140"
                        height="140"
                        fill="none"
                    >
                        <path
                            d="M80 48H320L432 160V464H80V48Z"
                            stroke="#8b5cf6"
                            strokeWidth="24" // Slightly thinner for cleaner look at this scale
                            strokeLinejoin="miter"
                            fill="none"
                        />
                        <path
                            d="M320 48V160H432"
                            stroke="#8b5cf6"
                            strokeWidth="24"
                            strokeLinejoin="miter"
                            fill="none"
                        />
                        <rect x="154" y="320" width="48" height="80" fill="#8b5cf6" />
                        <rect x="232" y="240" width="48" height="160" fill="#8b5cf6" />
                        <rect x="310" y="180" width="48" height="220" fill="#8b5cf6" />
                    </svg>
                </div>
                <div
                    style={{
                        fontSize: 84,
                        fontWeight: 800,
                        color: "white",
                        letterSpacing: "-0.04em",
                        marginBottom: 20,
                        display: "flex",
                        alignItems: "center",
                    }}
                >
                    NOTEBENCH
                </div>
                <div
                    style={{
                        fontSize: 32,
                        color: "#a1a1aa",
                        letterSpacing: "-0.01em",
                        textAlign: "center",
                        maxWidth: "80%",
                        lineHeight: 1.4,
                    }}
                >
                    AI Lecture Notes Benchmark
                </div>
                <div
                    style={{
                        position: "absolute",
                        bottom: 40,
                        display: "flex",
                        alignItems: "center",
                        gap: 12,
                    }}
                >
                    <div style={{ width: 8, height: 8, borderRadius: "50%", backgroundColor: "#8b5cf6" }} />
                    <div style={{ fontSize: 24, color: "#71717a" }}>Comparison of AI Models</div>
                </div>
            </div>
        ),
        {
            ...size,
        }
    );
}

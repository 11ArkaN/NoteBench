import { ImageResponse } from "next/og";

// Route segment config
export const runtime = "edge";

// Image metadata
export const size = {
    width: 32,
    height: 32,
};
export const contentType = "image/png";

// Image generation
export default function Icon() {
    return new ImageResponse(
        (
            // ImageResponse JSX element
            <div
                style={{
                    width: "100%",
                    height: "100%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                }}
            >
                {/* Simplified Logo Concept for 32x32: A purple stylized 'N' or block */}
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 512 512"
                    width="28"
                    height="28"
                    fill="none"
                >
                    <path
                        d="M80 48H320L432 160V464H80V48Z"
                        stroke="#8b5cf6"
                        strokeWidth="60"
                        strokeLinejoin="miter"
                        fill="none"
                    />
                    <rect x="154" y="320" width="100" height="80" fill="#8b5cf6" />
                </svg>
            </div>
        ),
        {
            // For convenience, we can re-use the exported icons size metadata
            // config to also set the ImageResponse's width and height.
            ...size,
        }
    );
}

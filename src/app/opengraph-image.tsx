import { ogSize, renderOg } from "@/lib/og/og-template";

export const alt = "AsterCrest — Technology should move businesses forward.";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOg({
    eyebrow: "AI · Software · Automation · Data",
    title: "Technology should move businesses forward.",
    subtitle: "An independent technology studio engineering AI solutions, custom software and automation systems.",
  });
}

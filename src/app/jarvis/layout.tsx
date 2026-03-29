import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Jarvis — Personal AI Agent",
  description:
    "Jarvis is a personal AI terminal agent by GetKNone. Ask anything.",
};

export default function JarvisLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="jarvis-root">
      {children}
    </div>
  );
}

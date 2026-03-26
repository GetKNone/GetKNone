import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Monthly Feedback | GetKNone",
  description:
    "Quick monthly feedback survey for GetKNone clients.",
  robots: "noindex, nofollow",
};

export default function SurveyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link
        rel="preconnect"
        href="https://fonts.gstatic.com"
        crossOrigin="anonymous"
      />
      <link
        href="https://fonts.googleapis.com/css2?family=Cabinet+Grotesk:wght@400;500;700;800&family=Be+Vietnam+Pro:wght@300;400;500&display=swap"
        rel="stylesheet"
      />
      {/* Hide site-wide nav and footer on the survey page */}
      <style
        dangerouslySetInnerHTML={{
          __html: `nav, footer { display: none !important; } main { padding-top: 0 !important; }`,
        }}
      />
      {children}
    </>
  );
}

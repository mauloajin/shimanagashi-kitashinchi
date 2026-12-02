import "./google-name.css";
import type { Metadata } from "next";
import "./globals.css";

const siteUrl = "https://shimanagashi-kitashinchi.vercel.app";
const title = "深夜食堂 しまながし 北新地 グルメ居酒屋 | 北新地・堂島の和食店";
const description = "北新地・堂島レジャービル4階。季節の魚や肉の一品から、揚げ物、〆の料理まで。夜の食事も、もう一杯の時間も、翌2時まで迎える和食の居酒屋です。";

const originalMetadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  alternates: {
    canonical: "/"
  },
  openGraph: {
    title,
    description,
    url: siteUrl,
    siteName: "深夜食堂 しまながし 北新地 グルメ居酒屋",
    locale: "ja_JP",
    type: "website", images: ["https://shimanagashi-kitashinchi.vercel.app/images/refresh-hero.jpg"]
  },
  twitter: {
    card: "summary",
    title,
    description
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}

export const metadata = {...originalMetadata, title:"深夜食堂 しまながし 北新地 グルメ居酒屋", openGraph:{...originalMetadata.openGraph,title:"深夜食堂 しまながし 北新地 グルメ居酒屋"},twitter:{...originalMetadata.twitter,title:"深夜食堂 しまながし 北新地 グルメ居酒屋"}};

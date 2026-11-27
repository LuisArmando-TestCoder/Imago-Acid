import type { Metadata, Viewport } from "next";
import type { JSX, ReactNode } from "react";
import { display, mono } from "./fonts";
import "./globals.scss";

export const metadata: Metadata = {
  title: "Imago — live shader passes for images and video",
  description: "Drop an image or a video, pick an effect, watch every shader pass land, export for the web.",
};

export const viewport: Viewport = { themeColor: "#09061a" };

export default function RootLayout({ children }: { readonly children: ReactNode }): JSX.Element {
  return (
    <html lang="en" className={`${display.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}

import type { Metadata } from "next";
import "./globals.css";
export const metadata:Metadata={title:"SKIEESTORE — Top Up Game & Voucher",description:"Top up game dan voucher favoritmu dengan mudah di SKIEESTORE."};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="id"><body>{children}</body></html>}
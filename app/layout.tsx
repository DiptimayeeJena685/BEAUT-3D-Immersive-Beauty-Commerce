import type {Metadata} from "next";
import "./globals.css";
import {Shell} from "@/components/Shell";
export const metadata:Metadata={title:{default:"BEAUTÉ 3D — Beauty, in a new dimension",template:"%s | BEAUTÉ 3D"},description:"An interactive luxury beauty portfolio experience. Explore recognizable beauty products in an original 3D studio."};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body><Shell>{children}</Shell></body></html>}

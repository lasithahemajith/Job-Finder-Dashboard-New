import "./globals.css"
import StoreProvider from "../store/provider"   // ✅ correct import
import { ThemeProvider } from "../context/ThemeContext"

export default function RootLayout({ children }: any) {
  return (
    <html lang="en">
      <body>
        <StoreProvider>
          <ThemeProvider>{children}</ThemeProvider>
        </StoreProvider>
      </body>
    </html>
  )
}
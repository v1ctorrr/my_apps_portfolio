import './globals.css'

export const metadata = {
  title: 'My Apps Portfolio',
  description: 'A portfolio showcasing my mobile applications',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}


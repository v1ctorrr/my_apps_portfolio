import './globals.css'

export const metadata = {
  title: 'Victor Olufemi | Mobile App Portfolio',
  description: 'Portfolio showcasing mobile applications: Chunkly, Leafy, BreakChain, and SkinClue. Explore innovative apps designed for learning, wellness, recovery, and skincare.',
  keywords: 'mobile apps, app development, iOS apps, Android apps, portfolio, Chunkly, Leafy, BreakChain, SkinClue',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}



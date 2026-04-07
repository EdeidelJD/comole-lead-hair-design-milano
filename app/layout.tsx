import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Hair Design Milano',
  description: 'Willkommen bei Hair Design Milano',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="de">
      <body style={{ margin: 0, padding: 0, overflowX: 'hidden' }}>
        {children}
      </body>
    </html>
  )
}

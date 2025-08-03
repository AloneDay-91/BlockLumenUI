import './globals.css'
import { Header } from '@/components/header'
import {ThemeProvider} from "@/components/theme-provider";

export const metadata = {
  title: 'BlockLumenUI - Collection de blocs UI modernes',
  description: 'Une collection de blocs UI modernes et réutilisables pour vos projets web. Copiez, collez et personnalisez en quelques secondes.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr">
      <body className="min-h-screen bg-background font-sans antialiased">
      <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
      >
        <Header />
        <main className="flex-1">
          {children}
        </main>
        <footer className="border-t">
          <div className="container mx-auto flex flex-col items-center justify-between gap-4 py-10 md:h-24 md:flex-row md:py-0">
            <div className="flex flex-col items-center gap-4 px-8 md:flex-row md:gap-2 md:px-0">
              <p className="text-center text-sm leading-loose text-muted-foreground md:text-left">
                Construit avec ❤️ pour vos projets web modernes.
              </p>
            </div>
          </div>
        </footer>
      </ThemeProvider>
      </body>
    </html>
  )
}

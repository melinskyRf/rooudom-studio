import { Outlet } from 'react-router'
import { HelmetProvider } from 'react-helmet-async'
import { StoreProvider } from './context/StoreContext'
import { Header } from './components/Header'
import { Footer } from './components/Footer'

export default function Root() {
  return (
    <HelmetProvider>
      <StoreProvider>
        <div className="min-h-screen bg-background text-foreground">
          <Header />
          <main>
            <Outlet />
          </main>
          <Footer />
        </div>
      </StoreProvider>
    </HelmetProvider>
  )
}

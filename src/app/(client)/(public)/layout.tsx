import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'

export default function PublicLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <div className="relative isolate">
      {/* Aurora backdrop so the floating glass navbar frosts over colour */}
      <div aria-hidden="true" className="aurora absolute inset-0 -z-10" />
      <Navbar />
      <main>{children}</main>
      <Footer />
    </div>
  )
}

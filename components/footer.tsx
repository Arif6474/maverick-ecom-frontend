import Link from "next/link"

const footerLinks = {
  shop: [
    { href: "/products?category=jeans", label: "Jeans" },
    { href: "/products?category=shirts", label: "Shirts" },
    { href: "/products?category=t-shirts", label: "T-Shirts" },
    { href: "/products?category=shoes", label: "Shoes" },
  ],
  support: [
    { href: "#", label: "Contact Us" },
    { href: "#", label: "Shipping & Returns" },
    { href: "#", label: "Size Guide" },
    { href: "#", label: "FAQs" },
  ],
  company: [
    { href: "#", label: "About Us" },
    { href: "#", label: "Careers" },
    { href: "#", label: "Sustainability" },
    { href: "#", label: "Press" },
  ],
}

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <h2 className="font-serif text-2xl font-semibold tracking-tight mb-4">MAVERICK</h2>
            <p className="text-sm text-primary-foreground/70 leading-relaxed">
              Premium men&apos;s fashion for the modern gentleman. Quality craftsmanship meets contemporary style.
            </p>
          </div>

          {/* Shop Links */}
          <div>
            <h3 className="text-sm font-semibold tracking-wide uppercase mb-4">Shop</h3>
            <ul className="space-y-3">
              {footerLinks.shop.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h3 className="text-sm font-semibold tracking-wide uppercase mb-4">Support</h3>
            <ul className="space-y-3">
              {footerLinks.support.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="text-sm font-semibold tracking-wide uppercase mb-4">Company</h3>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-primary-foreground/20">
          <p className="text-sm text-primary-foreground/50 text-center">
            © {new Date().getFullYear()} MAVERICK. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

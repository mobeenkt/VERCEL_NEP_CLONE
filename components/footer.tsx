import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import { Facebook, Twitter, Linkedin, Youtube, Mail, Phone, MapPin } from "lucide-react"

export function Footer() {
  const solutions = [
    { name: "Broadcast Services", href: "/solutions/broadcast-services" },
    { name: "Remote Production", href: "/solutions/remote-production" },
    { name: "Systems Integration", href: "/solutions/systems-integration" },
    { name: "Equipment Rental", href: "/solutions/equipment-rental" },
    { name: "Post Production", href: "/solutions/post-production" },
    { name: "Streaming Solutions", href: "/solutions/streaming-solutions" },
  ]

  const markets = [
    { name: "Sports Broadcasting", href: "/markets/sports-broadcasting" },
    { name: "Entertainment", href: "/markets/entertainment" },
    { name: "News & Current Affairs", href: "/markets/news-current-affairs" },
    { name: "Corporate Communications", href: "/markets/corporate-communications" },
  ]

  const company = [
    { name: "About Us", href: "/about" },
    { name: "Our Team", href: "/team" },
    { name: "Careers", href: "/careers" },
    { name: "News & Resources", href: "/resources" },
    { name: "Contact Us", href: "/contact" },
  ]

  const socialLinks = [
    { name: "Facebook", icon: Facebook, href: "#" },
    { name: "Twitter", icon: Twitter, href: "#" },
    { name: "LinkedIn", icon: Linkedin, href: "#" },
    { name: "YouTube", icon: Youtube, href: "#" },
  ]

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center mb-4">
              <div className="text-2xl font-bold">NEP</div>
              <div className="ml-1 text-2xl font-light text-primary-foreground/80">Group</div>
            </div>
            <p className="text-primary-foreground/80 mb-6 text-pretty">
              Leading provider of comprehensive solutions for broadcast and media production, delivering technical
              excellence that powers the world's most important content.
            </p>

            {/* Contact Info */}
            <div className="space-y-2 mb-6">
              <div className="flex items-center text-sm text-primary-foreground/80">
                <Phone className="h-4 w-4 mr-2" />
                +1 (555) 123-4567
              </div>
              <div className="flex items-center text-sm text-primary-foreground/80">
                <Mail className="h-4 w-4 mr-2" />
                info@nepgroup.com
              </div>
              <div className="flex items-center text-sm text-primary-foreground/80">
                <MapPin className="h-4 w-4 mr-2" />
                New York, NY | Los Angeles, CA
              </div>
            </div>

            {/* Social Links */}
            <div className="flex space-x-4">
              {socialLinks.map((social) => {
                const Icon = social.icon
                return (
                  <Link
                    key={social.name}
                    href={social.href}
                    className="text-primary-foreground/60 hover:text-accent transition-colors"
                    aria-label={social.name}
                  >
                    <Icon className="h-5 w-5" />
                  </Link>
                )
              })}
            </div>
          </div>

          {/* Solutions */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Solutions</h3>
            <ul className="space-y-2">
              {solutions.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-sm text-primary-foreground/80 hover:text-accent transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Markets */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Markets</h3>
            <ul className="space-y-2">
              {markets.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-sm text-primary-foreground/80 hover:text-accent transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Company</h3>
            <ul className="space-y-2">
              {company.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-sm text-primary-foreground/80 hover:text-accent transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Newsletter Signup */}
        <Separator className="my-8 bg-primary-foreground/20" />
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <h3 className="font-semibold text-lg mb-2">Stay Updated</h3>
            <p className="text-sm text-primary-foreground/80">
              Get the latest news and insights from the broadcast industry.
            </p>
          </div>
          <div className="flex w-full md:w-auto gap-2">
            <Input
              type="email"
              placeholder="Enter your email"
              className="bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/60"
            />
            <Button variant="secondary" className="bg-accent hover:bg-accent/90 text-accent-foreground">
              Subscribe
            </Button>
          </div>
        </div>

        {/* Copyright */}
        <Separator className="my-8 bg-primary-foreground/20" />
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-primary-foreground/60">
          <p>&copy; 2024 NEP Group. All rights reserved.</p>
          <div className="flex space-x-6">
            <Link href="/privacy" className="hover:text-accent transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-accent transition-colors">
              Terms of Service
            </Link>
            <Link href="/cookies" className="hover:text-accent transition-colors">
              Cookie Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

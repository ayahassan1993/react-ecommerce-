import { useLanguage } from "@/context/LanguageContext"
import {  Mail, MapPin, Phone } from "lucide-react"
import { Link } from "react-router-dom"
export function Footer() {
  const t = useLanguage().t
  return <footer className="bg-background">
    <div className="mx-auto flex  w-full max-w-7xl  py-20">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8">
        <div className="space-y-4 col-span-2">
          <h2 className="text-xl font-bold">{t.brand.store}</h2>
          <small>{t.footer.tagline}</small>
          <ul className="flex flex-col gap-2 mt-4">
            <li>
              <a className="flex items-center gap-2" href="#">
                <MapPin size={15} />
                <small>{t.footer.address}</small>
              </a>
            </li>
            <li>
              <a className="flex items-center gap-2" href="#">
                <Phone size={15} />
                <small>01100000000</small>
              </a>
            </li>
            <li>
              <a className="flex items-center gap-2" href="#">
                <Mail size={15} />
                <small>info@elegance.com</small>
              </a>
            </li>
          </ul>
        </div>
        <div className="space-y-4 col-span-1">
          <h3 className="text-lg font-medium">{t.footer.companyTitle}</h3>
          <ul className="flex flex-col gap-2">
            <li>
              <Link to="/about">
                {t.footer.about}
              </Link>
            </li>
            <li>
              <Link to="/contact">
                {t.footer.contact}
              </Link>
            </li>
            <li>
              <Link to="/store-location">
                {t.footer.storeLocation}
              </Link>
            </li>
            <li>
              <Link to="/faq">
                {t.footer.faq}
              </Link>
            </li>
          </ul>
        </div>
        <div className="space-y-4 col-span-1">
          <h3 className="text-lg font-medium">{t.footer.quickLinksTitle}</h3>
          <ul className="flex flex-col gap-2">
            <li>
              <Link to="/terms">
                {t.footer.terms}
              </Link>
            </li>
     
            <li>
              <Link to="/privacy">
                {t.footer.privacy}
              </Link>
            </li>
        
            <li>
              <Link to="/sale">
                {t.footer.sale}
              </Link>
            </li>
          
            <li>
              <Link to="/size-guide">
                {t.footer.sizeGuide}
              </Link>
            </li>
          </ul>
        </div>
        <div className="space-y-4 col-span-2">
          <h3 className="text-lg font-medium">{t.footer.newsletterTitle}</h3>
          <p className="text-sm text-muted-foreground">{t.footer.newsletterText}</p>
          <form className="flex items-center gap-2">
            <input type="email" placeholder={t.footer.newsletterPlaceholder} className="w-full p-2 rounded-md border border-input" />
            <button type="submit" className="px-5 p-2 rounded-md  bg-black text-white">{t.footer.subscribe}</button>
          </form>
          <p className="text-sm text-muted-foreground">{t.footer.newsletterNote}</p>
        </div>
      </div>
    </div>
  </footer>
}

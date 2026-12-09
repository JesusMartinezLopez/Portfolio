import { ArrowUp } from "lucide-react";
import Link from "next/link";
import { Brand, SocialLinks } from "@/components/ui/Primitives";
import { navigation, portfolio } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-main">
          <div className="footer-identity"><Brand /><div><strong>{portfolio.name}</strong><p>{portfolio.title}</p></div></div>
          <nav aria-label="Navegación del pie">
            {navigation.map((item) => <Link key={item.id} href={`/#${item.id}`}>{item.label}</Link>)}
            <Link href="/#contacto">Contacto</Link>
          </nav>
          <div className="footer-actions"><SocialLinks /><Link className="icon-button" href="/#inicio" aria-label="Volver al inicio"><ArrowUp size={18} aria-hidden="true" /></Link></div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} {portfolio.name}</span>
          <span>Diseñado y desarrollado por Jesús Martínez López.</span>
        </div>
      </div>
    </footer>
  );
}

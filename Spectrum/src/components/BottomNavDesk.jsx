import { Search, Headphones, User, ShoppingCart } from "lucide-react";
import "../assets/styles/NavDesktop.css";

export default function NavDesktop() {
  return (
    <nav className="nav-desktop">
      <div className="search-box">
        <Search size={18} />
        <input type="text" placeholder="Buscar produto" />
      </div>

      <button className="icon-btn">
        <Headphones size={20} />
      </button>

      <button className="login-btn">
        <User size={18} />
        Entrar
      </button>

      <button className="cart-btn">
        <ShoppingCart size={18} />
        Carrinho
      </button>
    </nav>
  );
}

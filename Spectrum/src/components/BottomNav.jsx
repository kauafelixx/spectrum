import { Search, Headphones, User, ShoppingCart } from "lucide-react";


function BottomNav() {
  return (
    <nav className="bottomNav">
      <button><Search size={20} /></button>
      <button><Headphones size={20} /></button>
      <button><User size={20} /></button>
      <button className="active"><ShoppingCart size={20}/></button>
    </nav>
  );
};

export default BottomNav;

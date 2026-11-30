import { Link } from "react-router-dom";

import SearchInput from "@/features/search/components/Search";
import AccountMenu from "@/features/auth/components/AccountMenu";
import CartLink from "@/features/cart/components/CartLink";

type HeaderTopProps = {
  logo: string;
};

export default function HeaderTop({ logo }: HeaderTopProps) {
  return (
    <div className="mb-5 flex justify-between">
    
      <div className="flex items-center gap-5">
    

        <Link to="/" className="flex flex-col justify-center">
          <img
            src={logo}
            alt="Kalinoo Shop"
            className="w-25"
          />
        </Link>
            <SearchInput />
      </div>
    
      <div className="flex items-center gap-2 sm:gap-3">
        <CartLink variant="header" />
        <AccountMenu variant="header" />
      </div>

     
    </div>
  );
}
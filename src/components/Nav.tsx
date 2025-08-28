import { headerLogo } from "../assets/images";
import { hamburger } from "../assets/icons";
import { navLinks } from "../constants";
const Nav = () => {
  return (
    <header className="padding-x py-8 absolute z-10 w-full">
      <nav className="flex justify-between items-center max-container ">
        <a href="/">
          <img src={headerLogo} width={130} height={29} alt="Logo" />
        </a>
        <ul className="flex-1 flex justify-center items-center gap-16 max-lg:hidden">
          {navLinks.map((items) => (
            <li key={items.label}>
              <a
                href={items.label}
                className="font-montserrat
                    leading-normal
                    text-lg 
                    text-slate-gray
                    "
              >
                {items.label}
              </a>
            </li>
          ))}
          <span
            className="leading-normal
            font-montserrat
             text-gray-900
          text-lg
          "
          >
            <a href="/" className="text-slate-gray font-semibold ">
              Sign in / Explore now
            </a>
          </span>
        </ul>
        {/* TODO add a logic when user click on it then nav will appire  */}
        <div className="hidden max-lg:block">
          <img src={hamburger} alt="hamburger" width={25} height={25} />
        </div>
      </nav>
    </header>
  );
};

export default Nav;

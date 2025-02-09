import LogoWhite from '@/assets/logo-white.png';
import { footerLinks } from '@/constants';

const Footer = () => {
  return (
    <footer className="bg-[#18161F] px-4 pt-8 md:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <div className="grid place-content-between gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <div className="">
            <img src={LogoWhite} alt="Blackpoint" className="mb-2 h-8 w-auto md:mb-4" />
            <p className="text-sm text-accent">
              Blackpoint is a decentralized peer-to-peer (P2P) marketplace that allows users to
              effortlessly buy and sell fiat currencies, cryptocurrencies, digital assets, virtual
              goods, and more. Transactions are conducted directly between buyers and sellers,
              eliminating the need for intermediaries or third-party involvement.
            </p>
          </div>

          <nav className="lg:col-start-3">
            <h3 className="text-lg font-semibold text-white md:mb-4">Quick Links</h3>
            <ul className="grid grid-cols-2 gap-1 sm:gap-4 md:gap-2">
              {footerLinks.map((link) => (
                <li key={link.text}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      window.location.href = link.href; // Forces a full page reload
                    }}
                    className="text-sm text-[#D5D5D5] transition-colors hover:text-white focus:text-white"
                  >
                    {link.text}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

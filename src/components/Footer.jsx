import Link from "next/link";
import { MdExplore } from "react-icons/md";
import { FaTwitter, FaFacebook, FaInstagram } from "react-icons/fa";
import Image from "next/image";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-800 dark:bg-gray-950 text-white pt-16 pb-8 px-4 border-t border-gray-700">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div className="col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <Link href="/" className="relative flex items-center shrink-0">
  <div className="relative h-14 w-48 md:h-16 md:w-64"> {/* Set a large, fixed frame */}
    <Image 
      src="/canaratales.png" 
      alt="Canara Tales Logo"
      fill // Fills the large frame defined above
      className="object-contain object-left scale-400 origin-left" // Zooms in by 10%
      priority 
    />
  </div>
</Link>
            </div>
            <p className="text-gray-400 leading-relaxed">
              Crafting your unforgettable journeys, one adventure at a time. Explore the world with confidence and style.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-white">Quick Links</h4>
            <ul className="space-y-3 text-gray-400">
              <li><Link href="/" className="hover:text-primary transition-colors">Home</Link></li>
              <li><Link href="#destinations" className="hover:text-primary transition-colors">Destinations</Link></li>
              <li><Link href="#about" className="hover:text-primary transition-colors">About Us</Link></li>
              <li><Link href="#contact" className="hover:text-primary transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Socials */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-white">Follow Us</h4>
            <div className="flex space-x-6">
              <Link href="https://www.instagram.com/canaratales?igsh=dHA3cjBhYmpvY3N3" className="text-gray-400 hover:text-white hover:bg-primary/20 p-2 rounded-full transition-all">
                <FaInstagram className="text-2xl" />
              </Link>
              <Link href="https://www.facebook.com/p/CanaraTales-61578741806238/" className="text-gray-400 hover:text-white hover:bg-primary/20 p-2 rounded-full transition-all">
                <FaFacebook className="text-2xl" />
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-8 text-center text-gray-500 text-sm">
          <p>© {currentYear} CanaraTales. All Rights Reserved.</p>
          <p className="mt-4 text-sm text-gray-400 tracking-wider font-sans">
            WEBSITE POWERED by <span className="text-white font-bold text-base ml-1" style={{ fontFamily: 'var(--font-montserrat)' }}>Zynqlabs</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
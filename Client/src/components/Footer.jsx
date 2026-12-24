import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-gray-950 text-gray-300">

      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-5 px-4 py-5 sm:px-6 md:grid-cols-3">

        {/* Brand */}
        <div>
          <h2 className="text-2xl font-bold text-white mb-3">
            Bhajan<span className="text-orange-500">Club.</span>
          </h2>

          <p className="text-sm text-gray-400 leading-7 max-w-sm">
            Experience the divine through devotional music,
            spiritual gatherings and peaceful celebrations.
          </p>

          <div className="mt-6 flex flex-wrap gap-x-4 gap-y-2">
            <a
              href="https://www.linkedin.com/in/anshul-gothwal-49609a269/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm hover:text-orange-500"
            >
              LinkedIn
            </a>
            <a
              href="https://anshul-portfolio-steel.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm hover:text-orange-500"
            >
              Portfolio
            </a>
            <a
              href="https://www.instagram.com/anshulgothwal_1206/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm hover:text-orange-500"
            >
              Instagram
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-white font-semibold mb-5">Quick Links</h3>

          <div className="flex flex-col gap-3 text-sm">
            <Link to="/" className="hover:text-orange-500">Home</Link>
            <Link to="/events" className="hover:text-orange-500">Events</Link>
            <Link to="/venues" className="hover:text-orange-500">Venues</Link>
            <Link to="/profile" className="hover:text-orange-500">Profile</Link>
          </div>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-white font-semibold mb-5">Get In Touch</h3>

          <p className="text-sm text-gray-400 mb-3">
            Have questions about bookings or events?
          </p>

          <p className="text-sm text-orange-500">
            support@bhajanclub.com
          </p>
        </div>

      </div>

      <div className="border-t border-gray-800 py-3 text-center text-sm text-gray-500">
        © 2026 BhajanClub. All rights reserved.
      </div>

    </footer>
  );
}

export default Footer;
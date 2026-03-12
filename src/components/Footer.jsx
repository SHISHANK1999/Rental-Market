const Footer = () => {
  return (
    <footer className="bg-slate-900 py-12 text-slate-200">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <h3 className="text-xl font-bold text-white">Show Rental Company</h3>
          <p className="mt-3 text-sm leading-6 text-slate-300">
            Professional event rentals, manpower, and setup services for seamless experiences.
          </p>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wide text-white">Quick Links</h4>
          <ul className="mt-3 space-y-2 text-sm text-slate-300">
            <li className="cursor-pointer transition hover:text-brand">Home</li>
            <li className="cursor-pointer transition hover:text-brand">Categories</li>
            <li className="cursor-pointer transition hover:text-brand">About</li>
            <li className="cursor-pointer transition hover:text-brand">Contact</li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wide text-white">Contact</h4>
          <ul className="mt-3 space-y-2 text-sm text-slate-300">
            <li>+1 (555) 904-2378</li>
            <li>support@showrental.com</li>
            <li>845 Market Street, San Francisco, CA</li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wide text-white">Follow Us</h4>
          <div className="mt-3 flex gap-3">
            {[
              { label: "Facebook", icon: "F" },
              { label: "Instagram", icon: "I" },
              { label: "LinkedIn", icon: "L" },
            ].map((social) => (
              <button
                key={social.label}
                aria-label={social.label}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-800 text-sm font-semibold text-white transition hover:bg-brand"
              >
                {social.icon}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto mt-10 max-w-7xl border-t border-slate-800 px-4 pt-6 text-center text-xs text-slate-400">
        © {new Date().getFullYear()} Show Rental Company. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;

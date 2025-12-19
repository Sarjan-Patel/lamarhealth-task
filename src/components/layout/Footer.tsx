export function Footer() {
  return (
    <footer className="bg-white border-t border-gray-100 py-8 sm:py-12 md:py-16">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 md:px-12 lg:px-20">
        <div className="flex flex-col md:flex-row md:justify-between gap-8 md:gap-12 mb-6 sm:mb-8">
          {/* Left side - Links */}
          <div className="grid grid-cols-2 md:grid-cols-2 gap-6 sm:gap-8 md:gap-12">
            {/* Product Section */}
            <div>
              <h4 className="text-sm font-semibold text-gray-900 mb-4">Product</h4>
              <ul className="space-y-2">
                <li>
                  <a href="#" className="text-sm text-gray-500 hover:text-gray-900 transition-colors">
                    Security
                  </a>
                </li>
              </ul>
            </div>

            {/* Company Section */}
            <div>
              <h4 className="text-sm font-semibold text-gray-900 mb-4">Company</h4>
              <ul className="space-y-2">
                <li>
                  <a href="#" className="text-sm text-gray-500 hover:text-gray-900 transition-colors">
                    About
                  </a>
                </li>
                <li>
                  <a href="#" className="text-sm text-gray-500 hover:text-gray-900 transition-colors">
                    Careers
                  </a>
                </li>
                <li>
                  <a href="#" className="text-sm text-gray-500 hover:text-gray-900 transition-colors">
                    Contact
                  </a>
                </li>
                <li>
                  <a href="#" className="text-sm text-gray-500 hover:text-gray-900 transition-colors">
                    Conference Content
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Right side - Branding Section */}
          <div className="md:text-right">
            <div className="mb-3 sm:mb-4">
              <span className="text-xl sm:text-2xl font-light tracking-tight text-gray-800">
                <span className="inline-flex items-center md:justify-end">
                  <span className="font-normal">L</span>
                  <span className="text-accent-500 font-medium">a</span>
                  <span className="font-normal">m</span>
                  <span className="text-accent-500 font-medium">a</span>
                  <span className="font-normal">r</span>
                  <span className="ml-1 sm:ml-1.5 font-normal">Health</span>
                </span>
              </span>
            </div>
            <p className="text-xs sm:text-sm text-gray-500 mb-3 sm:mb-4">
              A workflow that works with you.
            </p>
            <div className="flex items-center md:justify-end gap-4 sm:gap-6">
              <a href="#" className="text-xs sm:text-sm text-gray-500 hover:text-gray-900 transition-colors">
                Login
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 sm:pt-8 border-t border-gray-100 flex flex-col sm:flex-row justify-between items-center gap-3 sm:gap-4">
          <span className="text-xs text-gray-400 text-center sm:text-left">
            &copy; {new Date().getFullYear()} Lamar Health. All rights reserved.
          </span>
        </div>
      </div>
    </footer>
  );
}

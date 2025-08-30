import Link from "next/link";


const routes = [
  { href: "/", label: "Home" },
  { href: "/sites", label: "Разработка сайтов" },
  { href: "/automation", label: "Автоматизация бизнеса" },
  { href: "/integration", label: "Внедрение" },
  
  { href: "/contact", label: "оставть заявку", isButton: true },
];

export default function Header() {
  return (
    <header className="shadow-md   sticky top-0 z-50  bg-white">
      <nav className="max-w-7xl mx-auto flex items-center justify-between p-4">
        {/* Logo */}
        <Link href="/" className="flex items-center flex-col">
          <h1 className="text-5xl font-bold text-purple-600 hidden sm:inline">
            <span className="text-black">Simple</span>
            <br />
            Solutions
          </h1>
        </Link>

        {/* Nav links */}
        <div className="space-x-8 hidden md:flex items-center">
          {routes
            .filter((route) => route.href !== "/")
            .map((route) =>
              route.isButton ? (
                <Link key={route.href} href={route.href}>
                  <button className="px-5 w-[150px] py-2 rounded-full bg-purple-600 text-white font-medium   hover:bg-purple-400 hover:border-purple-700 transition">
                    {route.label}
                  </button>
                </Link>
              ) : (
                <Link
                  key={route.href}
                  href={route.href}
                  className="hover:text-purple-600 transition p-[19px]"
                >
                  {route.label}
                </Link>
              )
            )}
           
        </div>
      </nav>
    </header> 
  );
}

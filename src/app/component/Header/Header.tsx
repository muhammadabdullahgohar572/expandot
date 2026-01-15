import Image from "next/image";
import Link from "next/link";
import logo from "/public/logo.png";

export const Header = () => (
  <header className="flex shadow-md py-4 px-4 sm:px-10 bg-white min-h-[70px] tracking-wide relative z-50">
    <div className="flex flex-wrap items-center justify-between gap-5 w-full">
      <Link href="/" className="max-sm:hidden">
        <Image src={logo} alt="logo" width={110} height={36} />
      </Link>
      <a href="javascript:void(0)" className="hidden max-sm:block">
        <Image src={logo} alt="logo" width={110} height={36} />
      </a>

      <div id="collapseMenu"
        className="max-lg:hidden lg:!block max-lg:before:fixed max-lg:before:bg-black max-lg:before:opacity-50 max-lg:before:inset-0 max-lg:before:z-50">
        <ul
          className="lg:flex gap-x-4 max-lg:space-y-3 max-lg:fixed max-lg:bg-white max-lg:w-1/2 max-lg:min-w-[300px] max-lg:top-0 max-lg:left-0 max-lg:p-6 max-lg:h-full max-lg:shadow-md max-lg:overflow-auto z-50">
          <li className="mb-6 hidden max-lg:block">
            <a href="javascript:void(0)"><img src="https://readymadeui.com/readymadeui.svg" alt="logo" className="w-36" />
            </a>
          </li>
          <li className="max-lg:border-b max-lg:border-gray-300 max-lg:py-3 px-3"><Link href='/services'
            className="hover:text-orange-700 text-slate-900 block font-medium text-[15px]">Services</Link>
          </li>
          <li className="max-lg:border-b max-lg:border-gray-300 max-lg:py-3 px-3"><Link href='/career'
            className="hover:text-orange-700 text-slate-900 block font-medium text-[15px]">Careers</Link>
          </li>
          <li className="max-lg:border-b max-lg:border-gray-300 max-lg:py-3 px-3"><Link href='/blog'
            className="hover:text-orange-700 text-slate-900 block font-medium text-[15px]">Blog</Link>
          </li>
          <li className="max-lg:border-b max-lg:border-gray-300 max-lg:py-3 px-3"><Link href='/about'
            className="hover:text-orange-700 text-slate-900 block font-medium text-[15px]">About</Link>
          </li>
          <li className="max-lg:border-b max-lg:border-gray-300 max-lg:py-3 px-3"><Link href='/contact'
            className="hover:text-orange-700 text-slate-900 block font-medium text-[15px]">Contact us</Link>
          </li>
        </ul>
      </div>

      <div className="flex max-lg:ml-auto space-x-4">
        <button
          className="px-4 py-2 text-sm rounded-full font-medium cursor-pointer tracking-wide text-white border border-orange-600 bg-orange-600 hover:bg-orange-700 transition-all">Get Free Quote</button>

        <button id="toggleOpen" className="lg:hidden cursor-pointer">
          <svg className="w-7 h-7" fill="#000" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
            <path fillRule="evenodd"
              d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 15a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z"
              clipRule="evenodd"></path>
          </svg>
        </button>
      </div>
    </div>
  </header>
);

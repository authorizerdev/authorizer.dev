import { Menu, Popover, Transition } from "@headlessui/react";
import Link from "next/link";
import { FaChevronDown, FaGithub } from "react-icons/fa";
import { HiMenu } from "react-icons/hi";
import { REFS, START_PATH } from "../constants/links";
import { SOLUTIONS } from "../constants/nav";
import Logo from "./Logo";

const LINKS = [
  { label: "Compare", href: "/alternatives" },
  { label: "Docs", href: REFS.docs },
  { label: "Blog", href: REFS.blog },
  { label: "Discord", href: REFS.discord },
];

const linkClass = "text-[15px] font-medium text-slate-600 transition-colors hover:text-slate-900";

export default function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white">
      <nav
        aria-label="Main"
        className="mx-auto flex h-16 max-w-[1240px] items-center justify-between px-5 sm:px-8"
      >
        <div className="flex items-center gap-9">
          <Link href="/" className="flex items-center gap-2.5 text-slate-900">
            <Logo />
            <span className="font-wordmark text-lg font-semibold">Authorizer</span>
          </Link>
          <div className="hidden items-center gap-7 lg:flex">
            <Popover className="relative">
              <Popover.Button className={`flex items-center gap-1.5 ${linkClass}`}>
                Solutions <FaChevronDown className="text-[10px]" aria-hidden />
              </Popover.Button>
              <Transition
                enter="transition duration-100 ease-out"
                enterFrom="-translate-y-1 opacity-0"
                enterTo="translate-y-0 opacity-100"
                leave="transition duration-75 ease-in"
                leaveFrom="opacity-100"
                leaveTo="opacity-0"
              >
                <Popover.Panel className="absolute -left-4 top-9 w-[620px] rounded-xl border border-slate-200 bg-white p-3 shadow-lg">
                  {({ close }) => (
                    <ul className="grid grid-cols-2 gap-1">
                      {SOLUTIONS.map((s) => (
                        <li key={s.href}>
                          <Link
                            href={s.href}
                            onClick={() => close()}
                            className="block rounded-lg p-3 hover:bg-slate-50"
                          >
                            <span className="block text-sm font-semibold text-slate-900">{s.label}</span>
                            <span className="mt-0.5 block text-sm text-slate-500">{s.blurb}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </Popover.Panel>
              </Transition>
            </Popover>
            {LINKS.map((l) => (
              <Link key={l.href} href={l.href} className={linkClass}>
                {l.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={REFS.github}
            className="flex h-10 w-10 items-center justify-center rounded-lg text-xl text-slate-600 hover:text-slate-900"
            aria-label="Authorizer on GitHub"
          >
            <FaGithub />
          </a>
          <a
            href={START_PATH}
            className="hidden rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-700 sm:block"
          >
            Get started
          </a>
          <Menu as="div" className="relative lg:hidden">
            <Menu.Button className="flex h-10 w-10 items-center justify-center rounded-lg text-2xl text-slate-900">
              <span className="sr-only">Open menu</span>
              <HiMenu />
            </Menu.Button>
            <Menu.Items className="absolute right-0 top-12 max-h-[75vh] w-72 overflow-y-auto rounded-xl border border-slate-200 bg-white p-2 shadow-lg focus:outline-none">
              {[...SOLUTIONS, ...LINKS, { label: "Get started", href: START_PATH }].map((l) => (
                <Menu.Item key={l.href}>
                  {({ active }) => (
                    <Link
                      href={l.href}
                      className={`block rounded-lg px-3 py-2.5 text-[15px] font-medium text-slate-800 ${
                        active ? "bg-slate-100" : ""
                      }`}
                    >
                      {l.label}
                    </Link>
                  )}
                </Menu.Item>
              ))}
            </Menu.Items>
          </Menu>
        </div>
      </nav>
    </header>
  );
}

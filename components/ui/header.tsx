"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Logo from "./logo";
import ThemeToggle from "./theme-toggle";
import SearchBar from "./search";
import { useAppProvider } from "../providers/app-provider";
import Button from "../button";
import { useSession, signIn, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";

// ... (MenuIcon and CloseIcon components remain the same)
const MenuIcon = ({ onClick }: { onClick: () => void }) => (
  <button
    onClick={onClick}
    className="md:hidden text-foreground/80 hover:text-foreground"
  >
    <svg
      className="w-6 h-6"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      viewBox="0 0 24 24"
      stroke="currentColor"
    >
      <path d="M4 6h16M4 12h16m-7 6h7"></path>
    </svg>
  </button>
);
const CloseIcon = ({ onClick }: { onClick: () => void }) => (
  <button
    onClick={onClick}
    className="md:hidden text-foreground/80 hover:text-foreground"
  >
    <svg
      className="w-6 h-6"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M6 18L18 6M6 6l12 12"
      ></path>
    </svg>
  </button>
);

export default function Header() {
  const { data: session } = useSession();
  const { isMenuOpen, setIsMenuOpen, isSearchFocused, setIsSearchFocused } =
    useAppProvider();

  const [isScrolled, setIsScrolled] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const lastScrollY = useRef(0);
  const currentOffset = useRef(0);
  const ticking = useRef(false);
  const headerHeight = 80;

  const router = useRouter();

  const handleLogout = async () => {
    const idToken = (session as any)?.idToken;

    // Clear local session
    await signOut({ redirect: false });

    // Redirect to Duende logout
    if (process.env.NEXT_PUBLIC_DUENDE_ISSUER && idToken) {
      // Construct the end session URL
      const endSessionUrl = new URL(
        `${process.env.NEXT_PUBLIC_DUENDE_ISSUER}/connect/endsession`
      );

      // Add required parameters
      endSessionUrl.searchParams.set("id_token_hint", idToken);
      endSessionUrl.searchParams.set(
        "post_logout_redirect_uri",
        window.location.origin
      ); // Redirect back to home page after logout

      // Redirect the user
      window.location.href = endSessionUrl.toString();
    } else {
      // Fallback or error handling if issuer or id_token is not available
      // For example, just redirect to the home page.
      window.location.href = "/";
    }
  };

  useEffect(() => {
    const updateHeaderTransform = () => {
      const scrollY = window.scrollY;
      if (isMenuOpen || isSearchFocused) {
        if (headerRef.current) {
          headerRef.current.style.transform = "translateY(0px)";
        }
        ticking.current = false;
        return;
      }
      const deltaY = scrollY - lastScrollY.current;
      currentOffset.current += deltaY;
      currentOffset.current = Math.min(
        Math.max(currentOffset.current, 0),
        headerHeight
      );
      if (headerRef.current) {
        headerRef.current.style.transform = `translateY(-${currentOffset.current}px)`;
      }
      setIsScrolled(scrollY > 10);
      lastScrollY.current = scrollY;
      ticking.current = false;
    };

    const handleScroll = () => {
      if (!ticking.current) {
        window.requestAnimationFrame(updateHeaderTransform);
        ticking.current = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isMenuOpen, isSearchFocused]);

  useEffect(() => {
    if (isSearchFocused || isMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isSearchFocused, isMenuOpen]);

  return (
    <>
      {isSearchFocused && (
        <div
          className="fixed inset-0 z-40 bg-[#312f30]/10 backdrop-blur-sm"
          aria-hidden="true"
          onClick={() => setIsSearchFocused(false)} // This now controls everything
        />
      )}

      <header
        ref={headerRef}
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
          isScrolled || isMenuOpen || isSearchFocused
            ? "bg-background/40"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between gap-6">
            {/* Desktop: Left side */}
            <div className="hidden md:flex items-center gap-6">
              <Logo />
              <div className="w-full lg:min-w-lg max-w-lg">
                {/* ✅ Pass the focus state down to the SearchBar */}
                <SearchBar
                  onFocusChange={setIsSearchFocused}
                  isFocused={isSearchFocused}
                />
              </div>
            </div>
            {/* Desktop: Right side */}
            <div className="hidden md:flex items-center justify-end space-x-6">
              <nav>
                <ul className="flex items-center space-x-6">
                  <li>
                    <Link
                      href="/tour"
                      className="text-sm text-foreground/80 hover:text-foreground"
                    >
                      Tour
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/observations"
                      className="text-sm text-foreground/80 hover:text-foreground"
                    >
                      Observation
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="#"
                      className="text-sm text-foreground/80 hover:text-foreground"
                    >
                      Support
                    </Link>
                  </li>
                </ul>
              </nav>
              <div className="h-5 w-px bg-foreground/15"></div>
              <div className="flex items-center gap-4">
                <ThemeToggle />
                {session?.user ? (
                  <Button
                    onClick={() => handleLogout()}
                    variant="solid"
                    size="md"
                  >
                    Sign out
                  </Button>
                ) : (
                  <Button
                    onClick={() => signIn("duende")}
                    variant="solid"
                    size="md"
                  >
                    sign in
                  </Button>
                )}
                {/* <Link href="#" className="inline-flex items-center gap-1 text-sm font-medium rounded-full py-1 px-3 bg-foreground text-background hover:bg-foreground/80 transition">
                  Sign in
                </Link> */}
              </div>
            </div>
            {/* Mobile: Full-width container */}
            <div className="flex md:hidden w-full items-center justify-between ">
              <Logo />
              <div className="flex flex-1 items-center justify-end gap-2">
                <div className="w-full pl-4">
                  {/* ✅ Pass the focus state down to the SearchBar */}
                  <SearchBar
                    onFocusChange={setIsSearchFocused}
                    isFocused={isSearchFocused}
                  />
                </div>
                <ThemeToggle />
                {isMenuOpen ? (
                  <CloseIcon onClick={() => setIsMenuOpen(false)} />
                ) : (
                  <MenuIcon onClick={() => setIsMenuOpen(true)} />
                )}
              </div>
            </div>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden bg-background/90 backdrop-blur-sm pb-8">
            <nav className="mt-6 px-4 sm:px-6">
              <ul className="flex flex-col space-y-4">
                <li>
                  <Link
                    href="#"
                    className="block text-base text-foreground/80 hover:text-foreground"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    API
                  </Link>
                </li>
                <li>
                  <Link
                    href="#"
                    className="block text-base text-foreground/80 hover:text-foreground"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Docs
                  </Link>
                </li>
                <li>
                  <Link
                    href="#"
                    className="block text-base text-foreground/80 hover:text-foreground"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Support
                  </Link>
                </li>
              </ul>
            </nav>
            <div className="mt-6 px-4 sm:px-6">
              <div className="h-px bg-foreground/15 mb-6"></div>
              <Link
                href="#"
                className="w-full inline-flex justify-center items-center gap-1 text-sm font-medium rounded-full py-2 px-3 bg-foreground text-background hover:bg-foreground/80 transition"
              >
                Sign in
              </Link>
            </div>
          </div>
        )}
      </header>
    </>
  );
}

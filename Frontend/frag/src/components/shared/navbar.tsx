import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { navMidList } from "@/data/navbar";
import { Button } from "../ui/button";
import { Menu, UserRound, Search, Bookmark } from "lucide-react";

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <header className="sticky top-0 bg-white border-b-1 border-[#F2F2F7] backdrop-blur-sm z-50">
      <div className="container mx-auto px-4 py-4">
        <nav className="flex items-center justify-between">
          <img src="" alt="LOGO" />
          <div className="hidden md:flex items-center space-x-8">
            {navMidList.map((nav) => (
              <Link
                to={nav.path}
                className="text-gray-600 hover:text-black transition-colors front-medium"
                onClick={() => setIsOpen(false)}
              >
                {nav.name}
              </Link>
            ))}
          </div>
          <div className="flex items-center">
            {/* TODO:find a way to map this buttons */}
            {/* {personal.map((person) => (
              <Link to={person.path} className="relative p-2">
                {person.name}
              </Link>
            ))} */}
            <Link to="/" className="relative p-2">
              <UserRound className="g-6 w-6" />
            </Link>
            <Link to="/" className="relative p-2">
              <Search className="g-6 w-6" />
            </Link>
            <Link to="/" className="relative p-2">
              <Bookmark className="g-6 w-6" />
            </Link>
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild className="md:hidden">
                <Button variant="ghost" size="icon" aria-label="Menu">
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[65%] sm:w-[350px] pl-4">
                <div className="flex flex-col space-y-6 mt-6">
                  {navMidList.map((nav) => (
                    <Link
                      to={nav.path}
                      className="text-gray-600 hover:text-black transition-colors front-medium"
                      onClick={() => setIsOpen(false)}
                    >
                      {nav.name}
                    </Link>
                  ))}
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </nav>
      </div>
    </header>
  );
};

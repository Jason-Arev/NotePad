import { Link } from "react-router";
import { PlusIcon } from "lucide-react";

const Navbar = () => {
  return (
    <header className="bg-gradient-dark-purple border-b border-purple-500/30 shadow-lg">
      <div className="mx-auto max-w-6xl p-4">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-purple-300 font-mono tracking-tight drop-shadow-md">NotePad</h1>
          <div className="flex items-center gap-4">
            <Link to={"/create"} className="btn bg-btn-primary text-white border-none hover:bg-btn-secondary shadow-lg transform hover:scale-105 transition-all duration-200">
              <PlusIcon className="size-5" />
              <span>New Note</span>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
};
export default Navbar;
import { NotebookIcon } from "lucide-react";
import { Link } from "react-router";

const NotesNotFound = () => {
  return (
    <div className="flex flex-col items-center justify-center py-16 space-y-6 max-w-md mx-auto text-center">
      <div className="bg-gradient-to-br from-purple-800/50 to-blue-800/50 rounded-full p-8 shadow-lg border border-purple-500/30">
        <NotebookIcon className="size-10 text-purple-300" />
      </div>
      <h3 className="text-2xl font-bold text-purple-200">No notes yet</h3>
      <p className="text-purple-300/90 text-lg leading-relaxed">
        Ready to organize your thoughts? Create your first note to get started on your journey.
      </p>
      <Link to="/create" className="btn bg-btn-primary text-white border-none hover:bg-btn-secondary shadow-lg transform hover:scale-105 transition-all duration-200">
        Create Your First Note
      </Link>
    </div>
  );
};
export default NotesNotFound;
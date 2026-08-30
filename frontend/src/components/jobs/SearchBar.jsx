import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";

const SearchBar = ({ searchTerm, setSearchTerm }) => {
  return (
    <div className="relative w-full">
      <Search
        size={18}
        className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground"
      />

      <Input
        type="text"
        placeholder="Search by company, role or skills..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="pl-11 h-12 rounded-xl border-2 bg-background shadow-sm transition-all focus-visible:ring-2 focus-visible:ring-indigo-500"
      />
    </div>
  );
};

export default SearchBar;
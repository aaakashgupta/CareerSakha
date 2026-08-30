import { Search } from "lucide-react";

import { Input } from "@/components/ui/input";

const InternshipSearchBar = ({
  searchTerm,
  setSearchTerm,
}) => {
  return (
    <div className="relative w-full">
      <Search
        size={18}
        className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground"
      />

      <Input
        type="text"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        placeholder="Search by company, role or skills..."
        className="h-12 rounded-xl border-2 bg-background pl-11 shadow-sm transition-all focus-visible:ring-2 focus-visible:ring-primary"
      />
    </div>
  );
};

export default InternshipSearchBar;
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { useLocation } from "wouter";

interface SearchBarProps {
  placeholder?: string;
  large?: boolean;
}

export default function SearchBar({ placeholder = "Search attractions...", large = false }: SearchBarProps) {
  const [query, setQuery] = useState("");
  const [, setLocation] = useLocation();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      setLocation(`/search?q=${encodeURIComponent(query.trim())}`);
    }
  };

  return (
    <form onSubmit={handleSearch} className="w-full">
      <div className="relative">
        <Search className={`absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground ${large ? 'h-6 w-6' : 'h-5 w-5'}`} />
        <Input
          type="search"
          placeholder={placeholder}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className={`pl-12 pr-4 bg-background/80 backdrop-blur border-input ${
            large ? 'h-14 text-lg rounded-full' : 'h-10 rounded-md'
          }`}
          data-testid="input-search"
        />
      </div>
    </form>
  );
}

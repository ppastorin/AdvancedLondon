import { useQuery } from "@tanstack/react-query";
import { useSearch, Link } from "wouter";
import AttractionCard from "@/components/AttractionCard";
import SearchBar from "@/components/SearchBar";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Search as SearchIcon } from "lucide-react";
import type { Attraction, Category } from "@shared/schema";
import areasImage from "@assets/generated_images/Victorian_mews_street_London_4301363f.png";
import buildingsImage from "@assets/generated_images/Brutalist_London_building_e88be1e0.png";
import museumsImage from "@assets/generated_images/London_museum_interior_a9f1fa08.png";
import odditiesImage from "@assets/generated_images/Quirky_London_oddity_a6940348.png";
import parksImage from "@assets/generated_images/Beautiful_London_park_cafaf4dd.png";
import religiousImage from "@assets/generated_images/London_historic_church_312bbd46.png";
import shoppingImage from "@assets/generated_images/London_street_market_37446f42.png";
import viewsImage from "@assets/generated_images/London_skyline_panorama_f382f4dc.png";

const categoryImages: Record<Category, string> = {
  A: areasImage,
  B: buildingsImage,
  M: museumsImage,
  O: odditiesImage,
  P: parksImage,
  R: religiousImage,
  S: shoppingImage,
  V: viewsImage,
};

export default function SearchResults() {
  const searchParams = new URLSearchParams(useSearch());
  const query = searchParams.get("q") || "";

  const { data: results, isLoading } = useQuery<Attraction[]>({
    queryKey: [`/api/search?q=${encodeURIComponent(query)}`],
    enabled: !!query,
  });

  return (
    <div className="min-h-screen">
      {/* Search Header */}
      <section className="py-8 border-b bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/">
            <Button variant="ghost" size="sm" className="mb-6 gap-2" data-testid="button-back">
              <ArrowLeft className="h-4 w-4" />
              Back to Home
            </Button>
          </Link>
          
          <div className="max-w-2xl mx-auto space-y-6">
            <div>
              <h1 className="font-display text-3xl sm:text-4xl font-bold mb-3">
                Search Results
              </h1>
              {query && (
                <p className="text-lg text-muted-foreground">
                  Results for: <span className="font-semibold text-foreground">"{query}"</span>
                </p>
              )}
            </div>
            <SearchBar />
          </div>
        </div>
      </section>

      {/* Results */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {!query ? (
            <div className="text-center py-16 space-y-4">
              <SearchIcon className="h-16 w-16 text-muted-foreground mx-auto" />
              <h3 className="font-display text-2xl font-semibold">Start searching</h3>
              <p className="text-muted-foreground">Enter a search term to find attractions</p>
            </div>
          ) : isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array.from({ length: 6 }).map((_, i) => (
                <Skeleton key={i} className="h-96 rounded-lg" />
              ))}
            </div>
          ) : results && results.length > 0 ? (
            <>
              <p className="text-sm text-muted-foreground mb-6">
                Found {results.length} {results.length === 1 ? 'result' : 'results'}
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {results.map((attraction) => (
                  <AttractionCard 
                    key={attraction.id} 
                    attraction={attraction}
                    imageUrl={categoryImages[attraction.category]}
                  />
                ))}
              </div>
            </>
          ) : (
            <div className="text-center py-16 space-y-4">
              <SearchIcon className="h-16 w-16 text-muted-foreground mx-auto" />
              <h3 className="font-display text-2xl font-semibold">No results found</h3>
              <p className="text-muted-foreground">
                Try searching with different keywords or browse by category
              </p>
              <Link href="/">
                <Button variant="outline" className="mt-4">Browse Categories</Button>
              </Link>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

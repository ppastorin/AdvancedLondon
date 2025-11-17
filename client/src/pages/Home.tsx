import { useQuery } from "@tanstack/react-query";
import SearchBar from "@/components/SearchBar";
import CategoryCard from "@/components/CategoryCard";
import AttractionCard from "@/components/AttractionCard";
import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Map, MapPin, Building2, Users } from "lucide-react";
import type { Attraction, Category } from "@shared/schema";
import heroImage from "@assets/generated_images/Tower_Bridge_sunset_hero_bf9f22e5.png";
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

export default function Home() {
  const { data: attractions, isLoading } = useQuery<Attraction[]>({
    queryKey: ["/api/attractions"],
  });

  const { data: categories } = useQuery<{ category: Category; count: number }[]>({
    queryKey: ["/api/categories"],
  });

  const featuredAttractions = attractions?.slice(0, 6);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[500px] flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/60" />
        </div>
        
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center space-y-8">
          <div className="space-y-4">
            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-white tracking-tight">
              Discover Hidden London
            </h1>
            <p className="text-xl sm:text-2xl text-white/90 font-light max-w-2xl mx-auto">
              Explore curated locations, from iconic landmarks to secret gems
            </p>
          </div>
          
          <div className="max-w-2xl mx-auto">
            <SearchBar placeholder="Search for attractions, areas, museums..." large />
          </div>
          
          <div className="flex items-center justify-center gap-8 text-white/80 text-sm font-medium">
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4" />
              <span>{attractions?.length || 18}+ Locations</span>
            </div>
            <div className="flex items-center gap-2">
              <Building2 className="h-4 w-4" />
              <span>8 Categories</span>
            </div>
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4" />
              <span>Expert Curated</span>
            </div>
          </div>
        </div>
      </section>

      {/* Category Navigation */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 space-y-3">
            <h2 className="font-display text-4xl font-semibold">
              Explore by Category
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              From hidden areas to stunning views, discover London through eight unique perspectives
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories ? (
              categories.map(({ category, count }) => (
                <CategoryCard key={category} category={category} count={count} />
              ))
            ) : (
              Array.from({ length: 8 }).map((_, i) => (
                <Skeleton key={i} className="h-64 rounded-lg" />
              ))
            )}
          </div>
        </div>
      </section>

      {/* Featured Attractions */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 space-y-3">
            <h2 className="font-display text-4xl font-semibold">
              Must-See Locations
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Start your journey with these handpicked London treasures
            </p>
          </div>
          
          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array.from({ length: 6 }).map((_, i) => (
                <Skeleton key={i} className="h-96 rounded-lg" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredAttractions?.map((attraction) => (
                <AttractionCard 
                  key={attraction.id} 
                  attraction={attraction}
                  imageUrl={categoryImages[attraction.category]}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Map Preview Section */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="font-display text-4xl font-semibold">
                Explore by Location
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                View all attractions on an interactive map. See what's nearby, plan your route,
                and discover the perfect walking tour through London's hidden gems.
              </p>
              <Link href="/map">
                <Button size="lg" className="gap-2" data-testid="button-view-map">
                  <Map className="h-5 w-5" />
                  View Full Map
                </Button>
              </Link>
            </div>
            
            <div className="relative aspect-video rounded-lg overflow-hidden bg-muted border">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center space-y-4">
                  <Map className="h-16 w-16 text-muted-foreground mx-auto" />
                  <p className="text-sm text-muted-foreground">Interactive map coming soon</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

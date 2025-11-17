import { useQuery } from "@tanstack/react-query";
import { useRoute } from "wouter";
import AttractionCard from "@/components/AttractionCard";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { ArrowLeft, MapPin, Building2, GraduationCap, Sparkles, Trees, Church, ShoppingBag, Eye } from "lucide-react";
import { Link } from "wouter";
import type { Attraction, Category } from "@shared/schema";
import { categoryNames, categoryDescriptions } from "@shared/schema";
import areasImage from "@assets/generated_images/Victorian_mews_street_London_4301363f.png";
import buildingsImage from "@assets/generated_images/Brutalist_London_building_e88be1e0.png";
import museumsImage from "@assets/generated_images/London_museum_interior_a9f1fa08.png";
import odditiesImage from "@assets/generated_images/Quirky_London_oddity_a6940348.png";
import parksImage from "@assets/generated_images/Beautiful_London_park_cafaf4dd.png";
import religiousImage from "@assets/generated_images/London_historic_church_312bbd46.png";
import shoppingImage from "@assets/generated_images/London_street_market_37446f42.png";
import viewsImage from "@assets/generated_images/London_skyline_panorama_f382f4dc.png";

const categoryIcons: Record<Category, React.ComponentType<{ className?: string }>> = {
  A: MapPin,
  B: Building2,
  M: GraduationCap,
  O: Sparkles,
  P: Trees,
  R: Church,
  S: ShoppingBag,
  V: Eye,
};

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

export default function CategoryPage() {
  const [, params] = useRoute("/category/:category");
  const category = params?.category as Category;

  const { data: attractions, isLoading } = useQuery<Attraction[]>({
    queryKey: [`/api/attractions?category=${category}`],
    enabled: !!category,
  });

  if (!category || !categoryNames[category]) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center space-y-4">
          <h2 className="font-display text-2xl font-semibold">Category not found</h2>
          <Link href="/">
            <Button variant="outline">Return Home</Button>
          </Link>
        </div>
      </div>
    );
  }

  const Icon = categoryIcons[category];

  return (
    <div className="min-h-screen">
      {/* Category Header */}
      <section className="relative py-16 border-b bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/">
            <Button variant="ghost" size="sm" className="mb-6 gap-2" data-testid="button-back">
              <ArrowLeft className="h-4 w-4" />
              Back to Home
            </Button>
          </Link>
          
          <div className="flex items-start gap-6">
            <div className="hidden sm:block p-4 rounded-full bg-muted">
              <Icon className="h-12 w-12 text-primary" />
            </div>
            <div className="flex-1 space-y-4">
              <div>
                <h1 className="font-display text-4xl sm:text-5xl font-bold mb-3">
                  {categoryNames[category]}
                </h1>
                <p className="text-lg text-muted-foreground leading-relaxed max-w-3xl">
                  {categoryDescriptions[category]}
                </p>
              </div>
              
              {attractions && (
                <p className="text-sm text-muted-foreground font-medium">
                  {attractions.length} {attractions.length === 1 ? 'location' : 'locations'} in this category
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Attractions Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array.from({ length: 6 }).map((_, i) => (
                <Skeleton key={i} className="h-96 rounded-lg" />
              ))}
            </div>
          ) : attractions && attractions.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {attractions.map((attraction) => (
                <AttractionCard 
                  key={attraction.id} 
                  attraction={attraction}
                  imageUrl={categoryImages[category]}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-16 space-y-4">
              <Icon className="h-16 w-16 text-muted-foreground mx-auto" />
              <h3 className="font-display text-2xl font-semibold">No attractions found</h3>
              <p className="text-muted-foreground">Check back soon for new additions to this category.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

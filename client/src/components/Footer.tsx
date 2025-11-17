import { Link } from "wouter";
import { MapPin } from "lucide-react";

export default function Footer() {
  const categories = [
    { code: "A", name: "Areas" },
    { code: "B", name: "Buildings" },
    { code: "M", name: "Museums" },
    { code: "O", name: "Oddities" },
    { code: "P", name: "Parks" },
    { code: "R", name: "Religious" },
    { code: "S", name: "Shopping" },
    { code: "V", name: "Views" },
  ];

  return (
    <footer className="border-t bg-muted/30 mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <MapPin className="h-5 w-5 text-primary" />
              <span className="font-display text-lg font-semibold">Discover London</span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Your ultimate guide to hidden gems and iconic landmarks across London.
              Curated by Paolo Pastorino.
            </p>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">Categories</h3>
            <div className="grid grid-cols-2 gap-2">
              {categories.map((cat) => (
                <Link key={cat.code} href={`/category/${cat.code}`}>
                  <span className="text-sm text-muted-foreground hover:text-foreground hover-elevate px-2 py-1 rounded-md inline-block transition-colors cursor-pointer">
                    {cat.name}
                  </span>
                </Link>
              ))}
            </div>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">Explore</h3>
            <div className="space-y-2">
              <Link href="/">
                <span className="text-sm text-muted-foreground hover:text-foreground hover-elevate px-2 py-1 rounded-md inline-block transition-colors cursor-pointer">
                  Home
                </span>
              </Link>
              <Link href="/map">
                <span className="text-sm text-muted-foreground hover:text-foreground hover-elevate px-2 py-1 rounded-md inline-block transition-colors cursor-pointer block">
                  Map View
                </span>
              </Link>
            </div>
          </div>
        </div>
        
        <div className="mt-8 pt-8 border-t text-center text-sm text-muted-foreground">
          <p>© 2024 Discover London. Created by Paolo Pastorino.</p>
        </div>
      </div>
    </footer>
  );
}

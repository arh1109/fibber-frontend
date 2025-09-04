import React, { useMemo, useState } from "react";
import {
  Search,
  Filter,
  Bookmark,
  BookmarkCheck,
  MessageSquare,
  MapPin,
  Calendar,
  Tag,
} from "lucide-react";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Card, CardContent } from "./ui/card";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "./ui/dialog";
import { Textarea } from "./ui/textarea";

// --- Types ---
export type CategoryKey =
  | "antiques_collectibles"
  | "furniture"
  | "property_rent"
  | "auto_parts"
  | "miscellaneous"
  | "home_kitchen"
  | "women_clothing"
  | "men_clothing"
  | "electronics"
  | "garden_outdoor"
  | "tools_home_improvement";

export interface MarketplaceItem {
  id: string;
  name: string;
  price: number; // cents or whole currency — here we'll render as $X
  category: CategoryKey;
  location: string;
  isCar?: boolean;
  carMileage?: number; // miles
  banner: string; // image URL
  seller: string; // "@username"
  datePosted: string; // mm dd yyyy
  sold: boolean;
  soldPrice?: number;
  dateSold?: string; // mm dd yyyy
}

const CATEGORY_LABEL: Record<CategoryKey, string> = {
  antiques_collectibles: "Antiques & Collectibles",
  furniture: "Furniture",
  property_rent: "Property Rent",
  auto_parts: "Auto Parts",
  miscellaneous: "Miscellaneous",
  home_kitchen: "Home & Kitchen",
  women_clothing: "Women Clothing",
  men_clothing: "Men Clothing",
  electronics: "Electronics",
  garden_outdoor: "Garden & Outdoor",
  tools_home_improvement: "Tools & Home Improvement",
};

export function Marketplace() {
  const [query, setQuery] = useState("");
  const [saved, setSaved] = useState<Set<string>>(new Set());
  const [selected, setSelected] = useState<MarketplaceItem | null>(null);

  // Dummy seed (9 items for the 3×3 grid). Replace banner URLs later with stock photos.
  const [marketplace, setMarketplace] = useState<MarketplaceItem[]>([
    {
      id: "1",
      name: "IKEA Hemnes Dresser (White)",
      price: 120,
      category: "furniture",
      location: "Raleigh, NC",
      banner: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=900&auto=format&fit=crop",
      seller: "@sarah",
      datePosted: "08 28 2025",
      sold: false,
    },
    {
      id: "2",
      name: "Canon EOS M50 Mirrorless Kit",
      price: 350,
      category: "electronics",
      location: "Durham, NC",
      banner: "https://images.unsplash.com/photo-1519183071298-a2962be96f83?w=900&auto=format&fit=crop",
      seller: "@michael",
      datePosted: "08 29 2025",
      sold: false,
    },
    {
      id: "3",
      name: "Vintage Vinyl Records Lot (12)",
      price: 95,
      category: "antiques_collectibles",
      location: "Cary, NC",
      banner: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=900&auto=format&fit=crop",
      seller: "@james",
      datePosted: "08 25 2025",
      sold: true,
      soldPrice: 90,
      dateSold: "09 01 2025",
    },
    {
      id: "4",
      name: "DeWalt Drill Set (20V)",
      price: 150,
      category: "tools_home_improvement",
      location: "Apex, NC",
      banner: "https://images.unsplash.com/photo-1554924826-5e4b6162c9b4?w=900&auto=format&fit=crop",
      seller: "@buildit",
      datePosted: "08 26 2025",
      sold: false,
    },
    {
      id: "5",
      name: "Patio Bistro Set (3pc)",
      price: 180,
      category: "garden_outdoor",
      location: "Raleigh, NC",
      banner: "https://images.unsplash.com/photo-1542435503-956c469947f6?w=900&auto=format&fit=crop",
      seller: "@ivy",
      datePosted: "08 30 2025",
      sold: false,
    },
    {
      id: "6",
      name: "KitchenAid Stand Mixer",
      price: 220,
      category: "home_kitchen",
      location: "Chapel Hill, NC",
      banner: "https://images.unsplash.com/photo-1606813907291-76b67f0b0c47?w=900&auto=format&fit=crop",
      seller: "@bakerbee",
      datePosted: "08 27 2025",
      sold: true,
      soldPrice: 200,
      dateSold: "08 31 2025",
    },
    {
      id: "7",
      name: "Women’s Trench Coat (M)",
      price: 60,
      category: "women_clothing",
      location: "Raleigh, NC",
      banner: "https://images.unsplash.com/photo-1519741497674-611481863552?w=900&auto=format&fit=crop",
      seller: "@stylebyann",
      datePosted: "08 24 2025",
      sold: false,
    },
    {
      id: "8",
      name: "Mazda 3 Headlight Assembly (Pair)",
      price: 140,
      category: "auto_parts",
      location: "Morrisville, NC",
      banner: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=900&auto=format&fit=crop",
      seller: "@autoparts",
      datePosted: "08 20 2025",
      sold: false,
    },
    {
      id: "9",
      name: "Men’s Running Shoes (11)",
      price: 45,
      category: "men_clothing",
      location: "Raleigh, NC",
      banner: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=900&auto=format&fit=crop",
      seller: "@miles",
      datePosted: "08 22 2025",
      sold: true,
      soldPrice: 40,
      dateSold: "08 30 2025",
    },
  ]);

  const [newMarketplaceItem, setNewMarketplaceItem] = useState<Partial<MarketplaceItem>>({});

  // --- Handlers ---
  const toggleSave = (id: string) => {
    setSaved((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const handleCreateMarketplaceItem = (item: MarketplaceItem) => {
    setMarketplace((prev) => [item, ...prev]);
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return marketplace;
    return marketplace.filter((m) =>
      [m.name, CATEGORY_LABEL[m.category], m.location, m.seller]
        .join(" ")
        .toLowerCase()
        .includes(q)
    );
  }, [marketplace, query]);

  return (
    <div className="max-w-5xl mx-auto p-4 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-bold" style={{ fontSize: 22, color: "#111827" }}>
            Marketplace
          </h1>
          <p style={{ fontSize: 15, color: "#6B7280" }}>
            Browse local listings — buy, sell, and discover deals
          </p>
        </div>
      </div>

      {/* Search / Filter */}
      <div className="flex gap-4">
        <div className="flex-1 relative">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search items, categories, locations…"
            className="pl-10 rounded-full"
            style={{ fontSize: 15 }}
          />
        </div>
        <Button variant="outline" className="rounded-full">
          <Filter size={16} className="mr-2" />
          Filter
        </Button>
      </div>

      {/* Tabs: For Sale / Sold */}
      <Tabs defaultValue="for-sale" className="space-y-6">
        <TabsList className="grid w-full grid-cols-2 bg-gray-50">
          <TabsTrigger value="for-sale" className="flex items-center gap-2" style={{ fontSize: 15 }}>
            <Tag size={16} /> For Sale
          </TabsTrigger>
          <TabsTrigger value="sold" className="flex items-center gap-2" style={{ fontSize: 15 }}>
            <Calendar size={16} /> Sold
          </TabsTrigger>
        </TabsList>

        {/* For Sale grid */}
        <TabsContent value="for-sale">
          <Grid
            items={filtered.filter((m) => !m.sold)}
            saved={saved}
            onSave={toggleSave}
            onOpen={(item) => setSelected(item)}
          />
        </TabsContent>

        {/* Sold grid */}
        <TabsContent value="sold">
          <Grid
            items={filtered.filter((m) => m.sold)}
            saved={saved}
            onSave={toggleSave}
            onOpen={(item) => setSelected(item)}
          />
        </TabsContent>
      </Tabs>

      {/* Ad dialog */}
      <Dialog open={!!selected} onOpenChange={(open) => !open && setSelected(null)}>
        <DialogContent className="sm:max-w-2xl p-0 overflow-hidden">
          {selected && (
            <div className="grid md:grid-cols-2">
              {/* Left: Image */}
              <div className="bg-gray-100">
                <div className="aspect-square w-full overflow-hidden">
                  <img
                    src={selected.banner}
                    alt={selected.name}
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>

              {/* Right: Details */}
              <div className="p-6 space-y-4">
                <DialogHeader>
                  <DialogTitle className="text-xl">{selected.name}</DialogTitle>
                  <DialogDescription>
                    {CATEGORY_LABEL[selected.category]}
                  </DialogDescription>
                </DialogHeader>

                <div className="flex items-center gap-2">
                  <Badge variant="secondary">{CATEGORY_LABEL[selected.category]}</Badge>
                  <div className="flex items-center gap-1 text-sm text-gray-500">
                    <MapPin size={14} /> {selected.location}
                  </div>
                </div>

                <div className="text-2xl font-semibold">${selected.sold ? selected.soldPrice ?? selected.price : selected.price}</div>

                <div className="text-sm text-gray-500 flex items-center gap-2">
                  <Calendar size={14} />
                  <span>
                    {selected.sold ? `Sold: ${selected.dateSold}` : `Posted: ${selected.datePosted}`}
                  </span>
                </div>

                {selected.isCar && selected.carMileage && (
                  <div className="text-sm text-gray-600">Mileage: {selected.carMileage.toLocaleString()} mi</div>
                )}

                {/* Message box */}
                <div className="pt-2">
                  <p className="text-sm text-gray-600 mb-2">
                    Send <span className="font-medium">{selected.seller}</span> a message
                  </p>
                  <div className="flex items-start gap-2">
                    <Textarea
                      placeholder="Hi! Is this still available?"
                      className="min-h-[72px]"
                    />
                    <Button className="self-stretch rounded-xl" title="Send message">
                      <MessageSquare size={18} className="mr-1" />
                      Send
                    </Button>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2">
                  <Button
                    variant="outline"
                    className="rounded-full"
                    onClick={() => {
                      setSelected(null);
                    }}
                  >
                    Close
                  </Button>

                  <Button
                    variant={saved.has(selected.id) ? "secondary" : "default"}
                    className="rounded-full"
                    onClick={() => toggleSave(selected.id)}
                  >
                    {saved.has(selected.id) ? (
                      <>
                        <BookmarkCheck size={16} className="mr-2" /> Bookmarked
                      </>
                    ) : (
                      <>
                        <Bookmark size={16} className="mr-2" /> Bookmark
                      </>
                    )}
                  </Button>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

// --- Grid component ---
function Grid({
  items,
  saved,
  onSave,
  onOpen,
}: {
  items: MarketplaceItem[];
  saved: Set<string>;
  onSave: (id: string) => void;
  onOpen: (item: MarketplaceItem) => void;
}) {
  if (items.length === 0) {
    return (
      <div className="text-center py-12 text-gray-500">No items found</div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {items.map((m) => (
        <Card
          key={m.id}
          className="group overflow-hidden rounded-2xl cursor-pointer hover:shadow-md transition-shadow"
          onClick={() => onOpen(m)}
        >
          {/* Square image */}
          <div className="relative">
            <div className="aspect-square w-full overflow-hidden">
              <img src={m.banner} alt={m.name} className="h-full w-full object-cover" />
            </div>

            {/* Bookmark */}
            <button
              className="absolute top-3 right-3 rounded-full bg-white/90 p-2 shadow-sm hover:bg-white"
              onClick={(e) => {
                e.stopPropagation();
                onSave(m.id);
              }}
              aria-label={saved.has(m.id) ? "Remove bookmark" : "Add bookmark"}
            >
              {saved.has(m.id) ? (
                <BookmarkCheck size={18} className="text-blue-600" />
              ) : (
                <Bookmark size={18} className="text-gray-700" />
              )}
            </button>
          </div>

          <CardContent className="p-4">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <h3 className="truncate font-semibold" style={{ fontSize: 15, color: "#111827" }}>
                  {m.name}
                </h3>
                <div className="mt-1 flex items-center gap-2 text-sm text-gray-600">
                  <MapPin size={14} />
                  <span className="truncate">{m.location}</span>
                </div>
                <div className="mt-2 flex items-center gap-2">
                  <Badge variant="secondary" className="truncate">
                    {CATEGORY_LABEL[m.category]}
                  </Badge>
                  {m.sold ? (
                    <Badge variant="outline">Sold</Badge>
                  ) : null}
                </div>
              </div>
              <div className="text-right">
                <div className="font-semibold" style={{ fontSize: 16 }}>
                  ${m.sold ? m.soldPrice ?? m.price : m.price}
                </div>
                <div className="text-xs text-gray-500 mt-1">
                  {m.sold ? `Sold ${m.dateSold}` : `Posted ${m.datePosted}`}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

export const SEED_PRODUCTS = [
   {
      name: "Oversized Tee - Heavyweight Cotton 24s",
      price: 125000,
      image: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&q=80&w=500",
      rating: 4.9,
      category: "Apparel",
   },
   {
      name: "Artisan Mug - Matte Black Finish",
      price: 65000,
      image: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&q=80&w=500",
      rating: 4.9,
      category: "Home",
   },
   {
      name: "Canvas Tote Bag - Urban Series",
      price: 85000,
      image: "https://images.unsplash.com/photo-1597484662317-9bd7bdda2907?auto=format&fit=crop&q=80&w=500",
      rating: 4.7,
      category: "Accessories",
   },
   {
      name: "Signature Hoodie - Streetwear Cut",
      price: 285000,
      image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=500",
      rating: 4.8,
      category: "Apparel",
   },
];

export const STORES = [
   {
      id: 1,
      name: "InkKoe Pusat (Jakarta)",
      location: "Jakarta Selatan",
      rating: 4.9,
   },
   { id: 2, name: "InkKoe Bandung", location: "Bandung Wetan", rating: 4.8 },
   {
      id: 3,
      name: "Mitra Digital Surabaya",
      location: "Surabaya Pusat",
      rating: 4.7,
   },
   { id: 4, name: "Jogja Print Corner", location: "Yogyakarta", rating: 4.9 },
];

export const PRODUCT_TYPES = [
   { id: "tshirt", name: "Kaos Cotton 24s", price: 125000 },
   { id: "hoodie", name: "Hoodie Jumper", price: 285000 },
   { id: "totebag", name: "Totebag Kanvas", price: 85000 },
   { id: "mug", name: "Mug Keramik", price: 45000 },
];

export const formatRupiah = (number) =>
   new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
   }).format(number);

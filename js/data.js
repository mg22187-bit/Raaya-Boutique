// PRODUCT DATA — Owner: Person B.
// Prices are PLACEHOLDERS in LKR. Replace with the real products and prices from the business owner.
// Every product needs: id (unique number), name, category, price (a number), tag, image, description.
// Categories must be exactly: "Scrunchies", "Tote Bags" or "Wall Art".
const products = [
  { id: 1, name: "Rosie satin scrunchie", category: "Scrunchies", price: 450, tag: "A little favourite", description: "Soft satin scrunchie, gentle on your hair.", image: "https://images.unsplash.com/photo-1590736969955-71cc94901144?auto=format&fit=crop&w=700&q=85" },
  { id: 2, name: "Everyday canvas tote", category: "Tote Bags", price: 1800, tag: "Everyday essential", description: "A sturdy canvas tote for everyday errands.", image: "https://images.unsplash.com/photo-1590876881525-6c9e9f7d5f6e?auto=format&fit=crop&w=700&q=85" },
  { id: 3, name: "The Sunday art print", category: "Wall Art", price: 2500, tag: "For your walls", description: "A calm art print to brighten any wall.", image: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=700&q=85" },
  { id: 4, name: "Blush bow scrunchie", category: "Scrunchies", price: 500, tag: "Made with love", description: "A blush pink scrunchie with a sweet bow.", image: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?auto=format&fit=crop&w=700&q=85" },
  { id: 5, name: "Market day tote", category: "Tote Bags", price: 2000, tag: "Take me along", description: "Roomy tote made for market days.", image: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=700&q=85" },
  { id: 6, name: "Soft days wall print", category: "Wall Art", price: 2800, tag: "A happy little detail", description: "A soft, happy print for your favourite corner.", image: "https://images.unsplash.com/photo-1577083552431-6e5fd01aa342?auto=format&fit=crop&w=700&q=85" },
  { id: 7, name: "Petal pink scrunchie", category: "Scrunchies", price: 450, tag: "Sweet & simple", description: "A simple petal pink scrunchie.", image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=700&q=85" },
  { id: 8, name: "Little things tote", category: "Tote Bags", price: 1900, tag: "Your new favourite", description: "A tote that fits all your little things.", image: "https://images.unsplash.com/photo-1591561954557-26941169b49e?auto=format&fit=crop&w=700&q=85" }
];

function formatPrice(amount) {
  return "LKR " + Number(amount).toLocaleString("en-LK");
}

function getProduct(id) {
  return products.find(p => p.id === Number(id));
}

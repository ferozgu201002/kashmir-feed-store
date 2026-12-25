const SHOP_WHATSAPP_NUMBER = "919858829155";
const ADMIN_PIN = "1234"; // Change this PIN to secure your Admin / Host panel
const CART_KEY = "kashmir_feed_cart_v1";
const PRODUCTS_KEY = "kashmir_feed_products_v1";

// Your live Google Sheets CSV link
const SHEET_CSV_URL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vS-PhknuNFwEvV2D9EpkzAAFTZpc95PblLLU7V763wfZWbWz2Amex03misKJJoMylKyIQHENCH4sWZ-/pub?gid=1808085016&single=true&output=csv";

// Fallback catalog if a customer opens the app offline before the first sync
const DEFAULT_PRODUCTS = [
  { id: 1, name: "Khushk Gaas (Dry Grass / Hay)", local: "Khushk Gaas / Gaas", category: "Local Fodder", price: 320, stock: 50, unit: "Per Bale", desc: "Sun-dried meadow grass and hay bales ideal for winter feeding." },
  { id: 2, name: "Paddy Straw (Rice Straw)", local: "Paal / Dhaani Paal", category: "Local Fodder", price: 220, stock: 80, unit: "Per Bundle", desc: "Clean, dry rice straw used as daily roughage across Kashmiri dairies." },
  { id: 3, name: "Wheat Straw", local: "Kanak Toori / Toori", category: "Local Fodder", price: 480, stock: 40, unit: "Per Sack", desc: "Finely chopped dry wheat straw for balanced rumen digestion." },
  { id: 4, name: "Dried Maize Stalks", local: "Makai Gaas / Makai Karbi", category: "Local Fodder", price: 260, stock: 60, unit: "Per Bundle", desc: "Energy-rich dried corn stalks suitable for cattle and buffaloes." },
  { id: 5, name: "Maize Silage", local: "Packed Green Fodder", category: "Local Fodder", price: 450, stock: 45, unit: "Per 40kg Bag", desc: "Preserved, nutrient-dense green fodder for steady milk yield year-round." },
  { id: 6, name: "Wheat Bran", local: "Mota Chokar / Bareek Chokar", category: "Bran, Grains & Khal", price: 1050, stock: 35, unit: "50kg Bag", desc: "High-fiber wheat bran for digestion and healthy cattle feed mixing." },
  { id: 7, name: "Mustard Oil Cake", local: "Til-e-Khal / Sarson Khal", category: "Bran, Grains & Khal", price: 1450, stock: 30, unit: "50kg Bag", desc: "Traditional protein-rich oil cake for coat health and milk production." },
  { id: 8, name: "Cottonseed Oil Cake", local: "Binola Khal", category: "Bran, Grains & Khal", price: 1650, stock: 25, unit: "50kg Bag", desc: "Popular concentrate for increasing milk fat percentage." },
  { id: 9, name: "Pulse Husk (Churi)", local: "Moong Churi / Chana Churi", category: "Bran, Grains & Khal", price: 1300, stock: 25, unit: "50kg Bag", desc: "Easily digestible protein and energy supplement for milking cows." },
  { id: 10, name: "Crushed Maize", local: "Makai Dana / Makai Dalia", category: "Bran, Grains & Khal", price: 1200, stock: 30, unit: "50kg Bag", desc: "Coarse ground yellow corn for quick energy and weight gain." },
  { id: 11, name: "Mustard Seed Residue", local: "Sarson / Til-e-Beol", category: "Bran, Grains & Khal", price: 1150, stock: 20, unit: "50kg Bag", desc: "Rich oilseed residue for winter energy and warmth." },
  { id: 12, name: "Jaggery / Molasses", local: "Gur / Kakvi", category: "Bran, Grains & Khal", price: 90, stock: 100, unit: "Per Kg", desc: "Instant energy booster, especially beneficial during cold winter months." },
  { id: 13, name: "Rock Salt / Salt Licks", local: "Namak / Kala Namak", category: "Bran, Grains & Khal", price: 65, stock: 100, unit: "Per Kg", desc: "Essential mineral salt to improve appetite and water intake." },
  { id: 14, name: "Amul Cattle Feed", local: "Power Dan, Super Dan, Nutri Power, Calf Feed", category: "Packaged Brands", price: 1420, stock: 40, unit: "50kg Bag", desc: "Balanced pelleted feed range for high milk yield and calf growth." },
  { id: 15, name: "Dehkan Cattle Feed", local: "Dehkan 10000 / AEN Feed", category: "Packaged Brands", price: 1480, stock: 30, unit: "50kg Bag", desc: "High-protein balanced feed widely trusted by local dairy farms." },
  { id: 16, name: "Holstein Cattle Feed", local: "Xtra Milk Evergreen / Prime", category: "Packaged Brands", price: 1520, stock: 25, unit: "50kg Bag", desc: "Formulated for high-yielding cows to boost milk output." },
  { id: 17, name: "Godrej Cattle Feed", local: "Godrej Agrovet", category: "Packaged Brands", price: 1400, stock: 25, unit: "50kg Bag", desc: "Scientifically balanced pellets for overall dairy cattle nutrition." },
  { id: 18, name: "Sunjin / Suntec Feed", local: "Suntec ACE 8000", category: "Packaged Brands", price: 1460, stock: 20, unit: "50kg Bag", desc: "Premium pelleted feed for improved lactation and herd health." },
  { id: 19, name: "Tiwana Cattle Feed", local: "Tiwana Balanced Feed", category: "Packaged Brands", price: 1390, stock: 20, unit: "50kg Bag", desc: "Quality dairy ration for consistent milk fat and SNF." },
  { id: 20, name: "Shalimar Cattle Feed", local: "Shalimar", category: "Packaged Brands", price: 1320, stock: 30, unit: "50kg Bag", desc: "Popular regional feed brand for daily dairy maintenance." },
  { id: 21, name: "Chinar Feeds", local: "Chinar", category: "Packaged Brands", price: 1290, stock: 35, unit: "50kg Bag", desc: "Locally trusted cattle feed formulated for Kashmiri climate." },
  { id: 22, name: "Jhelum Feeds", local: "Jhelum", category: "Packaged Brands", price: 1280, stock: 30, unit: "50kg Bag", desc:

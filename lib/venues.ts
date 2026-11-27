export type Venue = {
  name: string;
  vibe: string;
  tag: string;
};

export type VenueCategory = "cafes" | "restaurants";

export const venuesByLocation: Record<string, Record<VenueCategory, Venue[]>> = {
  "Mira Road": {
    cafes: [
      { name: "Cafe Miranda", vibe: "Cozy Goan-style cafe; try the churros", tag: "Cafe" },
      { name: "Blue Tokai Coffee Roasters", vibe: "Reliable specialty coffee & bakes", tag: "Coffee" },
      { name: "711 Rest O' Cafe", vibe: "Aesthetic indoor-outdoor resto cafe", tag: "Cafe" },
      { name: "Thick Shake Club", vibe: "Over-the-top shakes & comfort bites", tag: "Shakes" },
      { name: "7 Bean", vibe: "Neighbourhood coffee stop", tag: "Coffee" },
    ],
    restaurants: [
      { name: "Midtown Kitchen & Bar", vibe: "Multi-cuisine date-night favourite", tag: "Multi-cuisine" },
      { name: "Regalia Dine N Bar", vibe: "Family lounge with Indian & Chinese", tag: "Family lounge" },
      { name: "Malhar Lunch Home", vibe: "Coastal seafood & Malvani flavours", tag: "Seafood" },
      { name: "Barrel & Grill", vibe: "Hearty North Indian grill & bar", tag: "Grill" },
      { name: "Ninjanos", vibe: "Indo-Chinese & Italian comfort food", tag: "Indo-Chinese" },
    ],
  },
  Andheri: {
    cafes: [
      { name: "August Cafe", vibe: "All-day breakfast & breezy alfresco seating", tag: "Brunch" },
      { name: "drnk apartment", vibe: "Moody, music-led cafe for long chats", tag: "Coffee" },
      { name: "Javaphile", vibe: "Proper coffee near Back Road, Versova", tag: "Coffee" },
      { name: "RumBabaa", vibe: "Coffee, vinyl & a cosy mezzanine", tag: "Coffee & vinyl" },
      { name: "Leaping Windows", vibe: "Comics library cafe in Versova", tag: "Quirky" },
    ],
    restaurants: [
      { name: "Little Door", vibe: "European-Mediterranean plates & garden vibes", tag: "European" },
      { name: "Yazu", vibe: "Pan-Asian sushi, ramen & cocktails", tag: "Pan-Asian" },
      { name: "The Flying Saucer", vibe: "Rooftop global food with quirky decor", tag: "Rooftop" },
      { name: "Kefi", vibe: "Greek island vibes & Mediterranean mezze", tag: "Mediterranean" },
      { name: "The Tanjore Tiffin Room", vibe: "South Indian comfort with a lovely bar menu", tag: "South Indian" },
    ],
  },
  Bandra: {
    cafes: [
      { name: "Subko Mary Lodge", vibe: "Specialty coffee in a restored Bandra bungalow", tag: "Coffee" },
      { name: "Boojee Cafe", vibe: "Sunlit brunch, bakery & famous hash browns", tag: "Brunch" },
      { name: "Candies", vibe: "Iconic Pali Hill cafe for lazy afternoons", tag: "Classic" },
      { name: "Chantilly", vibe: "Pastel cafe famous for hot chocolate & cookies", tag: "Dessert date" },
      { name: "Mokai 2.0", vibe: "Playful matcha bar & specialty coffee at Pali Naka", tag: "Matcha & coffee" },
    ],
    restaurants: [
      { name: "Bandra Born", vibe: "Playful modern Indian in a neon-lit room", tag: "Modern Indian" },
      { name: "Gigi", vibe: "Japanese-European plates & dramatic interiors", tag: "Date night" },
      { name: "Mezcalita Cantina", vibe: "Lively Mexican cantina with great tacos", tag: "Mexican" },
      { name: "Izumi", vibe: "Ramen & sushi loved across Mumbai", tag: "Japanese" },
      { name: "Scarlett House", vibe: "Candlelit bungalow with old-world romance", tag: "European" },
    ],
  },
  "Marine Drive": {
    cafes: [
      { name: "Mockingbird Cafe Bar", vibe: "Books, board games & coffee near Churchgate", tag: "Cafe bar" },
      { name: "Kyani & Co.", vibe: "Old-school Irani chai & bun maska since 1904", tag: "Irani" },
      { name: "Gaylord", vibe: "Churchgate institution for coffee & pastries", tag: "Classic" },
      { name: "Earth Cafe @ Churchgate", vibe: "Healthy bowls & smoothies near the sea", tag: "Healthy" },
      { name: "Salt Water Cafe", vibe: "European cafe classics near Marine Drive", tag: "European" },
    ],
    restaurants: [
      { name: "Pizza By The Bay", vibe: "Sea-facing pizza since 1968", tag: "Italian" },
      { name: "Dome, InterContinental", vibe: "Rooftop sea views & cocktails", tag: "Rooftop" },
      { name: "The Bay View", vibe: "Fine dining with a 180° bay view", tag: "Fine dine" },
      { name: "Geoffrey's", vibe: "Old-world English pub at Marine Plaza", tag: "Pub" },
      { name: "Nksha", vibe: "Art Deco North Indian opposite Churchgate", tag: "North Indian" },
    ],
  },
};

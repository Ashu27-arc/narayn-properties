export type Property = {
  slug: string;
  title: string;
  location: string;
  city: string;
  price: string;
  numericPrice: number;
  beds: number;
  baths: number;
  area: string;
  type: string;
  status: string;
  image: string;
  tag?: string;
  description: string;
};
export const properties: Property[] = [
  {
    slug: "skyline-residences",
    title: "Skyline Residences",
    location: "Sector 15, Faridabad",
    city: "Faridabad",
    price: "₹1.85 Cr",
    numericPrice: 18500000,
    beds: 3,
    baths: 3,
    area: "2,150 sq.ft.",
    type: "Apartment",
    status: "For Sale",
    tag: "Featured",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=85",
    description:
      "A thoughtfully designed residence with generous living spaces, refined finishes and beautiful natural light.",
  },
  {
    slug: "the-palm-villa",
    title: "The Palm Villa",
    location: "Surajkund Road, Faridabad",
    city: "Faridabad",
    price: "₹4.20 Cr",
    numericPrice: 42000000,
    beds: 4,
    baths: 5,
    area: "3,800 sq.ft.",
    type: "Villa",
    status: "For Sale",
    tag: "Luxury",
    image:
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=1200&q=85",
    description:
      "An elegant private villa with landscaped surroundings, premium materials and seamless indoor-outdoor living.",
  },
  {
    slug: "urban-heights",
    title: "Urban Heights",
    location: "NH-19 Highway, Mathura",
    city: "Mathura",
    price: "₹42,000 / mo",
    numericPrice: 42000,
    beds: 2,
    baths: 2,
    area: "1,350 sq.ft.",
    type: "Apartment",
    status: "For Sale",
    image:
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1200&q=85",
    description:
      "A bright, well-connected apartment with modern amenities and an efficient floor plan.",
  },
  {
    slug: "the-arc-office",
    title: "The Arc Offices",
    location: "Dholi Pyau, Mathura",
    city: "Mathura",
    price: "₹95,000 / mo",
    numericPrice: 95000,
    beds: 0,
    baths: 2,
    area: "1,900 sq.ft.",
    type: "Commercial",
    status: "For Sale",
    tag: "Prime Location",
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1200&q=85",
    description:
      "A flexible premium office suite in a sought-after business district, ideal for a growing team.",
  },
  {
    slug: "gardenia-apartments",
    title: "Gardenia Apartments",
    location: "Chhatikara Road, Vrindavan",
    city: "Vrindavan",
    price: "₹88 Lac",
    numericPrice: 8800000,
    beds: 3,
    baths: 2,
    area: "1,620 sq.ft.",
    type: "Apartment",
    status: "For Sale",
    image:
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1200&q=85",
    description:
      "A calm, family-friendly home with practical spaces, greenery and convenient everyday access.",
  },
  {
    slug: "serene-courtyard",
    title: "Serene Courtyard",
    location: "Prem Mandir Road, Vrindavan",
    city: "Vrindavan",
    price: "₹2.75 Cr",
    numericPrice: 27500000,
    beds: 3,
    baths: 4,
    area: "2,700 sq.ft.",
    type: "Villa",
    status: "For Sale",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200&q=85",
    description:
      "A private retreat combining contemporary architecture, warm textures and tranquil outdoor spaces.",
  },
];

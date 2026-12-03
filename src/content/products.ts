/**
 * What AIR LIFE sells and installs, shown with photos of their own jobs. Two brands:
 * Mitsubishi Electric (approved point of sale) and Hisense. Model series are only the
 * ones named in their own posts and graphics; no prices, capacities or warranty terms
 * are stated.
 */
type Text = { sq: string; en: string };

export type Product = {
  id: string;
  brand: string;
  name: Text;
  text: Text;
  photos: { src: string; alt: Text }[];
};

export const products: Product[] = [
  {
    id: "mitsubishi-murale",
    brand: "Mitsubishi Electric",
    name: { sq: "Kondicionerë murale", en: "Wall units" },
    text: {
      sq: "Kirigamine MSZ-LN në katër ngjyra (e bardhë natyrale, e bardhë perle, e kuqe rubin dhe e zezë oniks), si dhe seritë MSZ-EF, MSZ-AY, MSZ-AP, MSZ-HR dhe MSZ-DW. I shihni në murin e ekspozitës në showroom.",
      en: "The Kirigamine MSZ-LN in four colours (natural white, pearl white, ruby red and onyx black), and the MSZ-EF, MSZ-AY, MSZ-AP, MSZ-HR and MSZ-DW series. See them on the display wall in the showroom.",
    },
    photos: [{ src: "/photos/work/wall-unit-mitsubishi-cove-light-2.webp", alt: { sq: "Kondicioner muri Mitsubishi Electric i montuar nga Air Life nën një kornizë tavani të ndriçuar", en: "A Mitsubishi Electric wall unit installed by Air Life under a lit ceiling cove" } }],
  },
  {
    id: "mitsubishi-konsola-kaseta",
    brand: "Mitsubishi Electric",
    name: { sq: "Konsola dhe kaseta", en: "Floor consoles and cassettes" },
    text: {
      sq: "Konsola MFZ-KT, poshtë në mur, nën dritare ose aty ku muri lart nuk është i lirë, dhe kaseta MLZ-KP për tavan.",
      en: "The MFZ-KT floor console, for under a window or where the wall above is not free, and the MLZ-KP ceiling cassette.",
    },
    photos: [{ src: "/photos/work/floor-console-mitsubishi-warm-room.webp", alt: { sq: "Konsolë Mitsubishi Electric e montuar nga Air Life pranë një shtrati prej druri", en: "A Mitsubishi Electric floor console installed by Air Life beside a wooden bed frame" } }],
  },
  {
    id: "mitsubishi-multi",
    brand: "Mitsubishi Electric",
    name: { sq: "Multi split MXZ", en: "MXZ multi-split" },
    text: {
      sq: "Një njësi e jashtme për disa dhoma: nga MXZ-2F53 për dy njësi të brendshme deri te MXZ-5F me 5 dalje.",
      en: "One outdoor unit for several rooms: from the MXZ-2F53 for two indoor units to the MXZ-5F with five outlets.",
    },
    photos: [{ src: "/photos/work/outdoor-mitsubishi-stone-wall.webp", alt: { sq: "Njësi e jashtme Mitsubishi Electric mbi mbajtëse në një mur guri, montuar nga Air Life", en: "A Mitsubishi Electric outdoor unit on brackets on a stone wall, installed by Air Life" } }],
  },
  {
    id: "hisense",
    brand: "Hisense",
    name: { sq: "Split, multi split dhe VRF", en: "Split, multi-split and VRF" },
    text: {
      sq: "Njësi murale, konsola dhe multi split për shtëpi, si dhe sisteme VRF me kaseta tavani për ambiente më të mëdha.",
      en: "Wall units, floor consoles and multi-split for homes, and VRF systems with ceiling cassettes for larger spaces.",
    },
    photos: [{ src: "/photos/work/wall-unit-hisense-2026.webp", alt: { sq: "Kondicioner muri Hisense i montuar nga Air Life në një mur gri", en: "A Hisense wall unit installed by Air Life on a grey wall" } }],
  },
];

/** The systems AIR LIFE installs. `id` picks the sketch in the unit-types selector. */
export const unitTypes: { id: "wall" | "floor" | "cassette" | "multi" | "vrf" | "duct"; name: Text; text: Text; for: Text }[] = [
  { id: "wall", name: { sq: "Murale", en: "Wall-mounted" }, text: { sq: "Njësia klasike në mur, e përshtatshme për shumicën e dhomave.", en: "The classic unit on the wall, right for most rooms." }, for: { sq: "Shtëpi, zyra", en: "Homes, offices" } },
  { id: "floor", name: { sq: "Konsolë", en: "Console" }, text: { sq: "Vendoset poshtë në mur, nën dritare ose aty ku muri lart nuk është i lirë.", en: "Sits low on the wall, under a window or where the wall above is not free." }, for: { sq: "Shtëpi, dhoma gjumi", en: "Homes, bedrooms" } },
  { id: "cassette", name: { sq: "Kasetë", en: "Cassette" }, text: { sq: "Futet në tavan dhe e shpërndan ajrin në disa drejtime.", en: "Fits into the ceiling and spreads air in several directions." }, for: { sq: "Zyra, dyqane, ambiente të hapura", en: "Offices, shops, open-plan spaces" } },
  { id: "multi", name: { sq: "Multi split", en: "Multi-split" }, text: { sq: "Disa njësi të brendshme me një njësi të jashtme, secila dhomë me temperaturën e vet.", en: "Several indoor units on one outdoor unit, each room at its own temperature." }, for: { sq: "Apartamente, vila", en: "Apartments, villas" } },
  { id: "vrf", name: { sq: "VRF", en: "VRF" }, text: { sq: "Shumë njësi të brendshme në një sistem, secila me temperaturën e vet.", en: "Many indoor units on one system, each at its own temperature." }, for: { sq: "Zyra, biznese, shtëpi të mëdha", en: "Offices, businesses, large homes" } },
  { id: "duct", name: { sq: "Kanale", en: "Ducts" }, text: { sq: "Kanale nën tavan që largojnë ajrin e ndenjur, avujt dhe erërat jashtë ambientit.", en: "Ducts under the ceiling that take stale air, steam and smells out of the space." }, for: { sq: "Restorante, bare, kuzhina", en: "Restaurants, bars, kitchens" } },
];

/**
 * Rough sizing guide. A common rule of thumb, not a calculation: sun, height,
 * insulation and windows change it, so the final choice is confirmed with us.
 */
export const sizing: { area: string; btu: string }[] = [
  { area: "≈ 10–20 m²", btu: "9.000 BTU" },
  { area: "≈ 20–30 m²", btu: "12.000 BTU" },
  { area: "≈ 30–45 m²", btu: "18.000 BTU" },
  { area: "≈ 45–60 m²", btu: "24.000 BTU" },
];

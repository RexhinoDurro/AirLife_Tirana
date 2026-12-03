import type { Locale } from "@/i18n/config";
import type { VideoKey } from "./media";

/**
 * The six services, each with its own page, named the way AIR LIFE describes its work on
 * its sign and in its posts ("Projektim · Montim · Servis", "Sisteme kondicionimi &
 * ventilimi", "Monosplit · Multisplit", "Punime me sistemin VRF", "RIPARIME KONDICIONERI",
 * "Pastrimi profesional i kondicionerit", "punimin e paneleve P3"). Sources:
 * /home/claude/airlife/FACTS.md. No prices, delivery times or warranty lengths are stated:
 * the warranty depends on the brand and model, and their own line is "Çdo instalim ka
 * mbështetjen tonë 100%". General guidance (when a system makes sense, when to lay pipes)
 * is written as advice. Every photo is from their own Instagram.
 */
export const serviceSlugs = ["shitje-montim", "multi-split", "sisteme-vrf", "projektim", "servis-pastrim", "ventilim-kanale"] as const;
export type ServiceSlug = (typeof serviceSlugs)[number];

type Text = { sq: string; en: string };
type List = { sq: string[]; en: string[] };

export type Service = {
  slug: ServiceSlug;
  title: Text;
  /** Search phrase for the page title and H1. */
  seoTitle: Text;
  short: Text;
  intro: Text;
  /** Card photo; also the page opening when there is no video. */
  photo: string;
  photoAlt: Text;
  gallery: { src: string; alt: Text }[];
  video: VideoKey | null;
  /** Label for the (stock) clip, when there is one. */
  videoAlt?: Text;
  includes: List;
  signs: { title: Text; items: List };
  faqs: { q: Text; a: Text }[];
};

const illVideo = { sq: " (video ilustruese)", en: " (illustrative video)" };

export const services: Service[] = [
  {
    slug: "shitje-montim",
    title: { sq: "Kondicionerë: shitje dhe montim", en: "Air conditioners: sale and installation" },
    seoTitle: { sq: "Shitje dhe montim kondicionerësh në Tiranë", en: "Air conditioner sale and installation in Tirana" },
    short: {
      sq: "Mitsubishi Electric dhe Hisense, të zgjedhur me ju në showroom dhe të montuar nga ekipi ynë.",
      en: "Mitsubishi Electric and Hisense, chosen with you in the showroom and installed by our team.",
    },
    intro: {
      sq: "Jemi pikë shitje e aprovuar Mitsubishi Electric dhe shesim edhe Hisense. Zgjidhni kondicionerin në showroom-in tonë në Rrugën Ndre Mjeda, dhe ne e montojmë: tuba bakri të izoluar mirë, lidhje elektrike të mbrojtura dhe të testuara, dhe një montim i pastër brenda dhe jashtë shtëpisë.",
      en: "We are an approved Mitsubishi Electric point of sale and also sell Hisense. Choose the unit in our showroom on Rruga Ndre Mjeda and we install it: well-insulated copper lines, protected and tested electrical connections, and a clean installation inside and outside the home.",
    },
    photo: "/photos/work/wall-unit-mitsubishi-over-door.webp",
    photoAlt: { sq: "Kondicioner muri Mitsubishi Electric i montuar nga Air Life lart mbi një portë", en: "A Mitsubishi Electric wall unit installed by Air Life high over a doorway" },
    gallery: [
      { src: "/photos/work/wall-unit-mitsubishi-wood-slats.webp", alt: { sq: "Kondicioner muri Mitsubishi Electric mbi një panel me shufra druri", en: "A Mitsubishi Electric wall unit above a wooden slat panel" } },
      { src: "/photos/work/wall-unit-hisense-2026.webp", alt: { sq: "Kondicioner muri Hisense në një mur gri", en: "A Hisense wall unit on a grey wall" } },
      { src: "/photos/work/floor-console-mitsubishi-warm-room.webp", alt: { sq: "Konsolë Mitsubishi Electric pranë një shtrati prej druri", en: "A Mitsubishi Electric floor console beside a wooden bed frame" } },
      { src: "/photos/work/wall-unit-mitsubishi-cove-light.webp", alt: { sq: "Kondicioner muri Mitsubishi Electric nën një kornizë tavani të ndriçuar", en: "A Mitsubishi Electric wall unit under a lit ceiling cove" } },
      { src: "/photos/work/outdoor-mitsubishi-stone-wall-2.webp", alt: { sq: "Njësi e jashtme Mitsubishi Electric në murin e një oborri prej guri", en: "A Mitsubishi Electric outdoor unit on the wall of a stone courtyard" } },
      { src: "/photos/work/outdoor-hisense-bracket.webp", alt: { sq: "Njësi e jashtme Hisense mbi mbajtëse në një mur të errët", en: "A Hisense outdoor unit on a wall bracket against a dark wall" } },
    ],
    video: "cleaning",
    videoAlt: { sq: "Kondicioner muri që hap fletët e ajrit" + illVideo.sq, en: "A wall unit opening its louvres" + illVideo.en },
    includes: {
      sq: ["Këshillim i personalizuar për fuqinë dhe modelin sipas dhomës", "Kondicioner Mitsubishi Electric ose Hisense", "Montim i njësisë së brendshme dhe të jashtme", "Izolim me cilësi të lartë i tubacioneve të bakrit", "Lidhje elektrike të mbrojtura dhe të testuara", "Pastërti në montim dhe estetikë brenda e jashtë"],
      en: ["Personal advice on the power and the model for the room", "A Mitsubishi Electric or Hisense unit", "Installation of the indoor and the outdoor unit", "High-quality insulation on the copper lines", "Protected, tested electrical connections", "A clean job that looks right inside and out"],
    },
    signs: {
      title: { sq: "Çfarë të na tregoni kur kërkoni ofertë", en: "What to tell us when you ask for an offer" },
      items: {
        sq: ["Sipërfaqja e dhomës në m²", "Kati dhe zona", "Ku do të vendoset njësia e jashtme", "Marka, modeli ose ngjyra që preferoni, nëse keni një"],
        en: ["The room size in m²", "The floor and the area", "Where the outdoor unit will go", "The brand, model or colour you prefer, if you have one"],
      },
    },
    faqs: [
      { q: { sq: "Cilat marka shitni?", en: "Which brands do you sell?" }, a: { sq: "Mitsubishi Electric, si pikë shitje e aprovuar, dhe Hisense. Kondicionerët murale Mitsubishi Electric i shihni në murin e ekspozitës në showroom-in tonë në Rrugën Ndre Mjeda.", en: "Mitsubishi Electric, as an approved point of sale, and Hisense. You can see the Mitsubishi Electric wall units on the display wall of our showroom on Rruga Ndre Mjeda." } },
      { q: { sq: "A ka garanci?", en: "Is there a warranty?" }, a: { sq: "Çdo instalim ka mbështetjen tonë 100%. Afati i garancisë së kondicionerit varet nga marka dhe modeli: na pyesni dhe jua themi qartë para se të blini.", en: "Every installation has our 100% support. The warranty term on the unit depends on the brand and the model: ask us and we'll tell you clearly before you buy." } },
      { q: { sq: "A keni modele me Wi-Fi?", en: "Do you have Wi-Fi models?" }, a: { sq: "Po. Na pyesni për linjën me Wi-Fi të Mitsubishi Electric, me modelet MSZ-DW, MSZ-HR dhe MSZ-AY, që e komandoni edhe nga telefoni.", en: "Yes. Ask us about the Mitsubishi Electric Wi-Fi line, with the MSZ-DW, MSZ-HR and MSZ-AY models, which you can also control from your phone." } },
      { q: { sq: "A mund ta shoh kondicionerin para se ta blej?", en: "Can I see the unit before I buy?" }, a: { sq: "Po. Në showroom-in tonë të ri në Rrugën Ndre Mjeda keni modele të ndryshme murale, njësi të jashtme dhe këshillim të personalizuar.", en: "Yes. Our new showroom on Rruga Ndre Mjeda has a range of wall units, outdoor units and personal advice." } },
    ],
  },
  {
    slug: "multi-split",
    title: { sq: "Sisteme multi split", en: "Multi-split systems" },
    seoTitle: { sq: "Sistem multi split në Tiranë", en: "Multi-split systems in Tirana" },
    short: {
      sq: "Një njësi e jashtme për disa dhoma: Mitsubishi Electric MXZ dhe Hisense, me njësi murale ose konsola.",
      en: "One outdoor unit for several rooms: Mitsubishi Electric MXZ and Hisense, with wall units or floor consoles.",
    },
    intro: {
      sq: "Me multi split, disa njësi të brendshme punojnë me një njësi të jashtme: fasada mbetet e pastër dhe çdo dhomë ka kontrollin e vet. Montojmë sisteme Mitsubishi Electric MXZ, deri te njësia e jashtme MXZ-5F me 5 dalje, dhe multi split Hisense, me njësi murale, konsola ose të dyja bashkë.",
      en: "With multi-split, several indoor units run on one outdoor unit: the façade stays clean and every room has its own control. We install Mitsubishi Electric MXZ systems, up to the MXZ-5F outdoor unit with 5 outlets, and Hisense multi-split, with wall units, floor consoles or both.",
    },
    photo: "/photos/work/floor-console-hisense.webp",
    photoAlt: { sq: "Konsolë Hisense e një sistemi multi split, pranë derës së ballkonit, montuar nga Air Life", en: "A Hisense floor console on a multi-split system, beside a balcony door, installed by Air Life" },
    gallery: [
      { src: "/photos/work/outdoor-hisense-multi.webp", alt: { sq: "Njësia e jashtme Hisense e të njëjtit sistem multi split, mbi mbajtëse", en: "The Hisense outdoor unit of the same multi-split system, on a bracket" } },
      { src: "/photos/work/wall-unit-hisense-over-door.webp", alt: { sq: "Kondicioner muri Hisense i të njëjtit sistem, mbi një portë, ndërsa dhoma ishte ende në rikonstruksion", en: "A Hisense wall unit on the same system, over a door, while the room was still being renovated" } },
      { src: "/photos/work/piping-multi-split-corridor.webp", alt: { sq: "Tubacionet e fazës së parë për një multi split, të shtrira përgjatë korridorit deri te kutia në mur", en: "First-fix multi-split lines run along a corridor floor to a wall box" } },
    ],
    video: "multisplit",
    videoAlt: { sq: "Sallon i ndritshëm në një vilë moderne" + illVideo.sq, en: "A bright living room in a modern villa" + illVideo.en },
    includes: {
      sq: ["Vizitë dhe matje në objekt", "Zgjedhja e njësisë për çdo dhomë: murale ose konsolë", "Tubacionet e fazës së parë, gjatë ndërtimit ose rikonstruksionit", "Montimi i njësisë së jashtme dhe i njësive të brendshme", "Provë e plotë në çdo dhomë"],
      en: ["A visit and measurements on site", "Choosing the unit for each room: wall unit or floor console", "First-fix pipework, during construction or renovation", "Installation of the outdoor unit and the indoor units", "A full test in every room"],
    },
    signs: {
      title: { sq: "Multi split ka kuptim kur", en: "Multi-split makes sense when" },
      items: {
        sq: ["Keni disa dhoma për të ftohur ose ngrohur", "Nuk ka vend për shumë njësi në fasadë ose në ballkon", "Doni temperaturë të ndryshme në çdo dhomë", "Jeni duke ndërtuar ose rikonstruktuar"],
        en: ["You have several rooms to cool or heat", "There's no room for many units on the façade or the balcony", "You want a different temperature in each room", "You're building or renovating"],
      },
    },
    faqs: [
      { q: { sq: "Kur duhen vendosur tubat?", en: "When should the pipes go in?" }, a: { sq: "Më mirë në fazën e parë, para se të suvatohen muret dhe të mbyllet tavani, që tubat të mbeten të fshehura. Na telefononi sapo të keni planimetrinë.", en: "Ideally in the first phase, before plastering and ceilings, so the pipes stay hidden. Call us as soon as you have the floor plan." } },
      { q: { sq: "Sa dhoma mund të lidhen me një njësi të jashtme?", en: "How many rooms can one outdoor unit serve?" }, a: { sq: "Varet nga modeli. Për shembull, Mitsubishi Electric MXZ-5F ka 5 dalje. Për shumë ambiente ose disa kate ju propozojmë një sistem VRF.", en: "It depends on the model. The Mitsubishi Electric MXZ-5F, for example, has 5 outlets. For many spaces or several floors we propose a VRF system." } },
      { q: { sq: "A mund të kombinoj njësi murale me konsola?", en: "Can I mix wall units and floor consoles?" }, a: { sq: "Po. Kemi montuar për shembull multi split Hisense me dy njësi murale dhe një konsolë.", en: "Yes. We have installed, for example, a Hisense multi-split with two wall units and one floor console." } },
      { q: { sq: "A mund të ndez vetëm një dhomë?", en: "Can I run just one room?" }, a: { sq: "Po. Çdo njësi e brendshme ndizet dhe rregullohet më vete.", en: "Yes. Each indoor unit is switched on and set on its own." } },
    ],
  },
  {
    slug: "sisteme-vrf",
    title: { sq: "Sisteme VRF", en: "VRF systems" },
    seoTitle: { sq: "Sisteme VRF në Tiranë", en: "VRF systems in Tirana" },
    short: {
      sq: "VRF Hisense me kaseta tavani, për zyra, biznese dhe ambiente të mëdha: shumë njësi, një sistem.",
      en: "Hisense VRF with ceiling cassettes, for offices, businesses and large spaces: many units, one system.",
    },
    intro: {
      sq: "Sistemi VRF lidh shumë njësi të brendshme me një njësi të jashtme, dhe çdo ambient merr aq sa i duhet. Montojmë sisteme VRF Hisense me kaseta tavani: nga tubacionet e bakrit dhe degëzimet refnet, te vënia në punë e njësisë së jashtme në çati.",
      en: "A VRF system links many indoor units to one outdoor unit, and every space gets what it needs. We install Hisense VRF systems with ceiling cassettes: from the copper lines and refnet branches to commissioning the outdoor unit on the roof.",
    },
    photo: "/photos/work/vrf-cassette-track-lights.webp",
    photoAlt: { sq: "Kasetë tavani e një sistemi VRF, pranë ndriçuesve të zinj në binar, montuar nga Air Life", en: "A ceiling cassette on a VRF system, beside black track lights, installed by Air Life" },
    gallery: [
      { src: "/photos/work/vrf-cassettes-open-plan.webp", alt: { sq: "Dy kaseta tavani në një ambient të hapur me dritare të mëdha", en: "Two ceiling cassettes in an open-plan space with large windows" } },
      { src: "/photos/work/vrf-cassette-closeup.webp", alt: { sq: "Kasetë tavani me katër drejtime, e përfunduar", en: "A finished four-way ceiling cassette, close up" } },
      { src: "/photos/work/vrf-ceiling-piping-install.webp", alt: { sq: "Gjatë punës: tubacione të izoluara në tavanin prej betoni deri te trupi i kasetës", en: "During the work: insulated lines across the concrete ceiling to a cassette body" } },
      { src: "/photos/work/vrf-refnet-copper-branches.webp", alt: { sq: "Degëzime bakri (refnet) të salduara në tavan, para izolimit", en: "Brazed copper refnet branches on the ceiling, before insulation" } },
      { src: "/photos/work/vrf-outdoor-unit-hisense.webp", alt: { sq: "Njësia e jashtme VRF Hisense, me dy ventilatorë, në një çati me zhavorr", en: "The Hisense VRF outdoor unit, with two fans, on a gravel roof" } },
      { src: "/photos/work/vrf-outdoor-unit-open-commissioning.webp", alt: { sq: "Njësia e jashtme VRF me panelin e hapur gjatë vënies në punë", en: "The VRF outdoor unit with its front panel open during commissioning" } },
    ],
    video: "commercial",
    videoAlt: { sq: "Sallë mbledhjesh me njësi në tavan" + illVideo.sq, en: "A meeting room with units in the ceiling" + illVideo.en },
    includes: {
      sq: ["Vizitë dhe studim i planimetrisë", "Zgjedhja e njësive të brendshme dhe të jashtme", "Tubacione bakri dhe degëzime refnet, të salduara dhe të izoluara", "Kaseta tavani, të përshtatura me tavanin", "Vënie në punë me manometra dhe provë e plotë"],
      en: ["A visit and a study of the floor plan", "Choosing the indoor and outdoor units", "Copper lines and refnet branches, brazed and insulated", "Ceiling cassettes, fitted to the ceiling", "Commissioning with gauges and a full test"],
    },
    signs: {
      title: { sq: "VRF ka kuptim kur", en: "VRF makes sense when" },
      items: {
        sq: ["Keni shumë ambiente ose disa kate", "Doni kontroll të pavarur në çdo ambient", "Doni njësi të futura në tavan", "Fasada ose çatia ka vend për pak njësi"],
        en: ["You have many spaces or several floors", "You want independent control in every space", "You want units set into the ceiling", "The façade or roof has room for few units"],
      },
    },
    faqs: [
      { q: { sq: "Çfarë ndryshimi ka VRF nga multi split?", en: "How is VRF different from multi-split?" }, a: { sq: "VRF mban më shumë njësi të brendshme dhe tubacione më të gjata, prandaj përshtatet për zyra, biznese dhe shtëpi të mëdha.", en: "VRF takes more indoor units and longer pipe runs, so it suits offices, businesses and large homes." } },
      { q: { sq: "Me cilën markë punoni për VRF?", en: "Which brand do you use for VRF?" }, a: { sq: "Montojmë VRF Hisense me kaseta tavani, si në punimin tonë të shtatorit 2026. Na tregoni ambientin dhe ju propozojmë sistemin.", en: "We install Hisense VRF with ceiling cassettes, as on our September 2026 job. Tell us about the space and we'll propose the system." } },
      { q: { sq: "A punoni me planimetrinë e arkitektit?", en: "Do you work from the architect's floor plan?" }, a: { sq: "Po. Na e dërgoni dhe e projektojmë sistemin sipas saj.", en: "Yes. Send it to us and we'll design the system to fit it." } },
    ],
  },
  {
    slug: "projektim",
    title: { sq: "Projektim për shtëpi dhe biznese", en: "Design for homes and businesses" },
    seoTitle: { sq: "Projektim kondicionimi dhe ventilimi në Tiranë", en: "Air conditioning and ventilation design in Tirana" },
    short: {
      sq: "Para se të blini: fuqia, vendi i çdo njësie dhe rruga e tubave, të planifikuara sipas planimetrisë.",
      en: "Before you buy: the power, the place of every unit and the route of the pipes, planned from the floor plan.",
    },
    intro: {
      sq: "Projektim, montim, servis: projektimi vjen i pari. Për shtëpi dhe ambiente biznesi studiojmë planimetrinë dhe ambientin, zgjedhim sistemin (split, multi split, VRF ose ventilim) dhe planifikojmë rrugën e tubave dhe të kanaleve para se të nisin punimet.",
      en: "Design, installation, service: design comes first. For homes and business premises we study the floor plan and the space, choose the system (split, multi-split, VRF or ventilation) and plan the route of the pipes and ducts before the work starts.",
    },
    photo: "/photos/work/piping-multi-split-before-screed.webp",
    photoAlt: { sq: "Tubacione të izoluara për një multi split, të shtruara para betonimit, nga Air Life", en: "Insulated multi-split lines laid by Air Life before the screed" },
    gallery: [
      { src: "/photos/work/floor-console-residence-panelled-wall.webp", alt: { sq: "Konsolë Mitsubishi Electric e futur në një mur me panele klasike", en: "A Mitsubishi Electric floor console set into a classic panelled wall" } },
      { src: "/photos/work/floor-console-residence-walnut.webp", alt: { sq: "Konsolë në një rezidencë moderne, pranë një muri me dollapë arre", en: "A floor console in a modern residence, beside a wall of walnut cupboards" } },
      { src: "/photos/work/wall-unit-mitsubishi-cove-light-2.webp", alt: { sq: "Kondicioner muri Mitsubishi Electric nën një kornizë tavani të ndriçuar", en: "A Mitsubishi Electric wall unit under a lit ceiling cove" } },
    ],
    video: "hero",
    videoAlt: { sq: "Sallë ngrënieje me një kasetë në tavan" + illVideo.sq, en: "A dining room with a ceiling cassette" + illVideo.en },
    includes: {
      sq: ["Vizitë dhe matje në objekt", "Studim i planimetrisë ose i projektit të arkitektit", "Zgjedhja e sistemit dhe e fuqisë për çdo ambient", "Vendi i çdo njësie dhe rruga e tubave dhe e kanaleve", "Ofertë e qartë para se të nisim"],
      en: ["A visit and measurements on site", "A study of the floor plan or the architect's drawings", "Choosing the system and the power for every space", "The place of every unit and the route of the pipes and ducts", "A clear offer before we start"],
    },
    signs: {
      title: { sq: "Projektimi ka kuptim kur", en: "Design makes sense when" },
      items: {
        sq: ["Po ndërtoni ose rikonstruktoni", "Keni shumë dhoma ose disa kate", "Hapni një zyrë, dyqan ose restorant", "Doni që njësitë dhe tubat të përshtaten me interierin"],
        en: ["You're building or renovating", "You have many rooms or several floors", "You're opening an office, shop or restaurant", "You want the units and pipes to fit the interior"],
      },
    },
    faqs: [
      { q: { sq: "A më duhet projektim për një kondicioner?", en: "Do I need a design for one air conditioner?" }, a: { sq: "Për një dhomë zakonisht mjafton një vizitë ose disa foto për të zgjedhur fuqinë dhe vendin. Projektimi ka më shumë rëndësi për multi split, VRF dhe ventilim.", en: "For one room, a visit or a few photos are usually enough to choose the power and the place. Design matters more for multi-split, VRF and ventilation." } },
      { q: { sq: "Kur duhet t'ju kontaktoj?", en: "When should I contact you?" }, a: { sq: "Sa më herët, mundësisht para se të suvatohen muret dhe të mbyllet tavani, që tubat dhe kanalet të mbeten të fshehura.", en: "As early as possible, ideally before plastering and ceilings, so the pipes and ducts can stay hidden." } },
      { q: { sq: "A punoni me arkitektin tim?", en: "Do you work with my architect?" }, a: { sq: "Po. Na dërgoni planimetrinë ose projektin dhe e përshtatim sistemin me të.", en: "Yes. Send us the floor plan or the drawings and we'll fit the system to them." } },
    ],
  },
  {
    slug: "servis-pastrim",
    title: { sq: "Servis, riparim dhe pastrim profesional", en: "Service, repair and professional cleaning" },
    seoTitle: { sq: "Servis dhe pastrim kondicionerësh në Tiranë", en: "Air conditioner service and cleaning in Tirana" },
    short: {
      sq: "Konstatim defekti, mbushje me gaz, riparime dhe pastrim i njësisë së brendshme dhe të jashtme.",
      en: "Fault finding, gas recharge, repairs, and cleaning of the indoor and outdoor unit.",
    },
    intro: {
      sq: "Pastrimi profesional i kondicionerit nuk është luks, është domosdoshmëri për shëndetin dhe faturën tuaj. Pastrojmë njësinë e brendshme dhe të jashtme me solucionet përkatëse, heqim e lajmë filtrat dhe rrotat e ventilatorit, dhe kujdesemi për riparimet: konstatim defekti, mbushje me gaz dhe ndërrim kondensatori.",
      en: "Professional air conditioner cleaning isn't a luxury, it's a necessity for your health and your bill. We clean the indoor and outdoor unit with the right solutions, take out and wash the filters and the fan rollers, and handle repairs: fault finding, gas recharge and capacitor replacement.",
    },
    photo: "/photos/work/service-gauges-commissioning.webp",
    photoAlt: { sq: "Manometra dhe tuba të lidhur te një njësi e jashtme në çati, gjatë kontrollit të presionit", en: "Gauges and hoses connected at an outdoor unit on a roof, during a pressure check" },
    gallery: [
      { src: "/photos/work/cleaning-dirty-indoor-unit.webp", alt: { sq: "Para pastrimit: pluhur dhe myk te ventilatori dhe fletët e një njësie të brendshme", en: "Before cleaning: dust and mould on the fan and louvres of an indoor unit" } },
      { src: "/photos/work/cleaning-filter-washing.webp", alt: { sq: "Larja e filtrit të ajrit me presion uji", en: "Washing an air filter with a spray nozzle" } },
      { src: "/photos/work/outdoor-hisense-multi-piping.webp", alt: { sq: "Tuba manometrash të lidhur te njësia e jashtme Hisense e një multi split", en: "Gauge hoses connected at the Hisense outdoor unit of a multi-split" } },
    ],
    video: "gas",
    videoAlt: { sq: "Ventilatori i një njësie të jashtme në punë" + illVideo.sq, en: "The fan of an outdoor unit running" + illVideo.en },
    includes: {
      sq: ["Konstatim defekti", "Mbushje me gaz", "Ndërrim kondensatori dhe riparime të tjera", "Pastrim i njësisë së brendshme dhe të jashtme me solucionet përkatëse", "Heqja dhe larja e filtrave dhe e rrotave të ventilatorit", "Provë pas punës"],
      en: ["Fault finding", "Gas recharge", "Capacitor replacement and other repairs", "Cleaning of the indoor and outdoor unit with the right solutions", "Filters and fan rollers taken out and washed", "A test after the work"],
    },
    signs: {
      title: { sq: "Kur duhet thirrur servisi", en: "When to call for service" },
      items: {
        sq: ["Del erë e pakëndshme kur e ndizni", "Fryn më dobët ose nuk ftoh e nuk ngroh si më parë", "Shihni pluhur ose myk te fletët e ajrit", "Pikon ujë nga njësia e brendshme"],
        en: ["There's an unpleasant smell when you switch it on", "It blows weaker, or doesn't cool or heat as before", "You can see dust or mould on the louvres", "Water drips from the indoor unit"],
      },
    },
    faqs: [
      { q: { sq: "A është vërtet i nevojshëm pastrimi?", en: "Is cleaning really necessary?" }, a: { sq: "Po. Pastrimi profesional i kondicionerit nuk është luks, është domosdoshmëri për shëndetin dhe faturën tuaj: heqim pluhurin dhe mykun nga filtrat, ventilatori dhe fletët e ajrit.", en: "Yes. Professional cleaning isn't a luxury, it's a necessity for your health and your bill: we remove the dust and mould from the filters, the fan and the louvres." } },
      { q: { sq: "A pastroni edhe njësinë e jashtme?", en: "Do you clean the outdoor unit too?" }, a: { sq: "Po. Pastrojmë njësinë e brendshme dhe të jashtme me solucionet përkatëse.", en: "Yes. We clean the indoor and the outdoor unit with the right solutions." } },
      { q: { sq: "Çfarë riparimesh bëni?", en: "What repairs do you do?" }, a: { sq: "Konstatim defekti, mbushje me gaz, ndërrim kondensatori dhe riparime të tjera. Na telefononi dhe na përshkruani problemin.", en: "Fault finding, gas recharge, capacitor replacement and other repairs. Call us and describe the problem." } },
    ],
  },
  {
    slug: "ventilim-kanale",
    title: { sq: "Ventilim dhe kanale ajri", en: "Ventilation and ducting" },
    seoTitle: { sq: "Ventilim, aspirim dhe kanale P3 në Tiranë", en: "Ventilation, extraction and P3 ducts in Tirana" },
    short: {
      sq: "Kanale nga panele të paraizoluara P3 dhe kanale spirale, për ventilim dhe aspirim, edhe në restorante dhe bare.",
      en: "Ducts from P3 pre-insulated panels and spiral ducts, for ventilation and extraction, including restaurants and bars.",
    },
    intro: {
      sq: "Përveç kondicionimit, punojmë edhe sisteme ventilimi dhe aspirimi: kanale nga panelet e paraizoluara P3, që i përpunojmë vetë, dhe kanale spirale të galvanizuara, si në ambientet e restoranteve dhe bareve.",
      en: "Besides air conditioning, we build ventilation and extraction systems: ducts made from P3 pre-insulated panels, which we fabricate ourselves, and galvanised spiral ducts, as in restaurants and bars.",
    },
    photo: "/photos/work/duct-p3-panel-elbow.webp",
    photoAlt: { sq: "Bërryl kanali nga panel i paraizoluar P3, i përpunuar nga Air Life", en: "A duct elbow made from a P3 pre-insulated panel, fabricated by Air Life" },
    gallery: [
      { src: "/photos/work/ventilation-spiral-ducts-restaurant.webp", alt: { sq: "Kanale spirale të galvanizuara nën një tavan druri, në një restorant", en: "Galvanised spiral ducts under a timber ceiling in a restaurant" } },
      { src: "/photos/work/duct-p3-panels.webp", alt: { sq: "Seksione kanalesh nga panele P3 të paraizoluara", en: "Duct sections made from P3 pre-insulated panels" } },
      { src: "/photos/work/duct-p3-panel-elbow.webp", alt: { sq: "Bërryl kanali i lakuar nga panel P3", en: "A curved duct elbow made from a P3 panel" } },
    ],
    video: null,
    includes: {
      sq: ["Vizitë dhe studim i ambientit", "Projektim i rrugës së kanaleve", "Kanale nga panele P3 të paraizoluara, të përpunuara nga ne", "Kanale spirale të galvanizuara, të dukshme ose të fshehura", "Montim i aspiratorit dhe provë e plotë"],
      en: ["A visit and a study of the space", "Designing the duct route", "Ducts from P3 pre-insulated panels, fabricated by us", "Galvanised spiral ducts, exposed or hidden", "Installation of the extractor and a full test"],
    },
    signs: {
      title: { sq: "Ventilimi ka kuptim kur", en: "Ventilation makes sense when" },
      items: {
        sq: ["Keni kuzhinë restoranti ose bari", "Ka erë ose lagështi që nuk largohet", "Ambienti nuk ka dritare që hapen", "Ambienti mbledh shumë njerëz"],
        en: ["You have a restaurant or bar kitchen", "There's a smell or damp that doesn't go", "The space has no opening windows", "The space holds many people"],
      },
    },
    faqs: [
      { q: { sq: "Çfarë janë panelet P3?", en: "What are P3 panels?" }, a: { sq: "Panele të paraizoluara me sipërfaqe alumini, nga të cilat ndërtohen kanalet e ajrit. I presim dhe i bashkojmë vetë, sipas ambientit.", en: "Pre-insulated panels with aluminium faces, from which air ducts are built. We cut and assemble them ourselves, to fit the space." } },
      { q: { sq: "A punoni për restorante dhe bare?", en: "Do you work for restaurants and bars?" }, a: { sq: "Po. Kemi montuar, ndër të tjera, kanale spirale të dukshme në një restorant, nën një tavan druri.", en: "Yes. Among other jobs, we have installed exposed spiral ductwork in a restaurant, under a timber ceiling." } },
      { q: { sq: "A e planifikoni bashkë me kondicionimin?", en: "Do you plan it together with the air conditioning?" }, a: { sq: "Po. E planifikojmë bashkë me kondicionerët ose VRF-në, që kanalet dhe njësitë të mos pengojnë njëra-tjetrën.", en: "Yes. We plan it together with the air conditioners or the VRF, so ducts and units don't get in each other's way." } },
    ],
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}

export function t(text: Text, locale: Locale) {
  return text[locale];
}

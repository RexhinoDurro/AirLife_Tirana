/**
 * Media registry. Owner photos (public/photos/shop, /work, /projects) come from AIR LIFE's
 * own Instagram (@airlife.tirana): photo posts and stills from their reels, listed with
 * their source posts in /home/claude/airlife/photos/MANIFEST.md. The only photo of the
 * current shop (Rruga Ndre Mjeda, open since April 2026) is shop/showroom-2026-interior.
 * The two old-shop-2023 photos show the earlier shop and may only appear labelled as such.
 * Stock clips (public/videos) are from Pexels (free licence, no people) and are always
 * marked illustrative where they appear. The stock photos in public/photos/stock are not
 * used on this site.
 */
export type Video = { mp4: string; poster: string; source: string };

export const videos = {
  hero: {
    mp4: "/videos/hero-dining-cassette.mp4",
    poster: "/videos/hero-dining-cassette.jpg",
    source: "https://www.pexels.com/video/modern-dining-room-with-scenic-views-39576532/",
  },
  commercial: {
    mp4: "/videos/office-cassette.mp4",
    poster: "/videos/office-cassette.jpg",
    source: "https://www.pexels.com/video/a-tilt-down-shot-of-and-empty-conference-room-6951297/",
  },
  gas: {
    mp4: "/videos/outdoor-fan.mp4",
    poster: "/videos/outdoor-fan.jpg",
    source: "https://www.pexels.com/video/outdoor-air-conditioning-unit-in-operation-41269610/",
  },
  cleaning: {
    mp4: "/videos/louvres-open.mp4",
    poster: "/videos/louvres-open.jpg",
    // Cropped to hide the manufacturer's logo.
    source: "https://www.pexels.com/video/modern-indoor-air-conditioner-unit-close-up-31150098/",
  },
  multisplit: {
    mp4: "/videos/villa-living.mp4",
    poster: "/videos/villa-living.jpg",
    source: "https://www.pexels.com/video/modern-minimalist-villa-living-room-interior-34874524/",
  },
  places: {
    mp4: "/videos/living-room.mp4",
    poster: "/videos/living-room.jpg",
    source: "https://www.pexels.com/video/a-modern-living-room-7533207/",
  },
} satisfies Record<string, Video>;

export type VideoKey = keyof typeof videos;

/**
 * AIR LIFE's own photos for the gallery on the Showroom page: five jobs and, last and clearly
 * labelled, their earlier shop (2023). None of them repeats elsewhere on that page.
 */
export const realPhotos: { src: string; caption: { sq: string; en: string } }[] = [
  { src: "/photos/work/vrf-cassette-closeup.webp", caption: { sq: "Kasetë tavani me katër drejtime, nga një punë VRF (2026)", en: "A four-way ceiling cassette from a VRF job (2026)" } },
  { src: "/photos/work/floor-console-residence-bedroom.webp", caption: { sq: "Konsolë në një dhomë gjumi me panele arre, para se të vinte mobilimi", en: "A floor console in a bedroom with walnut panelling, before the furniture arrived" } },
  { src: "/photos/work/outdoor-hisense-multi.webp", caption: { sq: "Njësi e jashtme Hisense e një multi split, mbi mbajtëse", en: "A Hisense multi-split outdoor unit on a bracket" } },
  { src: "/photos/work/wall-unit-hisense-over-door.webp", caption: { sq: "Kondicioner muri Hisense mbi një portë, gjatë rikonstruksionit", en: "A Hisense wall unit over a door, during a renovation" } },
  { src: "/photos/work/outdoor-mitsubishi-stone-wall-2.webp", caption: { sq: "Njësi e jashtme Mitsubishi Electric në një oborr prej guri", en: "A Mitsubishi Electric outdoor unit in a stone courtyard" } },
  { src: "/photos/shop/old-shop-2023-display-wall.webp", caption: { sq: "Dyqani ynë i mëparshëm, në vitin 2023. Që nga prilli 2026 jemi në Rrugën Ndre Mjeda.", en: "Our earlier shop, in 2023. Since April 2026 we have been on Rruga Ndre Mjeda." } },
];

/** The opening row of the Showroom page: three systems from their own jobs. Not repeated in realPhotos or the Instagram row. */
export const aboutPhotos: { src: string; caption: { sq: string; en: string } }[] = [
  { src: "/photos/work/floor-console-residence-panelled-wall.webp", caption: { sq: "Konsolë Mitsubishi Electric e futur në një mur me panele klasike", en: "A Mitsubishi Electric floor console set into a classic panelled wall" } },
  { src: "/photos/work/vrf-outdoor-unit-open-commissioning.webp", caption: { sq: "Njësi e jashtme VRF Hisense gjatë vënies në punë", en: "A Hisense VRF outdoor unit during commissioning" } },
  { src: "/photos/work/duct-p3-panels.webp", caption: { sq: "Kanale nga panele të paraizoluara P3, të përpunuara nga ne", en: "Ducts from P3 pre-insulated panels, fabricated by us" } },
];

/**
 * Jobs from AIR LIFE's Instagram as portrait stills: seven reels and one photo post. The date is
 * the month the post went up (decoded from its ID), not necessarily the month of the job.
 * The eighth reel in FACTS.md (DfnLjRnxuSN, Nov 2026, a Mitsubishi multi split with an MXZ-5F) is
 * left out because its only frame is 300x528; the photo post Dc1TVmgDO4e (Sep 2026) takes its place.
 */
export const projects: { src: string; title: { sq: string; en: string }; system: { sq: string; en: string }; date: { sq: string; en: string } | null; href: string }[] = [
  { src: "/photos/projects/DcwRTqdRIW2.webp", title: { sq: "Sistem VRF në një ambient të hapur", en: "A VRF system in an open-plan space" }, system: { sq: "VRF Hisense me kaseta tavani", en: "Hisense VRF with ceiling cassettes" }, date: { sq: "Shtator 2026", en: "September 2026" }, href: "https://www.instagram.com/airlife.tirana/reel/DcwRTqdRIW2/" },
  { src: "/photos/projects/Dc1TVmgDO4e.webp", title: { sq: "Konsola Mitsubishi Electric në një rezidencë", en: "Mitsubishi Electric floor consoles in a residence" }, system: { sq: "Konsola", en: "Floor consoles" }, date: { sq: "Shtator 2026", en: "September 2026" }, href: "https://www.instagram.com/airlife.tirana/p/Dc1TVmgDO4e/" },
  { src: "/photos/projects/DcwLnXCsdLZ.webp", title: { sq: "Montime Hisense", en: "Hisense installations" }, system: { sq: "Njësi të jashtme dhe multi split", en: "Outdoor units and multi-split" }, date: { sq: "Shtator 2026", en: "September 2026" }, href: "https://www.instagram.com/airlife.tirana/reel/DcwLnXCsdLZ/" },
  { src: "/photos/projects/DfzG47MxE7u.webp", title: { sq: "Pastrim profesional", en: "Professional cleaning" }, system: { sq: "Filtra, ventilator dhe njësia e brendshme", en: "Filters, fan and indoor unit" }, date: { sq: "Nëntor 2026", en: "November 2026" }, href: "https://www.instagram.com/airlife.tirana/reel/DfzG47MxE7u/" },
  { src: "/photos/projects/DXen3dsDAuX.webp", title: { sq: "Multi split Mitsubishi Electric", en: "Mitsubishi Electric multi-split" }, system: { sq: "Njësi MSZ-AY dhe njësi të jashtme MXZ", en: "MSZ-AY indoor and MXZ outdoor units" }, date: { sq: "Prill 2026", en: "April 2026" }, href: "https://www.instagram.com/airlife.tirana/reel/DXen3dsDAuX/" },
  { src: "/photos/projects/Cyq6hiUtMjQ.webp", title: { sq: "Ventilim në një restorant", en: "Ventilation in a restaurant" }, system: { sq: "Kanale spirale të dukshme", en: "Exposed spiral ducts" }, date: { sq: "Tetor 2023", en: "October 2023" }, href: "https://www.instagram.com/airlife.tirana/reel/Cyq6hiUtMjQ/" },
  { src: "/photos/projects/CtAhjq1Inv4.webp", title: { sq: "Njësi e jashtme Mitsubishi Electric", en: "A Mitsubishi Electric outdoor unit" }, system: { sq: "Njësi të jashtme dhe murale", en: "Outdoor and wall units" }, date: { sq: "Qershor 2023", en: "June 2023" }, href: "https://www.instagram.com/airlife.tirana/reel/CtAhjq1Inv4/" },
  { src: "/photos/projects/Cr_K5ibggHX.webp", title: { sq: "Konsola dhe njësi muri në një apartament", en: "Floor consoles and a wall unit in an apartment" }, system: { sq: "Apartament", en: "Apartment" }, date: { sq: "Maj 2023", en: "May 2023" }, href: "https://www.instagram.com/airlife.tirana/reel/Cr_K5ibggHX/" },
];

import type { TimelinePhoto } from "../components/Timeline";

export const sightPhotos = {
  tokyoStationMarunouchiSouth: {
    src: "/days/tokyo-station-marunouchi-south.jpg",
    srcSet: "/days/tokyo-station-marunouchi-south.webp",
    alt: "夜間點燈的東京駅丸の内駅舍正面",
    credit: "Kakidai",
    license: "CC BY-SA 4.0",
    href: "https://commons.wikimedia.org/wiki/File:2024_Tokyo_Station_Marunouchi_Building_at_night_().jpg",
    objectPosition: "center 60%",
  },
  marunouchiNakadori: {
    src: "/days/marunouchi-nakadori-illumination.jpg",
    srcSet: "/days/marunouchi-nakadori-illumination.webp",
    alt: "丸の内仲通り的香檳金冬日街路樹燈飾",
    credit: "Dick Thomas Johnson",
    license: "CC BY 2.0",
    href: "https://commons.wikimedia.org/wiki/File:Marunouchi_Illumination_2022_(52646011207).jpg",
  },
  kitteGarden: {
    src: "/days/kitte-garden.jpg",
    srcSet: "/days/kitte-garden.webp",
    alt: "KITTEガーデン屋頂望向東京駅丸の内駅舍",
    credit: "Dick Thomas Johnson",
    license: "CC BY 2.0",
    href: "https://commons.wikimedia.org/wiki/File:KITTE_Garden,_Tokyo;_September_2022_(02).jpg",
  },
} as const satisfies Record<string, TimelinePhoto>;

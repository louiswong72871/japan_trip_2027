import type { TimelinePhoto } from "../components/ContentPhoto";
import { dayPhotos } from "./dayPhotos";

function fromExisting(
  photo: {
    src: string;
    srcSet: string;
    alt: string;
    credit: string;
    license: string;
    href: string;
    objectPosition?: string;
  },
  alt?: string,
): TimelinePhoto {
  return {
    src: photo.src,
    srcSet: photo.srcSet,
    alt: alt ?? photo.alt,
    credit: photo.credit,
    license: photo.license,
    href: photo.href,
    objectPosition: photo.objectPosition,
  };
}

function local(file: string, alt: string, credit: string, license: string, href: string): TimelinePhoto {
  return {
    src: `/days/${file}.jpg`,
    srcSet: `/days/${file}.webp`,
    alt,
    credit,
    license,
    href,
  };
}

export const supportPhotos = {
  juhyo: fromExisting(dayPhotos.juhyo, "山形藏王樹冰"),
  zaoOnsenTown: fromExisting(
    {
      src: "/days/zao-onsen-town-winter.jpg",
      srcSet: "/days/zao-onsen-town-winter.webp",
      alt: "蔵王温泉街冬景",
      credit: "Raita Futo",
      license: "CC BY 2.0",
      href: "https://commons.wikimedia.org/wiki/File:Zao_hot_springs_(51843331678).jpg",
    },
  ),
  tokiNoKane: fromExisting(dayPhotos.tokyo17, "川越時の鐘與蔵造りの町並み"),
  toshimaen: fromExisting(
    {
      src: "/days/toshimaen-station.jpg",
      srcSet: "/days/toshimaen-station.webp",
      alt: "都電・都營地下鐵豊島園駅（往哈利波特影城）",
      credit: "Kaze315",
      license: "CC BY-SA 4.0",
      href: "https://commons.wikimedia.org/wiki/File:Toei_Toshimaen-STA_Gate_outside.jpg",
    },
    "豊島園駅",
  ),
  tokyoStation: {
    src: "/days/tokyo-station-marunouchi-south.jpg",
    srcSet: "/days/tokyo-station-marunouchi-south.webp",
    alt: "東京駅丸の内駅舍",
    credit: "Kakidai",
    license: "CC BY-SA 4.0",
    href: "https://commons.wikimedia.org/wiki/File:2024_Tokyo_Station_Marunouchi_Building_at_night_().jpg",
  } satisfies TimelinePhoto,
  marunouchi: {
    src: "/days/marunouchi-nakadori-illumination.jpg",
    srcSet: "/days/marunouchi-nakadori-illumination.webp",
    alt: "丸の内仲通りイルミネーション",
    credit: "Dick Thomas Johnson",
    license: "CC BY 2.0",
    href: "https://commons.wikimedia.org/wiki/File:Marunouchi_Illumination_2022_(52646011207).jpg",
  } satisfies TimelinePhoto,
  kitteGarden: {
    src: "/days/kitte-garden.jpg",
    srcSet: "/days/kitte-garden.webp",
    alt: "KITTEガーデン",
    credit: "Dick Thomas Johnson",
    license: "CC BY 2.0",
    href: "https://commons.wikimedia.org/wiki/File:KITTE_Garden,_Tokyo;_September_2022_(02).jpg",
  } satisfies TimelinePhoto,
  dontosai: {
    src: "/days/osaki-dontosai.jpg",
    srcSet: "/days/osaki-dontosai.webp",
    alt: "大崎八幡宮松焚祭",
    credit: "allegro Takahi",
    license: "CC BY 2.0",
    href: "https://commons.wikimedia.org/wiki/File:Dontosai_Festival_at_Osaki_Hachimangu_Shrine.jpg",
  } satisfies TimelinePhoto,
  kitain: local(
    "kitain-main-hall",
    "川越喜多院本堂",
    "tak1701d",
    "CC BY-SA 3.0",
    "https://commons.wikimedia.org/wiki/File:Kawagoe_Kitain_Main_Hall_202011.jpg",
  ),
  shinrinKoen: local(
    "shinrin-koen-south-gate",
    "国営武蔵丘陵森林公園南口",
    "京浜にけ",
    "CC BY-SA 3.0",
    "https://commons.wikimedia.org/wiki/File:Musashi_Kyuryo_Nationnal_Government_Park_South_Gate_1.JPG",
  ),
  kyuFurukawa: local(
    "kyu-furukawa-garden",
    "旧古河庭園",
    "Asanagi",
    "CC0",
    "https://commons.wikimedia.org/wiki/File:Kyu-Furukawa_Gardens_-_Japanese_garden_2024-12-12.jpg",
  ),
  koedoKurari: local(
    "koedo-kurari",
    "小江戸蔵里",
    "Miyuki Meinaka",
    "CC BY-SA 4.0",
    "https://commons.wikimedia.org/wiki/File:Koedo_Kurari_2014.jpg",
  ),
  matsushimaGodaido: local(
    "matsushima-godaido",
    "松島五大堂",
    "Tak1701d",
    "CC BY-SA 3.0",
    "https://commons.wikimedia.org/wiki/File:Matsushima_Godaido_4.jpg",
  ),
  matsushimaKaigan: local(
    "matsushima-kaigan-station",
    "JR松島海岸駅",
    "MaedaAkihiko",
    "CC0",
    "https://commons.wikimedia.org/wiki/File:JRE_Matsushima-kaigan-STA_Gate.jpg",
  ),
  teamlabPlanets: local(
    "teamlab-planets-toyosu",
    "teamLab Planets 豊洲外觀",
    "Syced",
    "CC0",
    "https://commons.wikimedia.org/wiki/File:Teamlab_toyosu.jpg",
  ),
  tokyoTower: local(
    "tokyo-tower",
    "東京鐵塔",
    "Laitr Keiows",
    "CC BY-SA 3.0",
    "https://commons.wikimedia.org/wiki/File:Tokyo_Tower_during_daytime.jpg",
  ),
  tokyoTowerNight: local(
    "tokyo-tower-night",
    "東京鐵塔夜景",
    "Jordy Meow",
    "CC BY-SA 3.0",
    "https://commons.wikimedia.org/wiki/File:Tokyo_Tower_2020.jpg",
  ),
  shibuyaSky: local(
    "shibuya-sky",
    "SHIBUYA SKY",
    "Kakidai",
    "CC BY-SA 4.0",
    "https://commons.wikimedia.org/wiki/File:Shibuya_Scramble_Square_-_SHIBUYA_SKY_10.jpg",
  ),
  sensoji: local(
    "sensoji-kaminarimon",
    "金龍山浅草寺雷門",
    "KENPEI",
    "CC BY 3.0",
    "https://commons.wikimedia.org/wiki/File:Kaminarimon1.jpg",
  ),
  shisuiOutlet: local(
    "shisui-premium-outlets",
    "酒々井プレミアム・アウトレット",
    "Abasaa",
    "Public domain",
    "https://commons.wikimedia.org/wiki/File:Shisui_Premium_Outlets_01.JPG",
  ),
} as const satisfies Record<string, TimelinePhoto>;

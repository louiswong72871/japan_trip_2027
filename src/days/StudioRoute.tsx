import { TextLink } from "../components/TextLink";
import { TimeList } from "../components/TimeList";

export function StudioRoute() {
  return <TimeList times={[
    "若 09:00 為首場，07:30 出門。若訂 11:00 場，09:00 出門。",
    "步行 3 分至大山駅南口，拍 IC 卡搭東武東上線普通往池袋，3 站約 6 分，¥157。",
    "池袋出東武閘，沿東口「西武池袋線」指示轉車，預留 15 分。",
    <>在西武池袋駅拍 IC 卡，搭<TextLink href="https://seibu.ekitan.com/norikae/timetable/station/235-0/d1?dw=1">豊島園行各停</TextLink>至終點，6 站約 17 分，¥207。出閘步行約 2 分到入口。</>,
    "09:00 首場試算 · 池袋 08:12 上車，約 08:31 到影城。下一班 08:22。",
    "11:00 場試算 · 池袋 09:34 上車，約 09:53 到影城。下一班 09:41。",
  ]} />;
}

export function StudioPrep() {
  return <TimeList times={[
    <>下載 Standard 電子票，毋須另買快速通關。想拍互動影片，先<TextLink href="https://photos-ap.pomvom.com/ty/auth-login">登記拍攝 QR 碼</TextLink>，每次拍攝前掃碼。</>,
    "帶流動電源，拍綠幕避免穿藍綠色上衣。首場提前 30 分可入館，其餘提前 1 小時。",
  ]} />;
}

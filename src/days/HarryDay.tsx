import { StudioPrep, StudioRoute } from "./StudioRoute";
import { CopyName } from "../components/CopyName";
import { TicketConfirmation } from "../components/TicketMark";
import { tokyoReturn, towerReturn } from "./oyamaReturns";
import { useSelectedOptions } from "../hooks/useSelectedOptions";
import { AlternativeActivity, AlternativeSlots, DaySchedule } from "../components/Alternatives";
import { MustBuy } from "../components/MustBuy";
import { DayPanel } from "../components/DayPanel";
import { TextLink } from "../components/TextLink";
import { TimeList } from "../components/TimeList";
import { TimeNotice } from "../components/TimeNotice";
import { Timeline, TimelinePeriods } from "../components/Timeline";
import { mustPayItem } from "../data/dayMustPay";
import { days } from "../data/pages";
import { foodPlaces } from "../data/foodPlaces";
import { refs } from "../data/refs";
import { supportPhotos } from "../data/supportPhotos";
import { foodPhotos } from "../data/foodPhotos";

const day = days[6];

export function HarryDay() {
  const afternoon = useSelectedOptions().selectedId(day.id, "下午");
  const fromTower = afternoon === "harry-afternoon-tokyo-tower";
  const fromKitte = afternoon === "harry-afternoon-kitte";
  const origin = fromTower ? "東京鐵塔" : fromKitte ? "東京駅" : "渋谷駅";
  const toTokyo = fromTower ? "步行約 15 分至浜松町，乘 JR 山手線 3 站至東京（約 6–10 分）。" : fromKitte ? "由 KITTE 步行至東京駅。" : "渋谷乘 JR 山手線 11 站至東京。";
  return (
    <DayPanel day={day}>
      <DaySchedule
        alternatives={
          <AlternativeSlots
            mainTabLabels={{
              下午: "轉往渋谷",
              晚上: "SHIBUYA SKY",
            }}
            mainTabDetails={{
              下午: "由豊島園出發",
              晚上: "最終入場 21:20",
            }}
            mainTabImages={{
              下午: supportPhotos.shibuyaSky,
              晚上: supportPhotos.shibuyaSky,
            }}
            supplements={[
              {
                label: "下午",
                children: (
                  <>
                    <AlternativeActivity kind="trip" id="harry-afternoon-tokyo-tower" tabLabel="東京鐵塔" tabDetail="港區・増上寺／芝公園" tabImage={supportPhotos.tokyoTower} title="影城早場結束後睇東京鐵塔，再接晚上 SKY 或燈飾">
                      <Timeline
                        items={[
                          {
                            kind: "transport",
                            title: "東京鐵塔",
                            description: "豊島園出發 · 約 55–70 分",
                            detail: (
                              <TimeList
                                times={[
                                  "須較早入場帶（約 09:00）並約 3–4 小時內結束；11:00 入場帶再接鐵塔會偏趕",
                                  "豊島園搭西武各停至池袋（6 站，IC ¥207），轉 JR 山手線外回往上野，在浜松町北口下車步行約 15 分",
                                ]}
                              />
                            ),
                            link: { href: refs.mapsStudioTokyoTower.href, label: "Google 地圖：影城至東京鐵塔" },
                          },
                          {
                            title: "増上寺／芝公園",
                            description: "大殿現行 6:00–17:30",
                            price: "境內免費；堂內另計",
                            detail: (
                              <TimeList
                                times={[
                                  <>
                                    <TextLink href={refs.zojoji.href}>増上寺</TextLink>
                                    大殿本堂現行 6:00–17:30；安國殿 9:00–17:00
                                  </>,
                                  "芝公園在鐵塔腳下",
                                ]}
                              />
                            ),
                          },
                          {
                            highlight: true,
                            title: "東京鐵塔 Main Deck",
                            image: supportPhotos.tokyoTower,
                            description: "9:00–23:00；最終入場 22:30",
                            price: "大人 1,500 日圓（現行）",
                            detail: (
                              <TimeList
                                times={[
                                  <>
                                    票種見
                                    <TextLink href={refs.tokyoTowerFees.href}>公式料金・營業時間</TextLink>
                                  </>,
                                ]}
                              />
                            ),
                            link: { href: refs.tokyoTowerFees.href, label: "東京鐵塔票價" },
                          },
                        ]}
                      />
                    </AlternativeActivity>
                    <AlternativeActivity kind="trip" id="harry-afternoon-kitte" tabLabel="KITTE" tabDetail="KITTEガーデン" tabImage={supportPhotos.kitteGarden} title="影城結束後到 KITTE，再接晚上丸の内備選">
                      <Timeline
                        items={[
                          {
                            kind: "transport",
                            title: "東京駅",
                            description: "豊島園出發 · 約 45–60 分",
                            detail: (
                              <>
                                <TimeNotice
                                  items={[
                                    { time: "11:00–22:00", role: "開至", note: "KITTEガーデン 1/16（六）；惡劣天氣可能關閉" },
                                  ]}
                                />
                                <TimeList
                                  times={[
                                    "豊島園搭西武各停至池袋（6 站，IC ¥207），轉丸ノ內線往荻窪，東京駅下車（約 16 分，IC ¥209），循丸之內南口往 KITTE。",
                                  ]}
                                />
                              </>
                            ),
                            link: { href: refs.mapsStudioKitte.href, label: "Google 地圖：影城至 KITTEガーデン" },
                          },
                          {
                            highlight: true,
                            title: "KITTEガーデン",
                            image: supportPhotos.kitteGarden,
                            description: "週六 11:00–22:00",
                            price: "免費",
                            detail: (
                              <TimeList
                                times={[
                                  "6 樓屋頂，JR 東京駅步行約 1 分",
                                ]}
                              />
                            ),
                            link: { href: refs.mapsKitteGarden.href, label: "Google 地圖：KITTEガーデン" },
                          },
                        ]}
                      />
                    </AlternativeActivity>
                  </>
                ),
              },
              {
                label: "晚上",
                children: (
                  <>
                    <AlternativeActivity kind="trip" id="harry-evening-marunouchi" tabLabel="丸の内燈飾" tabDetail="丸の内" tabImage={supportPhotos.marunouchi} title="改看丸の内燈飾">
                      <Timeline
                        items={[
                          {
                            kind: "transport",
                            title: "丸の内仲通り",
                            description: origin + "出發 · 點燈 16:00–23:00",
                            price: "免費",
                            detail: (
                              <>
                                <TimeNotice
                                  items={[
                                    { time: "11:00–22:00", role: "開至", note: "KITTEガーデン週六；免費。惡劣天氣可能關閉" },
                                  ]}
                                />
                                <TimeList
                                  times={[
                                    "丸の内仲通り點至 2027-02-14",
                                    toTokyo + "從丸の内南口步行約 1 分。",
                                  ]}
                                />
                              </>
                            ),
                            link: { href: refs.mapsNakadori.href, label: "丸の内仲通り" },
                          },
                          tokyoReturn,
                        ]}
                      />
                      <p className="mt-3 text-base">
                        <TextLink href={refs.mapsOyamaMarunouchi.href}>大山駅至東京駅</TextLink>
                        {" · "}
                        <TextLink href={refs.mapsNakadori.href}>丸の内仲通り</TextLink>
                        {" · "}
                        <TextLink href={refs.mapsKitteGarden.href}>KITTEガーデン</TextLink>
                      </p>
                    </AlternativeActivity>
                    <AlternativeActivity kind="trip" id="harry-evening-illumilia" tabLabel="ILLUMILIA" tabDetail="TOKYO ILLUMILIA" tabImage={supportPhotos.tokyoStation} title="改看八重洲側 TOKYO ILLUMILIA">
                      <Timeline
                        items={[
                          {
                            kind: "transport",
                            title: "日本橋さくら通り",
                            description: origin + "出發 · 點燈 16:30–23:30",
                            detail: (
                              <TimeList
                                times={[
                                  <>
                                    <TextLink href={refs.tokyoIllumilia.href}>TOKYO ILLUMILIA</TextLink>
                                    點至 2027-02-14；16:30–23:30（現行）
                                  </>,
                                  toTokyo + "從八重洲口步行。",
                                ]}
                              />
                            ),
                            link: { href: refs.mapsIllumilia.href, label: "Google 地圖：TOKYO ILLUMILIA" },
                          },
                          tokyoReturn,
                        ]}
                      />
                    </AlternativeActivity>
                    <AlternativeActivity kind="trip" id="harry-evening-tokyo-tower" tabLabel="鐵塔夜景" tabDetail="東京鐵塔 Main Deck" tabImage={supportPhotos.tokyoTowerNight} title="改登東京鐵塔夜景">
                      <Timeline
                        items={[
                          {
                            kind: "transport",
                            title: "東京鐵塔夜景",
                            description: (fromTower ? "" : origin + "出發 · ") + "Main Deck 至 23:00，最終入場 22:30",
                            price: "大人 1,500 日圓（現行）",
                            detail: (
                              <>
                                <TimeNotice
                                  items={[
                                    { time: "22:30", role: "最終入場", note: "Main Deck；Top Deck 最終 22:15" },
                                  ]}
                                />
                                <TimeList
                                  times={[
                                    <>
                                      票種見
                                      <TextLink href={refs.tokyoTowerFees.href}>公式料金・營業時間</TextLink>
                                    </>,
                                    fromTower ? "在塔內續看夜景。" : "JR 山手線 " + (fromKitte ? "3" : "8") + " 站至浜松町，北口步行約 15 分。",
                                  ]}
                                />
                              </>
                            ),
                            link: { href: refs.tokyoTowerFees.href, label: "東京鐵塔票價" },
                          },
                          towerReturn,
                        ]}
                      />
                    </AlternativeActivity>
                  </>
                ),
              },
            ]}
          />
        }
        timeline={
          <TimelinePeriods
            periods={[
              {
                label: "早上",
                items: [
                {
                title: "哈利波特影城 · 前一晚準備",
                description: "預留 10 分核對電子票場次（待確認）",
                detail: <><TicketConfirmation id="harry" /><StudioPrep /></>,
              },
              {
                kind: "transport",
                title: "大山住宿 → 池袋轉西武 → 豊島園",
                description: "門到門預留約 60 分 · 每人單程 IC ¥364",
                mustPay: mustPayItem("harry", "main", "大山至豊島園（IC）"),
                detail: <StudioRoute />,
                link: { href: refs.mapsOyamaStudio.href, label: "Google 地圖：大山駅至影城" },
              },
                {
                kind: "transport",
                title: "哈利波特影城",
                description: "出示電子票，寄物及安檢。勿帶外食。",
                detail: <TimeList times={[
                  <>面向入口左側，安檢前用<TextLink href={refs.studioFacilities.href}>戶外寄物櫃</TextLink>。L 櫃 ¥700，只收 100 日圓硬幣。</>,
                  "安檢後右側有室內 XL 櫃，¥1,000，可用交通 IC 卡。空位以現場為準。",
                ]} />,
                link: { href: refs.mapsIkebukuroStudio.href, label: "Google 地圖：池袋駅至影城" },
              },
                {
                highlight: true,
                title: "主商店試袍 → 按票面時間入場參觀",
                description: "參觀 3–4 小時，另留午餐 40 分、購物 20 分",
                mustPay: mustPayItem("harry", "main", "哈利波特影城 Standard（大人）"),
                detail: <>要穿袍拍照，先試<TextLink href="https://www.wbstudiotour.jp/goods-guide/">學院袍和魔杖</TextLink>。刻名先問取貨時間。</>,
              },
              {
                title: "大禮堂 → 移動樓梯 → 禁忌森林",
                description: "必做 · 拍移動肖像和魁地奇應援，免費下載影片。到禁忌森林施展護法咒。",
                detail: <TextLink href="https://www.wbstudiotour.jp/visit-guide/">官方參觀路線</TextLink>,
              },
              {
                highlight: true,
                title: "9¾ 月台 → Railway Shop",
                description: "中段 · 與霍格華茲特快列車合照",
                detail: <TimeNotice items={[{ time: "離開月台前", role: "買特快列車限定紀念品", note: "離開後不能折返 Railway Shop。" }]} />,
              },
              {
                title: "Backlot Café → Butterbeer Bar",
                description: "中段 · 預留約 40 分午餐",
                detail: <div className="food-banner">
                  <p><CopyName name="グリフィンドールプレート" />（葛來分多烤牛肉餐）¥3,200</p>
                  <p><CopyName name="バタービール" />（無酒精奶油啤酒）¥1,280</p>
                  <div className="food-details">
                    <p>在酒吧旁沖洗<TextLink href="https://www.wbstudiotour.jp/butterbeer/">紀念杯</TextLink>，裝袋帶走。</p>
                    <p>餐牌參考價 · 1/16 供應待確認 · <TextLink href="https://www.wbstudiotour.jp/the-experience/fooddrink/">官方餐牌</TextLink></p>
                  </div>
                </div>,
              },
              {
                highlight: true,
                title: "魔法部 → 斜角巷",
                description: "必做 · 在魔法部壁爐拍飛路粉短片。飛天掃帚另購 ¥5,500。",
                detail: <TextLink href="https://www.wbstudiotour.jp/ticket-information/price/">體驗收費</TextLink>,
              },
              {
                title: "主商店買手信",
                image: foodPhotos.studioTourShop,
                description: "離館前 · 預留 20 分，取回刻名商品及寄物",
                price: "官方導覽手冊 ¥2,500",
                detail: <>
                  <p>自用選刻名學院筆記本，分送手信選 <CopyName name="蛙チョコ" /> 或 <CopyName name="百味ビーンズ" />。</p>
                  <p><TextLink href="https://www.wbstudiotour.jp/the-experience/retail/">商店資料</TextLink> · <TextLink href="https://www.wbstudiotour.jp/how-to-food-souvenir/">商品款式</TextLink></p>
                </>,
              },
                ],
              },
              {
                label: "下午",
                items: [
                {
                kind: "transport",
                title: "渋谷駅",
                description: "影城出發 · 約 40–55 分",
                detail: (
                  <TimeList
                    times={[
                      "連午餐及購物，09:00 場約 13:00–14:00 離場，11:00 場約 15:00–16:00 離場。",
                      "步行 2 分回豊島園駅，搭西武各停至池袋（6 站，IC ¥207）。出閘轉副都心線往渋谷，急行約 12 分。",
                      "已訂 SKY 就從入場時間倒推至少 70 分離開影城。",
                    ]}
                  />
                ),
                link: { href: refs.mapsStudioSky.href, label: "Google 地圖：影城至 SHIBUYA SKY" },
              },
                ],
              },
              {
                label: "晚上",
                items: [
                ...(fromTower || fromKitte ? [{
                  title: "渋谷駅",
                  description: fromTower ? "建議 15:30 前離開，步行約 15 分至浜松町，乘 JR 山手線 8 站" : "東京駅乘 JR 山手線 11 站",
                  link: { href: fromTower ? refs.mapsTokyoTowerSky.href : refs.mapsTokyoSky.href, label: origin + "至 SHIBUYA SKY" },
                }] : []),
                {
                highlight: true,
                title: "SHIBUYA SKY",
                guideTime: "按預約",
                image: supportPhotos.shibuyaSky,
                description: fromTower || fromKitte ? "按預約時間入場，場次待確認" : "影城 09:00 場建議訂 15:30 後，11:00 場訂 17:30 後（場次待確認）。",
                ticket: {
                  confirmationId: "sky",
                  price: "¥3,400",
                  hours: "10:00–22:30（最終入場 21:20）",
                  location: "渋谷スクランブルスクエア",
                  sale: "2027-01-02 00:00開賣 1/16 票",
                  link: { href: refs.skyTickets.href, label: "日時指定券" },
                },
                detail: (
                  <>
                    <TimeNotice
                      items={[
                        { time: "21:30", role: "LO", note: "同棟 12F 松栄 フード LO；不定休，準施設" },
                      ]}
                    />
                    <TimeList
                      times={[
                        "10:00–14:59 為 2,700 日圓；窗口各貴 300 日圓",
                        "WEB 完售則窗口也不能買該時段",
                        "強風或關屋頂",
                        "購買時再對官網",
                      ]}
                    />
                  </>
                ),
                link: { href: refs.skyTickets.href, label: "日時指定券" },
              },
                {
                kind: "transport",
                title: "回大山",
                description: "SKY 或晚餐後回程 · 池袋普通車末班現為 00:35",
                detail: (
                  <TimeList
                    times={[
                      "渋谷駅乘東京メトロ副都心線或JR山手線至池袋，轉東武東上線普通至大山（急行、快速、川越特急、準急都不停大山）",
                      "南口步行約 3 分",
                      "末班接駁 00:08–00:24 渋谷至池袋（副都心線）· 轉乘 11 分 · 00:35–00:40 東武普通至大山。",
                    ]}
                  />
                ),
                link: { href: refs.mapsShibuyaOyama.href, label: "Google 地圖：渋谷駅至大山駅" },
              },
                ],
              }
            ]}
          />
        }
        mustBuy={
          <MustBuy
            items={[
              {
                id: "harry-matsue-sushi",
                kind: "restaurant",
                periods: ["晚上"],
                item: "壽司",
                image: foodPhotos.matsueScsq,
                shop: { href: foodPlaces.matsueScsq.mapsHref, label: "松栄 渋谷スクランブルスクエア店" },
                address: foodPlaces.matsueScsq.address,
                walk: "同棟 12F，SHIBUYA SKY 結束後",
                hours: "17:00 起；フード LO 21:30；不定休，準施設",
                when: "按 SKY 離場時間訂位。",
              },
            ]}
          />
        }
      />
    </DayPanel>
  );
}

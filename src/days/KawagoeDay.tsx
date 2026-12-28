import { StudioPrep, StudioRoute } from "./StudioRoute";
import { TicketConfirmation } from "../components/TicketMark";
import { tokyoReturn } from "./oyamaReturns";
import { useSelectedOptions } from "../hooks/useSelectedOptions";
import { AlternativeActivity, AlternativeSlots, DaySchedule } from "../components/Alternatives";
import { MustBuy } from "../components/MustBuy";
import { DayPanel } from "../components/DayPanel";
import { ShareLinks } from "../components/ShareLinks";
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

const day = days[7];

const fullDayRoutes = ["tokyo17-morning-shinrin", "tokyo17-morning-yanaka", "tokyo17-morning-nikko-rinnoji", "tokyo17-morning-studio"];

export function KawagoeDay() {
  const options = useSelectedOptions();
  const oldTown = options.selectedId(day.id, "早上") === "tokyo17-morning-kura-town";
  const afternoon = options.selectedId(day.id, "下午");
  const teamlab = afternoon === "tokyo17-afternoon-teamlab";
  const kurazato = afternoon === "tokyo17-afternoon-kurazato";
  const origin = teamlab ? "豊洲駅" : "川越駅";
  return (
    <DayPanel day={day}>
      <DaySchedule
        alternatives={
          <AlternativeSlots
            mainTabLabels={{
              早上: "川越喜多院",
              下午: "小江戸散步",
              晚上: teamlab || kurazato ? "回大山" : "KURA PLANET",
            }}
            mainTabDetails={{
              早上: "再往仙波東照宮",
              下午: "一番街、時の鐘、菓子屋横丁、蓮馨寺",
              晚上: teamlab || kurazato ? origin : "小江戸蔵里",
            }}
            mainTabImages={{
              早上: supportPhotos.kitain,
              下午: supportPhotos.tokiNoKane,
              晚上: teamlab ? supportPhotos.teamlabPlanets : supportPhotos.koedoKurari,
            }}
            supplements={[
              {
                label: "早上",
                children: (
                  <>
                    <AlternativeActivity kind="trip" id="tokyo17-morning-kura-town" tabLabel="時の鐘散步" tabDetail="上午・直接去老街" tabImage={supportPhotos.tokiNoKane} title="喜多院未能入內或時間不夠：改走時の鐘與蔵造りの町並み">
                      <Timeline
                        items={[
                          {
                            kind: "transport",
                            title: "川越駅",
                            description: "09:00–09:15 大山住宿出發",
                            mustPay: mustPayItem("tokyo17", "main", "東武東上線來回（大山↔川越）（IC）"),
                            detail: (
                              <TimeList
                                times={[
                                  "南口步行約 3 分入大山駅。急行、快速、川越特急、準急都不停大山，先乘普通",
                                  "09:37 乘川越市行普通車，10:29 到川越。",
                                ]}
                              />
                            ),
                            link: { href: refs.mapsOyamaKawagoe.href, label: "Google 地圖：大山駅至川越駅" },
                          },
                          {
                            highlight: true,
                            title: "蔵造りの町並み",
                            image: supportPhotos.tokiNoKane,
                            description: "10:29 川越駅出發 · 步行時間待確認",
                            price: "時の鐘免費",
                            detail: (
                              <>
                                <TimeNotice
                                  items={[
                                    { time: "12:00", role: "鳴鐘" },
                                  ]}
                                />
                                <TimeList
                                  times={[
                                    "沿老街散步，於時の鐘附近接下午行程。",
                                  ]}
                                />
                              </>
                            ),
                            link: { href: refs.mapsKawagoeToki.href, label: "Google 地圖：川越駅步行至時の鐘" },
                          },
                        ]}
                      />
                    </AlternativeActivity>
                    <AlternativeActivity kind="trip" id="tokyo17-morning-shinrin" tabLabel="森林公園" tabDetail="全日・08:15 出發" tabImage={supportPhotos.shinrinKoen} title="改走国営武蔵丘陵森林公園（全日）">
                      <Timeline
                        items={[
                          {
                            kind: "transport",
                            title: "森林公園駅",
                            description: "08:15–08:25 大山住宿出發 · 08:29 列車，09:37 南口巴士",
                            price: "IC 大人 670 日圓，來回約 1,340 日圓",
                            detail: (
                              <TimeList
                                times={[
                                  "南口步行約 3 分入大山駅。急行、快速、川越特急、準急、快速急行都不停大山，先乘普通，在上板橋或朝霞台轉快速急行",
                                  "現行一例：08:29–09:27 · 森林公園，乘換 2 次",
                                  "北口乘川越観光自動車南口直行巴士，約 7 分；12–3 月土日祝 9:37、10:02、10:30…（平日停開）",
                                  "門到門至南口約 80–100 分（含步行、候車、巴士）",
                                ]}
                              />
                            ),
                            link: { href: refs.mapsOyamaShinrin.href, label: "Google 地圖：大山駅至森林公園駅" },
                          },
                          {
                            highlight: true,
                            title: "園內步行、午餐",
                            image: supportPhotos.shinrinKoen,
                            description: "約 09:45–15:30",
                            price: "入園 大人（高校生以上）450 日圓",
                            detail: (
                              <>
                                <TimeNotice
                                  items={[
                                    { time: "16:00 前", role: "要離園", note: "12–2 月冬日閉園" },
                                    { time: "15:40 或 16:10 前", role: "要回南口", note: "南口巴士站；最遲 16:10" },
                                  ]}
                                />
                                <TimeList
                                  times={[
                                    "滯留南口一帶較穩。園路或結冰，穿防滑鞋，走主要園路，不要走未整備山路",
                                  ]}
                                />
                              </>
                            ),
                            link: { href: refs.mapsShinrinSouth.href, label: "Google 地圖：森林公園駅至南口" },
                          },
                          {
                            kind: "transport",
                            title: "南口巴士回森林公園駅，再乘東武東上線回大山",
                            description: "趕 15:40 或末班 16:10 巴士",
                            price: "IC 大人 670 日圓",
                            detail: (
                              <TimeList
                                times={[
                                  "12–3 月土日祝南口發：15:10、15:40、末班 16:10（公園 16:00 閉園）",
                                  "現行一例：16:29 森林公園發、17:31 到大山，乘換 1 次；到大山後南口步行約 3 分",
                                  "南口末班後改乘西口或滑川中學校的国際十王交通回駅，或的士。不要在園內等到閉園才找車",
                                  "早上到站才發現休園或巴士停開：同線折返川越，改走主線",
                                ]}
                              />
                            ),
                            link: { href: refs.mapsOyamaShinrin.href, label: "Google 地圖：大山駅至森林公園駅" },
                          },
                        ]}
                      />
                    </AlternativeActivity>
                    <AlternativeActivity kind="trip" id="tokyo17-morning-yanaka" tabLabel="庭園谷中" tabDetail="全日・08:30 出發" tabImage={supportPhotos.kyuFurukawa} title="改走旧古河庭園、六義園與谷中（全日）">
                      <Timeline
                        items={[
                          {
                            kind: "transport",
                            title: "旧古河庭園",
                            description: "08:30–08:45 大山住宿出發 · 09:00 開園",
                            price: "IC 大人 356 日圓，來回約 712 日圓",
                            detail: (
                              <TimeList
                                times={[
                                  "南口步行約 3 分，普通至池袋，轉山手線至駒込，徒歩約 7–12 分",
                                  "現行一例：09:04–09:31 · 庭園，乘換 1 次（車站至庭園約 27 分）",
                                  "門到門約 35–50 分",
                                  "1/17 沒有庭園夜間點燈（六義園夜間至 2026-12-06）",
                                ]}
                              />
                            ),
                            link: { href: refs.mapsOyamaFurukawa.href, label: "Google 地圖：大山駅至旧古河庭園" },
                          },
                          {
                            highlight: true,
                            title: "旧古河庭園、六義園",
                            image: supportPhotos.kyuFurukawa,
                            description: "上午至午後",
                            price: "園結び共通券一般 400 日圓；分買則旧古河 150、六義園 300 日圓",
                            detail: (
                              <>
                                <TimeNotice
                                  items={[
                                    { time: "16:30 前", role: "要入園", note: "兩園入園截止；年末年始休" },
                                    { time: "11:00、14:00", role: "導覽", note: "週日免費庭園導覽，約 1 小時；天候或中止" },
                                  ]}
                                />
                                <TimeList
                                  times={[
                                    "兩園之間步行約 15–25 分（經駒込一帶）",
                                  ]}
                                />
                              </>
                            ),
                            link: { href: refs.mapsFurukawaRikugien.href, label: "Google 地圖：旧古河庭園步行至六義園" },
                          },
                          {
                            title: "谷中銀座、根津神社，其後回大山",
                            description: "午後至傍晚",
                            price: "谷中街道免費；根津神社參拜免費",
                            detail: (
                              <>
                                <TimeNotice
                                  items={[
                                    { time: "6:00–17:00", role: "開至", note: "根津神社 1 月唐門" },
                                    { time: "9:30–16:30", role: "營業", note: "授与所" },
                                  ]}
                                />
                                <TimeList
                                  times={[
                                    "商店各店定休不同",
                                    "經日暮里或駒込、池袋回大山；池袋普通至大山約 5 分，IC 157 日圓。南口步行約 3 分。現行池袋普通可至 00:35–00:40（駅探 2026-12-04）。",
                                    "庭園擠或關：只走谷中、根津、飛鳥山（無料）。或早上折返，改走川越主線",
                                  ]}
                                />
                              </>
                            ),
                            link: { href: refs.mapsRikugienNezu.href, label: "Google 地圖：六義園步行至根津神社" },
                          },
                        ]}
                      />
                    </AlternativeActivity>
                    <AlternativeActivity
                      kind="trip"
                      id="tokyo17-morning-nikko-rinnoji"
                      tabLabel="日光輪王寺"
                      tabDetail="日光山內・全日"
                      title="全日改走日光山輪王寺（及順路東照宮）"
                    >
                      <Timeline
                        items={[
                          {
                            kind: "transport",
                            title: "東武日光駅",
                            description: "07:00–07:20 大山住宿出發",
                            mustPay: mustPayItem("tokyo17", "nikko", "鐵路來回（大山↔東武日光；含特急時另計）"),
                            detail: (
                              <TimeList
                                times={[
                                  "南口步行約 3 分入大山駅。急行、快速、川越特急、準急都不停大山，先乘普通至池袋",
                                  "池袋轉往北千住或淺草，再乘東武特急（けごん／スペーシア X 等）至東武日光",
                                  "一例：趕淺草約 07:50–09:00 特急，東武日光約 09:40–11:10 到；門到門約 2.5–3.5 小時（含步行、候車、轉乘）",
                                  "特急要座席指定；運賃＋特急料（淺草—東武日光特急一例 ~3,050–3,340 日圓）",
                                  "1/17（日）臨時特急有無，見東武",
                                ]}
                              />
                            ),
                            link: { href: refs.mapsOyamaTobuNikko.href, label: "Google 地圖：大山駅至東武日光駅" },
                          },
                          {
                            kind: "transport",
                            title: "日光山內",
                            description: "東武日光駅乘世界遺產巴士或步行",
                            detail: (
                              <TimeList
                                times={[
                                  "東武巴士世界遺產めぐり：西參道／神橋／東照宮前等",
                                  "冬季路面結冰，留轉乘緩衝",
                                ]}
                              />
                            ),
                            link: { href: refs.mapsTobuNikkoRinnoji.href, label: "Google 地圖：東武日光駅至輪王寺三佛堂" },
                          },
                          {
                            highlight: true,
                            title: "日光山 輪王寺（三佛堂・大猷院）",
                            description: "午前至午後早",
                            mustPay: mustPayItem("tokyo17", "nikko", "輪王寺券（三佛堂＋大猷院）（大人）"),
                            price: "套票大人 900 日圓",
                            detail: (
                              <>
                                <TimeNotice
                                  items={[
                                    { time: "15:30", role: "受付終了", note: "11–3 月閉門 16:00；受付閉門 30 分前" },
                                    { time: "13:30", role: "套票受付", note: "冬期輪王寺券（三佛堂＋大猷院）受付至 13:30" },
                                  ]}
                                />
                                <TimeList
                                  times={[
                                    "三佛堂單獨 400 日圓、大猷院單獨 550 日圓；兩處用套票 900 日圓",
                                    "現金；先辦套票再入",
                                  ]}
                                />
                              </>
                            ),
                            link: { href: refs.nikkoRinnojiInfo.href, label: refs.nikkoRinnojiInfo.title },
                          },
                          {
                            highlight: true,
                            title: "日光東照宮（順路）",
                            description: "輪王寺之後",
                            mustPay: mustPayItem("tokyo17", "nikko", "日光東照宮（大人）"),
                            price: "大人 1,600 日圓",
                            detail: (
                              <>
                                <TimeNotice
                                  items={[
                                    { time: "15:30", role: "受付終了", note: "冬期受付閉門 30 分前" },
                                  ]}
                                />
                                <TimeList
                                  times={[
                                    "山內徒歩圈；現金",
                                    "時間不夠可只走輪王寺",
                                  ]}
                                />
                              </>
                            ),
                            link: { href: refs.nikkoToshogu.href, label: refs.nikkoToshogu.title },
                          },
                          {
                            title: "二荒山神社本社（順路・任意）",
                            description: "短停",
                            detail: (
                              <TimeList
                                times={[
                                  "本社參拝無料；神苑另收費",
                                  "受付閉門 30 分前",
                                ]}
                              />
                            ),
                            link: { href: refs.nikkoFutarasan.href, label: refs.nikkoFutarasan.title },
                          },
                          {
                            kind: "transport",
                            title: "東武日光回大山",
                            description: "約 15:30 離開山內",
                            detail: (
                              <TimeList
                                times={[
                                  "冬閉門 16:00，預留下山與巴士回駅",
                                  "特急回淺草／北千住後轉池袋，普通回大山；南口步行約 3 分",
                                  "回程特急末班與星期日臨時便；不要拖到閉門才離境",
                                ]}
                              />
                            ),
                            link: { href: refs.mapsOyamaTobuNikko.href, label: "Google 地圖：大山駅至東武日光駅" },
                          },
                        ]}
                        idScope="tokyo17:早上:日光輪王寺"
                      />
                    </AlternativeActivity>
                    <AlternativeActivity kind="trip" id="tokyo17-morning-studio" tabLabel="哈利波特影城" tabDetail="全日・須改票" title="豊島園影城 Standard">
                      <Timeline items={[
                        {
                          kind: "transport",
                          title: "大山住宿至豊島園",
                          description: "門到門預留約 60 分 · 每人單程 IC ¥364",
                          detail: <StudioRoute />,
                          link: { href: refs.mapsOyamaStudio.href, label: "大山至影城" },
                        },
                        {
                          highlight: true,
                          title: "影城參觀約 3–4 小時",
                          description: "先確認 1/17 有效場次（待確認），前一晚留 10 分準備。",
                          detail: <StudioPrep />,
                        },
                        {
                          kind: "transport",
                          title: "豊島園回大山住宿",
                          description: "步行 2 分至豊島園駅，搭西武各停至池袋（6 站，¥207），轉東武東上線普通至大山（3 站，¥157），南口步行 3 分。",
                        },
                      ]} />
                    </AlternativeActivity>

                  </>
                ),
              },
              {
                label: "下午",
                children: (
                  <>
                    <AlternativeActivity kind="trip" id="tokyo17-afternoon-kurazato" tabLabel="蔵里一帶" tabDetail="小江戸蔵里" tabImage={supportPhotos.koedoKurari} title="時間不夠走喜多院時，午後改在蔵里一帶">
                      <Timeline
                        items={[
                          {
                            highlight: true,
                            guideTime: "日落後",
                            title: "小江戸蔵里「KURA PLANET」",
                            image: supportPhotos.koedoKurari,
                            description: "日沒後至約 21:00；也可先到館區",
                            price: "免費",
                            detail: (
                              <>
                                <TimeNotice
                                  items={[
                                    { time: "日沒後至約 21:00", role: "開至", note: "期間 2026-11-28 至 2027-02-28；免費。荒天或中止" },
                                  ]}
                                />
                                <TimeList
                                  times={[
                                    "川越駅徒歩約 15 分，本川越駅徒歩約 3 分",
                                    "可在附近吃晚飯後回大山",
                                  ]}
                                />
                              </>
                            ),
                            link: { href: refs.mapsKawagoeKurari.href, label: "Google 地圖：川越駅步行至小江戸蔵里" },
                          },
                        ]}
                      />
                    </AlternativeActivity>
                    <AlternativeActivity kind="trip" id="tokyo17-afternoon-teamlab" tabLabel="teamLab" tabDetail="teamLab Planets" tabImage={supportPhotos.teamlabPlanets} title="本日下午改去 teamLab Planets">
                      <Timeline
                        items={[
                          {
                            kind: "transport",
                            highlight: true,
                            title: "teamLab Planets",
                            description: "池袋至豊洲車程約 27–32 分，步行約 10 分",
                            ticket: {
                              confirmationId: "teamlab-tokyo17",
                              price: "票價按場次，待確認",
                              hours: "8:00–22:00（最終入場為閉館前 1 小時）；會期至 2027 年底",
                              location: "東京都江東區豐洲6-1-16 teamLab Planets TOKYO",
                              link: { href: refs.teamlabTickets.href, label: "官網日時指定預購" },
                            },
                            detail: (
                              <>
                                <TimeList
                                  times={[
                                    "川越駅乘東武東上線往池袋，班次及車程待確認。",
                                    "轉有樂町線往新木場，經飯田橋、有樂町、月島至豊洲（約 27–32 分）。",
                                    "7 號出口步行約 10 分，或搭ゆりかもめ一站至新豊洲再步行約 1 分。",
                                    <>現場不售票。先買指定時段，入場出示 <TextLink href="https://teamlabplanets.dmm.com/en/help">QR 電子票</TextLink>。</>,
                                  ]}
                                />
                                {" "}

                              </>
                            ),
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
                    <AlternativeActivity kind="trip" id="tokyo17-evening-marunouchi" tabLabel="丸の内燈飾" tabDetail="丸の内" tabImage={supportPhotos.marunouchi} title="由川越或大山改看丸の内燈飾">
                      <Timeline
                        items={[
                          {
                            kind: "transport",
                            title: "東京駅丸の内仲通り",
                            image: supportPhotos.marunouchi,
                            description: origin + "出發 · 點燈 16:00–23:00",
                            price: "免費",
                            detail: (
                              <>
                                <TimeNotice
                                  items={[
                                    { time: "11:00–22:00", role: "開至", note: "KITTEガーデン週日；免費。惡劣天氣可能關閉" },
                                  ]}
                                />
                                <TimeList
                                  times={[
                                    "2026-11-12 至 2027-02-14",
                                    teamlab ? "步行約 10 分至豊洲，乘有樂町線至有樂町，轉 JR 山手線 1 站至東京。" : "東武東上線至池袋，轉丸ノ內線至東京。",
                                  ]}
                                />
                              </>
                            ),

                          },
                          tokyoReturn,
                        ]}
                      />
                      <p className="text-base">
                        <TextLink href={refs.mapsKawagoeTokyo.href}>川越駅至東京駅</TextLink>
                        {" · "}
                        <TextLink href={refs.mapsNakadori.href}>丸の内仲通り</TextLink>
                        {" · "}
                        <TextLink href={refs.mapsKitteGarden.href}>KITTEガーデン</TextLink>
                      </p>
                    </AlternativeActivity>
                    <AlternativeActivity kind="trip" id="tokyo17-evening-shibuya-sky" tabLabel="SHIBUYA SKY" tabDetail="SHIBUYA SKY" tabImage={supportPhotos.shibuyaSky} title="改在本日傍晚去 SHIBUYA SKY">
                      <Timeline
                        items={[
                          {
                            kind: "transport",
                            title: "SHIBUYA SKY",
                            description: origin + "出發 · 15:00 後時段",
                            ticket: {
                              confirmationId: "sky-tokyo17",
                              price: "¥3,400",
                              hours: "10:00–22:30（最終入場 21:20）",
                              location: "渋谷スクランブルスクエア",
                              sale: "2027-01-03 00:00開賣 1/17 票",
                              link: { href: refs.skyTickets.href, label: "日時指定券" },
                            },
                            detail: (
                              <>
                                <>
                                  <TimeList
                                    times={[
                                      "10:00–14:59 為 2,700 日圓；窗口各貴 300 日圓",
                                      "WEB 完售則窗口也不能買該時段。強風或關屋頂",
                                      teamlab ? "步行約 10 分至豊洲，有樂町線至有樂町，轉 JR 山手線至渋谷。" : "東武東上線至池袋，轉副都心線至渋谷。",
                                    ]}
                                  />
                                </>
                              </>
                            ),

                          },
                          {
                            kind: "transport",
                            title: "回大山",
                            description: "SKY 後回程 · 池袋普通車末班現為 00:35",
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
                title: "由大山住宿出發",
                description: "約 09:00–09:15",
                mustPay: mustPayItem("tokyo17", "main", "東武東上線來回（大山↔川越）（IC）"),
                detail: (
                  <>
                  <details>
                    <summary>備選購票 · 初場所／吉卜力</summary>
                    <TicketConfirmation id="sumo">
                      <p><TextLink href={refs.sumoTickets.href}>初場所</TextLink> · 2026-12-05 10:00開賣，先確認有座位。</p>
                    </TicketConfirmation>
                    <TicketConfirmation id="ghibli">
                      <p><TextLink href={refs.ghibliTicket.href}>吉卜力美術館</TextLink> · 2026-12-10 10:00開賣，須預購指定場次。</p>
                    </TicketConfirmation>
                  </details>
                  <TimeList
                    intro="南口步行約 3 分入大山駅。急行、快速、川越特急、準急都不停大山，先乘普通"
                    times={[
                      "09:37 普通（川越市行）直達，10:29 到川越（52 分）",
                      "或 10:06 志木下車，有 11 分轉乘 10:17 急行",
                    ]}
                    note="門到門至川越駅約 55–75 分（含步行與候車）。也可坐到下一站川越市，喜多院徒歩約 18 分。"
                  />
                  </>
                ),
                link: { href: refs.mapsOyamaKawagoe.href, label: "Google 地圖：大山駅至川越駅" },
              },
                {
                highlight: true,
                title: "喜多院（先去）",
                image: supportPhotos.kitain,
                description: "10:50–11:45 · 參觀約 55 分",
                mustPay: mustPayItem("tokyo17", "main", "喜多院（大人）"),
                detail: (
                  <>
                    <TimeNotice
                      items={[
                        { time: "9:00–16:20", role: "營業", note: "冬日日祝" },
                        { time: "15:50", role: "最後入場" },
                      ]}
                    />
                    <TimeList
                      times={[
                        "看客殿（家光誕生の間）、書院與五百羅漢",
                        "川越駅徒歩約 20 分，或乘小江戸巡回バス（現行大人 220 日圓；3 次以上可考慮 1 日券 600 日圓，時刻為 2025-04-01 表）",
                      ]}
                    />
                  </>
                ),
                link: { href: refs.mapsKawagoeKitain.href, label: "Google 地圖：川越駅步行至喜多院" },
              },
                {
                highlight: true,
                title: "仙波東照宮",
                description: "11:50–12:15 · 參觀約 25 分",
                detail: (
                  <>
                    <TimeNotice
                      items={[
                        { time: "10:00–16:00", role: "公開", note: "門內公開" },
                      ]}
                    />
                    <TimeList
                      times={[
                        "喜多院南側，歩約 3–5 分",
                        "特別公開或要收費",
                        "御朱印在境內カフェ ANDON，300 日圓",
                      ]}
                    />
                  </>
                ),
                link: { href: refs.mapsKitainSenba.href, label: "喜多院至仙波東照宮" },
              },
                ],
              },
              {
                label: "下午",
                continueMainFrom: "早上",
                continueMainWhenIds: fullDayRoutes,
                items: [
                {
                highlight: true,
                title: "蔵造りの町並み、時の鐘、午餐",
                image: supportPhotos.tokiNoKane,
                description: "約 12:30 午餐，下午逛老街",
                detail: (
                  <>
                    <TimeNotice
                      items={[
                        { time: "6:00、12:00、15:00、18:00", role: "鳴鐘", note: "時の鐘每日；免費" },
                        { time: "18:00 前", role: "要買完", note: "菓匠右門 時の鐘店買いも恋；年末年始以外無休" },
                        { time: "17:00 前", role: "会館入場", note: "川越まつり会館 10–3 月；一般 300 日圓" },
                        { time: "16:30 前", role: "御殿入場", note: "本丸御殿；一般 100 日圓；週日開館" },
                      ]}
                    />
                    <TimeList
                      times={[
                        oldTown ? "時の鐘附近午餐。" : "仙波東照宮向北步行至一番街。",
                        "午餐後走菓子屋横丁，再回時の鐘。各店定休不同。",
                      ]}
                    />
                    <ShareLinks links={[{ href: refs.imokoiReview.href, label: refs.imokoiReview.title }]} />
                  </>
                ),
                link: { href: refs.mapsKawagoeToki.href, label: "Google 地圖：川越駅步行至時の鐘" },
              },
                {
                title: "蓮馨寺短停",
                description: "時の鐘步行約 6 分到蓮馨寺，再往小江戸蔵里",
                detail: (
                  <>
                    <TimeList
                      times={[
                        "沿本川越方向走，日落前可先晚餐。",
                      ]}
                    />
                    <ShareLinks links={[{ href: refs.mapsRenkeijiKurari.href, label: "蓮馨寺至小江戸蔵里" }]} />
                  </>
                ),
                link: { href: refs.mapsTokiRenkeiji.href, label: "時の鐘至蓮馨寺" },
              },
                ],
              },
              {
                label: "晚上",
                continueMainFrom: "早上",
                continueMainWhenIds: fullDayRoutes,
                items: teamlab ? [{
                  kind: "transport",
                  title: "大山住宿",
                  description: "teamLab 步行約 10 分，豊洲至池袋約 27–32 分",
                  detail: <TimeList times={["有樂町線至池袋，轉東武東上線普通搭 3 站至大山，南口步行約 3 分。"]} note="池袋現行普通末班 00:35–00:40。" />,
                }] : [
                ...(kurazato ? [] : [{
                highlight: true,
                guideTime: "日落後",
                title: "小江戸蔵里「KURA PLANET」",
                image: supportPhotos.koedoKurari,
                description: "日沒後至約 21:00",
                price: "免費",
                detail: (
                  <>
                    <TimeNotice
                      items={[
                        { time: "日沒後至約 21:00", role: "開至", note: "期間 2026-11-28 至 2027-02-28；免費。荒天或中止" },
                      ]}
                    />
                    <TimeList
                      times={[
                        "川越駅徒歩約 15 分，本川越駅徒歩約 3 分",
                        "可在附近吃晚飯後回大山",
                      ]}
                    />
                  </>
                ),
                link: { href: refs.mapsKawagoeKurari.href, label: "Google 地圖：川越駅步行至小江戸蔵里" },
              }]),
                {
                title: "大山住宿",
                description: "步行約 15 分至川越駅，轉東武東上線",
                detail: (
                  <TimeList
                    selectable
                    listId="tokyo17:main:tobu-return" referenceTime="20:39"
                    intro="普通可直達，或在成増／志木／朝霞台轉入停大山的普通"
                    times={[
                      { id: "20:39", label: "20:39–21:23 · 普通直達" },
                      { id: "20:30", label: "20:30–21:08 · 成増轉普通" },
                      { id: "23:44", label: "23:44–00:24 · 末班普通直達" },
                    ]}
                    note="來回車資已計入出發。到大山後南口步行約 3 分。"
                  />
                ),
                link: { href: refs.mapsOyamaKawagoe.href, label: "Google 地圖：大山駅至川越駅" },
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
                id: "tokyo17-imokoi",
                kind: "goods",
                periods: ["早上"],
                item: "いも恋",
                image: foodPhotos.imokoi,
                order: "要買",
                shop: { href: foodPlaces.umonToki.mapsHref, label: "菓匠右門 時の鐘店" },
                address: foodPlaces.umonToki.address,
                walk: "蔵造りの町並み · 時の鐘旁",
                hours: "10:00–18:00，年末年始以外無休",
                price: "公式 5個入 1,250 日圓、10個入 2,600 日圓（稅込）",
                share: [{ href: refs.imokoiReview.href, label: refs.imokoiReview.title }],
              },
            ]}
          />
        }
      />
    </DayPanel>
  );
}

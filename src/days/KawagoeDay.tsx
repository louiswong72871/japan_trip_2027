import { ConfirmableStatus } from "../components/ConfirmableStatus";
import { AlternativeActivity, AlternativeSlots, DaySchedule } from "../components/Alternatives";
import { DataTable } from "../components/DataTable";
import { MustBuy } from "../components/MustBuy";
import { DayPanel } from "../components/DayPanel";
import { ShareLinks } from "../components/ShareLinks";
import { SourceList } from "../components/SourceList";
import { TextLink } from "../components/TextLink";
import { TimeList } from "../components/TimeList";
import { TimeNotice } from "../components/TimeNotice";
import { Timeline, TimelinePeriods } from "../components/Timeline";
import { mustPayItem } from "../data/dayMustPay";
import { days } from "../data/pages";
import { refs } from "../data/refs";
import { supportPhotos } from "../data/supportPhotos";

const day = days[7];

export function KawagoeDay() {
  return (
    <DayPanel day={day}>
      <DaySchedule
        alternatives={
          <AlternativeSlots
            mainTabLabels={{
              早上: "chill 玩（喜多院）",
              下午: "小江戸散步",
              晚上: "KURA PLANET",
            }}
            mainTabDetails={{
              早上: "喜多院、仙波東照宮",
              下午: "一番街、時の鐘、菓子屋横丁、蓮馨寺",
              晚上: "小江戸蔵里",
            }}
            mainTabImages={{
              早上: supportPhotos.kitain,
              下午: supportPhotos.tokiNoKane,
              晚上: supportPhotos.koedoKurari,
            }}
            supplements={[
              {
                label: "早上",
                children: (
                  <>
                    <AlternativeActivity kind="trip" id="tokyo17-morning-kura-town" tabLabel="時の鐘散步" tabDetail="時の鐘、蔵造りの町並み" tabImage={supportPhotos.tokiNoKane} title="喜多院未能入內或時間不夠：改走時の鐘與蔵造りの町並み">
                      <Timeline
                        items={[
                          {
                            kind: "transport",
                            title: "仍由大山住宿出發至川越駅",
                            description: "約 09:00–09:15（估算）",
                            mustPay: mustPayItem("tokyo17", "main", "東武東上線來回（大山↔川越）（IC）"),
                            detail: (
                              <TimeList
                                times={[
                                  "南口步行約 3 分入大山駅。急行、快速、川越特急、準急都不停大山，先乘普通",
                                  "門到門至川越駅約 55–75 分（估算，含步行與候車）",
                                ]}
                              />
                            ),
                            link: { href: refs.mapsOyamaKawagoe.href, label: "Google 地圖：大山駅至川越駅" },
                          },
                          {
                            title: "時の鐘、蔵造りの町並み、午餐",
                            image: supportPhotos.tokiNoKane,
                            description: "上午至午後",
                            price: "時の鐘免費",
                            detail: (
                              <>
                                <TimeNotice
                                  items={[
                                    { time: "6:00、12:00、15:00、18:00", role: "鳴鐘", note: "時の鐘每日" },
                                    { time: "9:30–17:30", role: "營業", note: "川越まつり会館 10–3 月；入館至 17:00，一般 300 日圓；1/17 不是休館日" },
                                    { time: "9:00–17:00", role: "營業", note: "本丸御殿；入館至 16:30，一般 100 日圓；週日開館" },
                                  ]}
                                />
                                <TimeList
                                  times={[
                                    "由川越駅步行前往；步行分鐘出發前再對地圖",
                                    "一帶午餐，不必預先訂位",
                                    "可再走菓子屋横丁；各店定休不同",
                                  ]}
                                />
                              </>
                            ),
                            link: { href: refs.mapsKawagoeToki.href, label: "Google 地圖：川越駅步行至時の鐘" },
                          },
                        ]}
                      />
                    </AlternativeActivity>
                    <AlternativeActivity kind="trip" id="tokyo17-morning-shinrin" tabLabel="森林公園" tabDetail="国営武蔵丘陵森林公園" tabImage={supportPhotos.shinrinKoen} title="改走国営武蔵丘陵森林公園（全日）">
                      <Timeline
                        items={[
                          {
                            kind: "transport",
                            title: "由大山住宿出發至森林公園駅",
                            description: "約 08:15–08:25（估算；趕 08:29 列車、09:37 南口巴士）",
                            price: "IC 大人 670 日圓，來回約 1,340 日圓",
                            detail: (
                              <TimeList
                                times={[
                                  "南口步行約 3 分入大山駅。急行、快速、川越特急、準急、快速急行都不停大山，先乘普通，在上板橋或朝霞台轉快速急行",
                                  "現行一例：08:29 發、09:27 到森林公園，乘換 2 次",
                                  "北口乘川越観光自動車南口直行巴士，約 7 分；12–3 月土日祝 9:37、10:02、10:30…（平日停開）。運賃出發前再對",
                                  "門到門至南口約 80–100 分（估算，含步行、候車、巴士）",
                                ]}
                              />
                            ),
                            link: { href: refs.mapsOyamaShinrin.href, label: "Google 地圖：大山駅至森林公園駅" },
                          },
                          {
                            title: "園內步行、午餐",
                            image: supportPhotos.shinrinKoen,
                            description: "約 09:45–15:30",
                            price: "入園 大人（高校生以上）450 日圓",
                            detail: (
                              <>
                                <TimeNotice
                                  items={[
                                    { time: "9:30–16:00", role: "開園", note: "12–2 月；1/17（日）不是既定休園日" },
                                    { time: "15:40 或 16:10 前", role: "建議到達", note: "回到南口巴士站；最遲 16:10" },
                                  ]}
                                />
                                <TimeList
                                  times={[
                                    "滯留南口一帶較穩。園路或結冰，穿防滑鞋，走主要園路，不要走未整備山路",
                                    "為何改走：同線再北、比川越靜；比江之島少跨半個東京。冬日 16:00 閉園，不必留到晚上",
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
                                  "錯過南口末班：改西口或滑川中學校的国際十王交通回駅，或的士。不要在園內等到閉園才找車",
                                  "早上到站才發現休園或巴士停開：同線折返川越，改走主線",
                                ]}
                              />
                            ),
                            link: { href: refs.mapsOyamaShinrin.href, label: "Google 地圖：大山駅至森林公園駅" },
                          },
                        ]}
                      />
                    </AlternativeActivity>
                    <AlternativeActivity kind="trip" id="tokyo17-morning-yanaka" tabLabel="庭園谷中" tabDetail="旧古河庭園、六義園、谷中" tabImage={supportPhotos.kyuFurukawa} title="改走旧古河庭園、六義園與谷中（全日）">
                      <Timeline
                        items={[
                          {
                            kind: "transport",
                            title: "由大山住宿出發至旧古河庭園",
                            description: "約 08:30–08:45（估算；趕 9:00 開園）",
                            price: "IC 大人 356 日圓，來回約 712 日圓",
                            detail: (
                              <TimeList
                                times={[
                                  "南口步行約 3 分，普通至池袋，轉山手線至駒込，徒歩約 7–12 分",
                                  "現行一例：09:04 發、09:31 到庭園，乘換 1 次（車站至庭園約 27 分）",
                                  "門到門約 35–50 分（估算）",
                                  "為何改走：離大山近，不重複 1/15 丸の內或 1/18 浅草。1/17 沒有庭園夜間點燈（六義園夜間至 2026-12-06）",
                                ]}
                              />
                            ),
                            link: { href: refs.mapsOyamaFurukawa.href, label: "Google 地圖：大山駅至旧古河庭園" },
                          },
                          {
                            title: "旧古河庭園、六義園",
                            image: supportPhotos.kyuFurukawa,
                            description: "上午至午後",
                            price: "園結び共通券一般 400 日圓；分買則旧古河 150、六義園 300 日圓",
                            detail: (
                              <>
                                <TimeNotice
                                  items={[
                                    { time: "9:00–17:00", role: "開園", note: "兩園；入園至 16:30。年末年始休，1/17 有開" },
                                    { time: "11:00、14:00", role: "導覽", note: "週日免費庭園導覽，約 1 小時；天候或中止" },
                                  ]}
                                />
                                <TimeList
                                  times={[
                                    "兩園之間步行約 15–25 分（估算，經駒込一帶）",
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
                                    "經日暮里或駒込、池袋回大山；池袋普通至大山約 5 分，IC 157 日圓。南口步行約 3 分。現行池袋普通可至 00:35 發、00:40 到大山（駅探 2026-12-04）。2027 時刻出發前再對",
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
                    <AlternativeActivity kind="trip" id="tokyo17-afternoon-teamlab" tabLabel="teamLab" tabDetail="teamLab Planets" tabImage={supportPhotos.teamlabPlanets} title="1/15 未去成的 teamLab，改在本日下午">
                      <ConfirmableStatus id="teamlab" />
                      <Timeline
                        items={[
                          {
                            kind: "transport",
                            title: "由大山駅出發往 teamLab Planets",
                            description: "門到門約 55–70 分（估算）",
                            detail: (
                              <>
                                <TimeList
                                  times={[
                                    <>
                                      仍須
                                      <TextLink href={refs.teamlabTickets.href}>官網日時指定預購</TextLink>
                                      QR 票，現場窗口不賣
                                    </>,
                                    "東武東上線至池袋（約 6 分），轉有樂町線至豐洲（池袋至豐洲車上約 27 分，不含轉乘）",
                                    "豐洲 7 番出口步行約 10 分，或轉ゆりかもめ一站至新豐洲再步行約 1 分",
                                  ]}
                                />
                                {" "}
                                <TextLink href={refs.mapsOyamaTeamlab.href}>大山駅至 teamLab Planets</TextLink>
                              </>
                            ),
                          },
                          {
                            kind: "transport",
                            title: "回大山",
                            description: "參觀後；現行池袋普通末班 00:35",
                            detail: (
                              <TimeList
                                times={[
                                  "步行回豊洲駅，乘有樂町線至池袋，轉東武東上線普通至大山（急行、快速、川越特急、準急都不停大山）",
                                  "與去程同一路線逆向；南口步行約 3 分",
                                  "現行池袋普通可至 00:35 發、00:40 到大山（駅探 2026-12-04）。2027 時刻出發前再對",
                                ]}
                              />
                            ),
                            link: { href: refs.mapsOyamaTeamlab.href, label: "Google 地圖：大山駅至 teamLab Planets" },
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
                            title: "前往東京駅丸の内仲通り",
                            image: supportPhotos.marunouchi,
                            description: "16:00–23:00",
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
                                    "若人已回大山，由大山駅出發：東武東上線至池袋轉丸ノ內線至東京；車上約 29–30 分，IC 370 日圓",
                                    "若由川越直接去東京駅，屬跨區折返；已回大山就不要再繞川越→東京駅",
                                    "由川越駅至東京駅的車上時間出發前再對",
                                    "看完後由東京駅丸ノ內線至池袋，轉東武東上線普通至大山（急行、快速、川越特急、準急都不停大山）；車上約 29–30 分，IC 370 日圓。南口步行約 3 分。現行末班一例：東京駅 00:13 丸ノ內線池袋行，池袋轉 00:35 東武普通，00:40 到大山（駅探 2026-12-04）。2027 時刻出發前再對",
                                  ]}
                                />
                              </>
                            ),
                            link: { href: refs.mapsOyamaMarunouchi.href, label: "Google 地圖：大山駅至東京駅" },
                          },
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
                      <ConfirmableStatus id="sky" />
                      <Timeline
                        items={[
                          {
                            kind: "transport",
                            title: "由川越或大山前往渋谷",
                            description: "15:00 後時段",
                            price: "WEB 大人 3,400 日圓",
                            detail: (
                              <>
                                <>
                                  <TimeNotice
                                    items={[
                                      { time: "2027-01-03 00:00（日本時間）", role: "開賣", note: "1/17 票" },
                                    ]}
                                  />
                                  <TimeList
                                    times={[
                                      <>
                                        須
                                        <TextLink href={refs.skyTickets.href}>日時指定券</TextLink>
                                      </>,
                                      "10:00–14:59 為 2,700 日圓；窗口各貴 300 日圓",
                                      "WEB 完售則窗口也不能買該時段。強風或關屋頂",
                                      "購買時再對官網",
                                      "若已回大山，由大山駅出發；門到門時間出發前再對",
                                      "若由川越再赴渋谷，屬跨區折返，出發前再對路線與末班",
                                    ]}
                                  />
                                </>
                              </>
                            ),
                            link: { href: refs.mapsOyamaSky.href, label: "Google 地圖：大山駅至 SHIBUYA SKY" },
                          },
                          {
                            kind: "transport",
                            title: "回大山",
                            description: "SKY 後；現行池袋普通末班 00:35",
                            detail: (
                              <TimeList
                                times={[
                                  "渋谷駅乘東京メトロ副都心線或JR山手線至池袋，轉東武東上線普通至大山（急行、快速、川越特急、準急都不停大山）",
                                  "南口步行約 3 分",
                                  "現行末班一例：渋谷 00:08 副都心線池袋行，池袋 00:24 到、00:35 東武普通，00:40 到大山（Yahoo!乗換案内，2027-01-16 終電指定，查閲 2026-12-05）。2027 時刻出發前再對",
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
                description: "約 09:00–09:15（估算）",
                mustPay: mustPayItem("tokyo17", "main", "東武東上線來回（大山↔川越）（IC）"),
                detail: (
                  <TimeList
                    intro="南口步行約 3 分入大山駅。急行、快速、川越特急、準急都不停大山，先乘普通"
                    times={[
                      "09:37 普通（川越市行）直達，10:29 到川越",
                      "或同班 10:06 到志木，轉 10:17 急行",
                    ]}
                    note="門到門至川越駅約 55–75 分（估算，含步行與候車）。也可坐到下一站川越市，喜多院徒歩約 18 分。"
                  />
                ),
                link: { href: refs.mapsOyamaKawagoe.href, label: "Google 地圖：大山駅至川越駅" },
              },
                {
                title: "喜多院（先去）",
                image: supportPhotos.kitain,
                description: "上午",
                mustPay: mustPayItem("tokyo17", "main", "喜多院（大人）"),
                detail: (
                  <>
                    <TimeNotice
                      items={[
                        { time: "9:00–16:20", role: "營業", note: "冬日日祝" },
                        { time: "15:50", role: "受付", note: "受付至 15:50" },
                      ]}
                    />
                    <TimeList
                      times={[
                        "看客殿（家光誕生の間）、書院與五百羅漢",
                        "川越駅徒歩約 20 分，或乘小江戸巡回バス（現行大人 220 日圓；3 次以上可考慮 1 日券 600 日圓，時刻為 2025-04-01 表，出發前再對）",
                      ]}
                    />
                  </>
                ),
                link: { href: refs.mapsKawagoeKitain.href, label: "Google 地圖：川越駅步行至喜多院" },
              },
                {
                title: "仙波東照宮",
                description: "喜多院之後、往北走一番街之前；短停 15–30 分",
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
                        "停 15–30 分，再往北到一番街",
                        "特別公開或要收費，出發前再對",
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
                items: [
                {
                title: "蔵造りの町並み、時の鐘、午餐",
                image: supportPhotos.tokiNoKane,
                description: "正午前後至午後",
                detail: (
                  <>
                    <TimeNotice
                      items={[
                        { time: "6:00、12:00、15:00、18:00", role: "鳴鐘", note: "時の鐘每日；免費" },
                        { time: "10:00–18:00", role: "營業", note: "菓匠右門 時の鐘店買いも恋；年末年始以外無休" },
                        { time: "9:30–17:30", role: "營業", note: "川越まつり会館 10–3 月；入館至 17:00，一般 300 日圓；1/17 不是休館日" },
                        { time: "9:00–17:00", role: "營業", note: "本丸御殿；入館至 16:30，一般 100 日圓；週日開館" },
                      ]}
                    />
                    <TimeList
                      times={[
                        "由仙波東照宮向北走到一番街",
                        "一帶午餐，不必預先訂位",
                        "再走菓子屋横丁；各店定休不同",
                      ]}
                    />
                    <ShareLinks links={[{ href: refs.imokoiReview.href, label: refs.imokoiReview.title }]} />
                  </>
                ),
                link: { href: refs.mapsKawagoeToki.href, label: "Google 地圖：川越駅步行至時の鐘" },
              },
                {
                title: "蓮馨寺（順路短停）",
                description: "由一番街／時の鐘往本川越、小江戸蔵里路上",
                detail: (
                  <>
                    <TimeList
                      times={[
                        "境內可參觀",
                        "時の鐘徒歩約 6 分",
                        "再走去小江戸蔵里",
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
                items: [
                {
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
              },
                {
                title: "東武東上線回大山",
                description: "點燈結束後",
                detail: (
                  <TimeList
                    selectable
                    listId="tokyo17:main:tobu-return"
                    intro="普通可直達，或在成増／志木／朝霞台轉入停大山的普通"
                    times={[
                      { id: "20:39", label: "20:39 川越普通直達，21:23 到大山（44 分）" },
                      { id: "20:30", label: "20:30 急行轉成増，21:08 到（38 分）" },
                      { id: "23:44", label: "末班 23:44 普通直達，0:24 到大山" },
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
                shop: { href: refs.mapsUmonToki.href, label: "菓匠右門 時の鐘店" },
                walk: "在時の鐘旁，蔵造りの町並み順路",
                hours: "10:00–18:00，年末年始以外無休",
                price: "公式 5個入 1,250 日圓、10個入 2,600 日圓（稅込）；店頭出發前再對",
                share: [{ href: refs.imokoiReview.href, label: refs.imokoiReview.title }],
              },
            ]}
          />
        }
      />
      <section className="mt-8" aria-labelledby="tokyo17-rejected">
        <h2 id="tokyo17-rejected" className="text-lg font-bold">
          未寫入行程的比較
        </h2>
        <div className="mt-3">
          <DataTable
            columns={["方案", "門到門（現行估）", "結論"]}
            rows={[
              [
                "江之島（可加鎌倉）",
                "車站約 1 小時 32 分、3 次轉乘、IC 1,005 日圓；加步行與橋約 1 小時 50 分–2 小時 10 分。回程一例 19:36–21:06。湘南の宝石 2026-12-01 至 2027-02-28，1/16 起 17:30 點燈；1/17 結束時刻未寫死。岩屋 9:00–17:00，大人 500 日圓；夜間苑 500、塔 800 日圓。",
                "不採納。比川越遠約一倍，要跨城。前一晚是哈利波特，翌日早浅草與成田。",
              ],
              [
                "長瀞",
                "約 2 小時 2 分、4 次轉乘、IC 1,462 日圓。末班現行 21:44 發、翌日 00:05 到大山。こたつ舟 2027 官方檔期未公布。岩畳或結冰。",
                "不採納當行程頁。太遠、轉太多；船班出發前再對。",
              ],
              [
                "嵐山渓谷",
                "至武蔵嵐山駅約 1 小時 7 分、IC 743 日圓；再徒步約 35–50 分或巴士加步行。2026-09 土砂崩，遊歩道一部通行止、重開未定。1 月 BBQ 場多半休。",
                "不採納。冬季風險與封路。",
              ],
              [
                "等々力渓谷",
                "車站約 46 分、IC 589 日圓。谷約 1 公里；11–2 月日本庭園 9:00–16:30（1/17 有開）。園路不平，無夜間照明，天黑勿入；或結冰。",
                "不採納當全日。太短，且要往南跨城。",
              ],
              [
                "深大寺",
                "約 1 小時 5–11 分（含巴士）、IC 約 816–879 日圓。冬日開門 6:00、閉門 17:00。",
                "不採納。又是寺院與蕎麥，功能近川越，跨城較遠。",
              ],
            ]}
          />
        </div>
      </section>
      <SourceList
        links={[
          refs.tojoLine,
          refs.tojoStopsPdf,
          refs.tobuFare,
          refs.ekitanOyamaKawagoe,
          refs.kitainVisit,
          refs.kitainCity,
          refs.senbaToshoguHachimangu,
          refs.senbaToshoguKoedo,
          refs.koedoRekishiCourse,
          refs.renkeijiOfficial,
          refs.jrOdekakeSenba,
          refs.tokiNoKane,
          refs.kurazukuri,
          refs.honmaruHours,
          refs.matsuriKaikan,
          refs.kurariLightup,
          refs.eagleBusFare,
          refs.eagleBusTime,
          refs.skyTickets,
          refs.teamlabTickets,
          refs.teamlabAccess,
          refs.marunouchiIllumi,
          refs.kitteGarden,
          refs.mapsOyamaKawagoe,
          refs.mapsKawagoeKitain,
          refs.mapsKawagoeshiKitain,
          refs.mapsKawagoeToki,
          refs.mapsKawagoeKurari,
          refs.mapsKitainSenba,
          refs.mapsTokiRenkeiji,
          refs.mapsRenkeijiKurari,
          refs.mapsOyamaTeamlab,
          refs.mapsOyamaMarunouchi,
          refs.mapsOyamaSky,
          refs.mapsShibuyaOyama,
          refs.yahooShibuyaOyamaLast,
          refs.ekitanTokyoOyamaLast,
          refs.mapsKawagoeTokyo,
          refs.mapsNakadori,
          refs.mapsKitteGarden,
          refs.umonCompany,
          refs.umonImokoi,
          refs.imokoiReview,
          refs.mapsUmonToki,
          refs.shinrinkoenOfficial,
          refs.shinrinkoenHoursMlit,
          refs.shinrinSouthBusPdf,
          refs.shinrinReturnBusPdf,
          refs.kawagoeBusFare,
          refs.yahooOyamaShinrin,
          refs.yahooShinrinOyama,
          refs.yahooOyamaFurukawa,
          refs.yahooOyamaEnoshima,
          refs.yahooOyamaNagatoro,
          refs.kyuFurukawaOfficial,
          refs.rikugienOfficial,
          refs.rikugienLighting,
          refs.nezuHours,
          refs.enoshimaHoseki,
          refs.ranzanClosure,
          refs.nagatoroKotatsu,
          refs.todorokiOfficial,
          refs.jindaijiOfficial,
          refs.mapsOyamaShinrin,
          refs.mapsShinrinSouth,
          refs.mapsOyamaFurukawa,
          refs.mapsFurukawaRikugien,
          refs.mapsRikugienNezu,
          refs.mapsOyamaEnoshima,
          refs.mapsOyamaNagatoro,
          refs.mapsOyamaTodoroki,
          refs.mapsOyamaJindaiji,
          refs.mapsOyamaRanzan,
          refs.mapsOyamaKamakura,
        ]}
      />
    </DayPanel>
  );
}

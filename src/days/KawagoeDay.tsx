import { DayTopAlerts } from "../components/ConfirmableStatus";
import { AlternativeActivity, AlternativeSlots, DaySchedule } from "../components/Alternatives";
import { MustBuy } from "../components/MustBuy";
import { DayPanel } from "../components/DayPanel";
import { ShareLinks } from "../components/ShareLinks";
import { SourceList } from "../components/SourceList";
import { TextLink } from "../components/TextLink";
import { TimeList } from "../components/TimeList";
import { Timeline, TimelinePeriods } from "../components/Timeline";
import { days } from "../data/pages";
import { refs } from "../data/refs";

const day = days[7];

export function KawagoeDay() {
  return (
    <DayPanel day={day}>
      <DayTopAlerts
        ids={["sumo", "ghibli", "teamlab", "sky"]}
        note="主線是川越，不用預購門票。以下只在改選備選活動時須買。"
      />
      <DaySchedule
        alternatives={
          <AlternativeSlots
            supplements={[
              {
                label: "早上",
                children: (
                  <>
                    <AlternativeActivity kind="trip" id="tokyo17-morning-kura-town" title="喜多院未能入內或時間不夠：改走時の鐘與蔵造りの町並み">
                      <Timeline
                        items={[
                          {
                            kind: "transport",
                            title: "仍由大山住宿出發至川越駅",
                            description: "約 09:00–09:15（估算）",
                            price: "IC 大人 429 日圓，來回約 858 日圓",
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
                            description: "上午至午後",
                            price: "時の鐘免費",
                            detail: (
                              <TimeList
                                times={[
                                  "由川越駅步行前往；步行分鐘出發前再對地圖",
                                  "時の鐘每日 6:00、12:00、15:00、18:00 鳴鐘",
                                  "一帶午餐，不必預先訂位",
                                  "可再走菓子屋横丁；各店定休不同",
                                  "可選川越まつり会館（10–3 月 9:30–17:30，入館至 17:00，一般 300 日圓；1/17 不是休館日）",
                                  "或本丸御殿（9:00–17:00，入館至 16:30，一般 100 日圓；週日開館）",
                                ]}
                              />
                            ),
                            link: { href: refs.mapsKawagoeToki.href, label: "Google 地圖：川越駅步行至時の鐘" },
                          },
                        ]}
                      />
                    </AlternativeActivity>
                    <AlternativeActivity kind="trip" id="tokyo17-morning-sumo" title="已有 1/17 初場所票：上午改去両国国技館">
                      <Timeline
                        items={[
                          {
                            kind: "transport",
                            title: "由大山住宿出發",
                            description: "趕 8:45 開場",
                            detail: (
                              <TimeList
                                times={[
                                  "1/17 是一月場所中日，両国国技館，開場 8:45",
                                  "大山經池袋、秋葉原至両国，門到門約 60–75 分（估算，出發前再對）",
                                  "一般発売 2026-12-05 10:00（日本時間）。日曆可選不等於有位",
                                  "僅在已有票時使用這條早上行程",
                                ]}
                              />
                            ),
                            link: { href: refs.mapsOyamaKokugikan.href, label: "Google 地圖：大山駅至両国国技館" },
                          },
                        ]}
                      />
                      <p className="text-base">
                        <TextLink href={refs.sumoTickets.href}>チケット大相撲</TextLink>
                      </p>
                    </AlternativeActivity>
                    <AlternativeActivity kind="trip" id="tokyo17-morning-ghibli" title="已有 1/17 ジブリ日時指定票：上午改去三鷹">
                      <Timeline
                        items={[
                          {
                            kind: "transport",
                            title: "由大山住宿出發",
                            description: "趕 10:00 開館",
                            detail: (
                              <TimeList
                                times={[
                                  "僅在已有 1/17 日時指定票時使用",
                                  "1 月入場於 2026-12-10 10:00（日本時間）在ローチケ開賣，售完即止，窗口不賣",
                                  "官方開館 10:00–18:00；1/17（日）不在已公布休館日",
                                  "大山經池袋、新宿至三鷹再轉巴士，現行一例約 60 分、轉乘 3 次，門到門約 75–90 分（估算）",
                                ]}
                              />
                            ),
                            link: { href: refs.mapsOyamaGhibli.href, label: "Google 地圖：大山駅至ジブリ美術館" },
                          },
                        ]}
                      />
                      <p className="text-base">
                        <TextLink href={refs.ghibliTicket.href}>官方購票方法</TextLink>
                      </p>
                    </AlternativeActivity>
                    <AlternativeActivity kind="trip" id="tokyo17-morning-harry-standard" title="已有 1/17 上午哈利波特票：改走官方 Standard 場">
                      <Timeline
                        items={[
                          {
                            kind: "transport",
                            title: "由大山住宿出發",
                            description: "約 08:00–08:15（估算）",
                            price: "IC 370 日圓",
                            detail: (
                              <TimeList
                                times={[
                                  "趕 09:00–11:00 入場帶",
                                  "南口步行約 3 分，東武東上線至池袋再轉西武至豊島園",
                                  "門到門約 35–45 分（估算）",
                                  "官方 Standard 大人 6,600–7,300 日圓；須官方預購",
                                ]}
                              />
                            ),
                            link: { href: refs.mapsOyamaStudio.href, label: "Google 地圖：大山駅至影城" },
                          },
                        ]}
                      />
                      <p className="text-base">
                        <TextLink href={refs.studioTickets.href}>官方購票</TextLink>
                      </p>
                    </AlternativeActivity>
                  </>
                ),
              },
              {
                label: "下午",
                children: (
                  <>
                    <AlternativeActivity kind="trip" id="tokyo17-afternoon-kurazato" title="時間不夠走喜多院時，午後改在蔵里一帶">
                      <Timeline
                        items={[
                          {
                            title: "小江戸蔵里「KURA PLANET」",
                            description: "日沒後至約 21:00；也可先到館區",
                            price: "免費",
                            detail: (
                              <TimeList
                                times={[
                                  "官方期間 2026-11-28 至 2027-02-28，日沒後至約 21:00，免費；荒天或中止",
                                  "川越駅徒歩約 15 分，本川越駅徒歩約 3 分",
                                  "可在附近吃晚飯後回大山",
                                ]}
                              />
                            ),
                            link: { href: refs.mapsKawagoeKurari.href, label: "Google 地圖：川越駅步行至小江戸蔵里" },
                          },
                        ]}
                      />
                    </AlternativeActivity>
                    <AlternativeActivity kind="trip" id="tokyo17-afternoon-teamlab" title="1/15 未去成的 teamLab，改在本日下午">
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
                                    "仍須官網日時指定預購 QR 票，現場窗口不賣",
                                    "東武東上線至池袋（約 6 分），轉有樂町線至豐洲（官方池袋至豐洲車上約 27 分，不含轉乘）",
                                    "豐洲 7 番出口步行約 10 分，或轉ゆりかもめ一站至新豐洲再步行約 1 分",
                                  ]}
                                />
                                {" "}
                                <TextLink href={refs.teamlabTickets.href}>官方購票</TextLink>
                                {" · "}
                                <TextLink href={refs.mapsOyamaTeamlab.href}>大山駅至 teamLab Planets</TextLink>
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
                    <AlternativeActivity kind="trip" id="tokyo17-evening-marunouchi" title="由川越或大山改看丸の内燈飾">
                      <Timeline
                        items={[
                          {
                            kind: "transport",
                            title: "前往東京駅丸の内仲通り",
                            description: "16:00–23:00",
                            price: "免費",
                            detail: (
                              <TimeList
                                times={[
                                  "官方 2026-11-12 至 2027-02-14，16:00–23:00",
                                  "KITTEガーデン週日 11:00–22:00，免費；惡劣天氣可能關閉",
                                  "若人已回大山，由大山駅出發：東武東上線至池袋轉丸ノ內線至東京；車上約 29–30 分，IC 370 日圓",
                                  "若由川越直接去東京駅，屬跨區折返；已回大山就不要再繞川越→東京駅",
                                  "由川越駅至東京駅的車上時間出發前再對",
                                  "看完後回大山；末班出發前再對",
                                ]}
                              />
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
                    <AlternativeActivity kind="trip" id="tokyo17-evening-shibuya-sky" title="改在本日傍晚去 SHIBUYA SKY">
                      <Timeline
                        items={[
                          {
                            kind: "transport",
                            title: "由川越或大山前往渋谷",
                            description: "15:00 後時段",
                            price: "WEB 大人 3,400 日圓",
                            detail: (
                              <>
                                <TimeList
                                  times={[
                                    "須日時指定券。1/17 票於 2027-01-03 00:00（日本時間）開賣",
                                    "10:00–14:59 為 2,700 日圓；窗口各貴 300 日圓",
                                    "WEB 完售則窗口也不能買該時段。強風或關屋頂",
                                    "購買時再對官網",
                                    "若已回大山，由大山駅出發；門到門時間出發前再對",
                                    "若由川越再赴渋谷，屬跨區折返，出發前再對路線與末班",
                                  ]}
                                />
                                {" "}
                                <TextLink href={refs.skyTickets.href}>官方購票</TextLink>
                              </>
                            ),
                            link: { href: refs.mapsOyamaSky.href, label: "Google 地圖：大山駅至 SHIBUYA SKY" },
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
                price: "IC 大人 429 日圓，來回約 858 日圓",
                detail: (
                  <TimeList
                    intro="南口步行約 3 分入大山駅。急行、快速、川越特急、準急都不停大山，先乘普通。趕現行土休日一例："
                    times={[
                      "09:37 普通（川越市行）直達，10:29 到川越",
                      "或同班 10:06 到志木，轉 10:17 急行",
                    ]}
                    note="門到門至川越駅約 55–75 分（估算，含步行與候車）。也可坐到下一站川越市，喜多院官方徒歩約 18 分。"
                  />
                ),
                link: { href: refs.mapsOyamaKawagoe.href, label: "Google 地圖：大山駅至川越駅" },
              },
                {
                title: "喜多院（先去）",
                description: "上午",
                price: "大人 400 日圓",
                detail: (
                  <TimeList
                    times={[
                      "冬日日祝 9:00–16:20，受付至 15:50",
                      "看客殿（家光誕生の間）、書院與五百羅漢",
                      "川越駅徒歩約 20 分，或乘小江戸巡回バス（現行大人 220 日圓；3 次以上可考慮 1 日券 600 日圓，時刻為 2025-04-01 表，出發前再對）",
                    ]}
                  />
                ),
                link: { href: refs.mapsKawagoeKitain.href, label: "Google 地圖：川越駅步行至喜多院" },
              },
                ],
              },
              {
                label: "下午",
                items: [
                {
                title: "蔵造りの町並み、時の鐘、午餐",
                description: "正午前後至午後",
                detail: (
                  <>
                    <TimeList
                      times={[
                        "喜多院向北走到一番街",
                        "時の鐘免費，每日 6:00、12:00、15:00、18:00 鳴鐘",
                        "時の鐘旁菓匠右門 時の鐘店買いも恋，10:00–18:00，年末年始以外無休",
                        "一帶午餐，不必預先訂位",
                        "再走菓子屋横丁；各店定休不同",
                        "可選川越まつり会館（10–3 月 9:30–17:30，入館至 17:00，一般 300 日圓；1/17 不是休館日）",
                        "或本丸御殿（9:00–17:00，入館至 16:30，一般 100 日圓；週日開館）",
                      ]}
                    />
                    <ShareLinks links={[{ href: refs.imokoiReview.href, label: refs.imokoiReview.title }]} />
                  </>
                ),
                link: { href: refs.mapsKawagoeToki.href, label: "Google 地圖：川越駅步行至時の鐘" },
              },
                ],
              },
              {
                label: "晚上",
                items: [
                {
                title: "小江戸蔵里「KURA PLANET」",
                description: "日沒後至約 21:00",
                price: "免費",
                detail: (
                  <TimeList
                    times={[
                      "官方期間 2026-11-28 至 2027-02-28，日沒後至約 21:00，免費；荒天或中止",
                      "川越駅徒歩約 15 分，本川越駅徒歩約 3 分",
                      "可在附近吃晚飯後回大山",
                    ]}
                  />
                ),
                link: { href: refs.mapsKawagoeKurari.href, label: "Google 地圖：川越駅步行至小江戸蔵里" },
              },
                {
                title: "東武東上線回大山",
                description: "點燈結束後",
                price: "IC 429 日圓",
                detail: (
                  <TimeList
                    selectable
                    listId="tokyo17:main:tobu-return"
                    intro="普通可直達，或在成増／志木／朝霞台轉入停大山的普通。現行土休日一例："
                    times={[
                      { id: "20:39", label: "20:39 川越普通直達，21:23 到大山（44 分）" },
                      { id: "20:30", label: "20:30 急行轉成増，21:08 到（38 分）" },
                      { id: "23:44", label: "末班 23:44 普通直達，0:24 到大山" },
                    ]}
                    note="IC 429 日圓。出發前再對。"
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
      <SourceList
        links={[
          refs.tojoLine,
          refs.tojoStopsPdf,
          refs.tobuFare,
          refs.ekitanOyamaKawagoe,
          refs.kitainVisit,
          refs.kitainCity,
          refs.tokiNoKane,
          refs.kurazukuri,
          refs.honmaruHours,
          refs.matsuriKaikan,
          refs.kurariLightup,
          refs.eagleBusFare,
          refs.eagleBusTime,
          refs.sumoSchedule,
          refs.sumoTickets,
          refs.ghibliTicket,
          refs.ghibliCalendar,
          refs.studioTickets,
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
          refs.mapsOyamaKokugikan,
          refs.mapsOyamaGhibli,
          refs.mapsOyamaStudio,
          refs.mapsOyamaTeamlab,
          refs.mapsOyamaMarunouchi,
          refs.mapsOyamaSky,
          refs.mapsKawagoeTokyo,
          refs.mapsNakadori,
          refs.mapsKitteGarden,
          refs.umonCompany,
          refs.umonImokoi,
          refs.imokoiReview,
          refs.mapsUmonToki,
        ]}
      />
    </DayPanel>
  );
}

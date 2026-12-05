import { ConfirmableStatus, DayTopAlerts } from "../components/ConfirmableStatus";
import { AlternativeActivity, AlternativeSlots, DaySchedule } from "../components/Alternatives";
import { MustBuy } from "../components/MustBuy";
import { DayPanel } from "../components/DayPanel";
import { SourceList } from "../components/SourceList";
import { TextLink } from "../components/TextLink";
import { TimeList } from "../components/TimeList";
import { TimeNotice } from "../components/TimeNotice";
import { Timeline, TimelinePeriods } from "../components/Timeline";
import { mustPayItem } from "../data/dayMustPay";
import { days } from "../data/pages";
import { refs } from "../data/refs";
import { supportPhotos } from "../data/supportPhotos";
import { useSelectedOptions } from "../hooks/useSelectedOptions";

const day = days[8];

export function DepartDay() {
  const options = useSelectedOptions();
  const outletOn = options.isSelected("depart-morning-shisui-outlet", day.id, "早上");

  return (
    <DayPanel day={day}>
      <DayTopAlerts ids={["tokyo-airbnb"]} />
      <DaySchedule
        alternatives={
          <AlternativeSlots
            mainTabLabels={{ 早上: "浅草寺" }}
            mainTabDetails={{ 早上: "金龍山浅草寺" }}
            mainTabImages={{ 早上: supportPhotos.sensoji }}
            mainExtras={
              outletOn
                ? undefined
                : {
                    下午: <ConfirmableStatus id="return-skyliner" />,
                  }
            }
            supplements={[
              {
                label: "早上",
                children: (
                  <>
                    <AlternativeActivity
                      kind="trip"
                      id="depart-morning-shisui-outlet"
                      tabLabel="Outlet"
                      tabDetail="酒々井プレミアム・アウトレット"
                     tabImage={supportPhotos.shisuiOutlet}
                      title="酒々井プレミアム・アウトレット購物"
                      link={{ href: refs.mapsShisuiOutlet.href, label: "Google 地圖：酒々井プレミアム・アウトレット" }}
                    >
                      <Timeline
                        items={[
                          {
                            title: "帶行李先退房；不要把行李留在住宿",
                            description: "1/18 週一離開日的唯一活動備選；不要改去哈利波特",
                            detail: (
                              <>
                                <TimeNotice
                                  items={[
                                    { time: "10:00–20:00", role: "營業", note: "物販；季節或會改" },
                                    { time: "9:30–20:00", role: "營業", note: "カフェ；季節或會改" },
                                    { time: "11:00–21:00", role: "營業", note: "レストラン；季節或會改" },
                                  ]}
                                />
                                <TimeList
                                  times={[
                                    "定休日年 1 回（2 月）；1/18 月曜不是公式已刊的定休日",
                                  ]}
                                />
                              </>
                            ),
                            link: { href: refs.shisuiOutlet.href, label: "酒々井プレミアム・アウトレット 公式" },
                          },
                          {
                            kind: "transport",
                            title: "由大山住宿出發，前往バスターミナル東京八重洲",
                            description: "建議約 07:50–08:20 出發（估算）",
                            price: "至東京駅 IC 370 日圓",
                            detail: (
                              <TimeList
                                times={[
                                  "自助退房；頁面未顯示退房時刻，出發前再對 Airbnb",
                                  "南口步行約 3 分入大山駅；東武東上線至池袋，轉丸ノ內線至東京駅",
                                  "車上約 29–30 分，轉乘 1 次；門到門約 50–70 分（估算，帶行李，出發前再對）",
                                  "出八重洲口，至バスターミナル東京八重洲 地下A A02番のりば",
                                ]}
                              />
                            ),
                            link: { href: refs.mapsOyamaYaesu.href, label: "Google 地圖：大山駅至バスターミナル東京八重洲" },
                          },
                          {
                            kind: "transport",
                            title: "東京駅直行巴士往酒々井プレミアム・アウトレット",
                            description: "建議趕 9:20 或 9:40 開；約 50 分",
                            price: "大人片道 1,300 日圓",
                            detail: (
                              <TimeList
                                intro="毎日開。不可預約，先到先得。IC 或觸控可用（一部車輛不可）"
                                times={[
                                  "9:20 開、10:15 到",
                                  "9:40 開、10:35 到",
                                  "10:20 開、11:15 到",
                                ]}
                                note="更早 8:40 開、9:35 到；到站或早於 10:00 開館。"
                              />
                            ),
                            link: { href: refs.shisuiBus.href, label: "酒々井直行巴士時刻與運賃" },
                          },
                          {
                            title: "寄放行李後購物",
                            image: supportPhotos.shisuiOutlet,
                            description: "開館後至趕 17:40 巴士前",
                            price: "特大ロッカー 1,000 日圓",
                            detail: (
                              <TimeList
                                times={[
                                  "公式コインロッカー 3 處；施設概要寫スーツケース対応サイズあり",
                                  "450区／1500区特大 114×54×60 cm，1,000 日圓（現金）；ラウンジ特大 116×35×64 cm，寬 35 cm，大箱或較窄",
                                  "公式未列有人行李寄存。須在閉館前取回",
                                ]}
                              />
                            ),
                            link: { href: refs.shisuiService.href, label: "酒々井 サービス（コインロッカー）" },
                          },
                          {
                            kind: "transport",
                            title: "直行巴士往成田空港第2ターミナル",
                            description: "建議乘 17:40 開，約 17:58 到 T2",
                            price: "大人片道 500 日圓",
                            detail: (
                              <TimeList
                                intro="上車時付費。不可預約。約 15 分。T2 下車在 1F 3番のりば"
                                times={[
                                  "16:45 開、約 17:03 到 T2",
                                  "17:40 開、約 17:58 到 T2（建議；目標約 17:45–18:30 到 T2，趕 20:55 UO693）",
                                  "18:40 開、約 18:58 到 T2（已接近香港快運建議起飛前 2 小時，較緊，不建議當主選）",
                                ]}
                              />
                            ),
                            link: { href: refs.mapsShisuiNaritaT2.href, label: "Google 地圖：酒々井至成田第2航廈" },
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
                    title: "由大山住宿出發，往金龍山浅草寺",
                    description: "約 09:00–09:15（估算）",
                    mustPay: mustPayItem("depart", "main", "大山至浅草往返"),
                    detail: (
                      <TimeList
                        times={[
                          "行李留在住宿",
                          "南口步行約 3 分入大山駅",
                          "東武東上線至池袋，轉山手線至上野，再轉銀座線至浅草",
                          "較快一例車上約 42 分、轉乘 2 次，門到門約 55–70 分（估算）",
                          "不必預購票",
                        ]}
                      />
                    ),
                    link: { href: refs.mapsOyamaAsakusa.href, label: "Google 地圖：大山駅至浅草駅" },
                  },
                  {
                    title: "浅草駅步行至金龍山浅草寺",
                    description: "徒歩約 5 分",
                    detail: "由浅草駅步行至雷門、仲見世、本堂。",
                    link: { href: refs.mapsAsakusaSensojiWalk.href, label: "Google 地圖：浅草駅步行至金龍山浅草寺" },
                  },
                  {
                    title: "金龍山浅草寺（雷門、仲見世、本堂）",
                    image: supportPhotos.sensoji,
                    description: "約 10:00–12:30（估算）",
                    detail: (
                      <>
                        <TimeNotice
                          items={[
                            { time: "6:30–17:00", role: "開堂", note: "10–3 月本堂" },
                            { time: "10:00–19:00", role: "營業", note: "舟和 浅草 仲見世１號店；無休。約 10:00 後若走仲見世可買芋ようかん等" },
                            { time: "11:00–20:00", role: "營業", note: "大黒家天麩羅 本店現行此時段；可能須排隊" },
                            { time: "12:30", role: "建議離開", note: "最遲約此時離開浅草，趕回住宿取行李" },
                            { time: "13:30–14:00 前", role: "建議到達", note: "須回到大山" },
                          ]}
                        />
                        <TimeList
                          times={[
                            "不必預購",
                          ]}
                        />
                      </>
                    ),
                    link: { href: refs.mapsSensoji.href, label: "Google 地圖：金龍山浅草寺" },
                  },
                  {
                    kind: "transport",
                    title: "返回大山住宿",
                    description: "約 12:30 離開浅草；約 13:30–14:00 到（估算）",
                    detail: (
                      <TimeList
                        times={[
                          "浅草駅銀座線至上野駅，轉山手線至池袋，轉東武東上線普通至大山（急行、快速、川越特急、準急都不停大山）",
                          "與去程同一路線逆向；較快一例車上約 42 分、轉乘 2 次，門到門約 55–70 分（估算）",
                          "南口步行約 3 分",
                          "取行李後自助退房",
                        ]}
                      />
                    ),
                    link: { href: refs.mapsOyamaAsakusa.href, label: "Google 地圖：大山駅至浅草駅" },
                  },
                ],
              },
              {
                label: "下午",
                items: [
                ...(!outletOn ? [
                {
                title: "由大山住宿出發",
                description: "約 15:50–16:00",
                mustPay: mustPayItem("depart", "main", "大山至日暮里（IC）"),
                detail: (
                  <TimeList
                    times={[
                      "自助退房；頁面未顯示退房時刻，出發前再對 Airbnb",
                      "東武東上線至池袋，轉山手線外迴至日暮里",
                      "門到門至日暮里約 35–45 分（估算，出發前再對）",
                    ]}
                  />
                ),
                link: { href: refs.mapsOyamaNippori.href, label: "Google 地圖：大山駅至日暮里駅" },
              },
                {
                title: "Skyliner 至成田第2航廈",
                description: "平日 16:45 開，約 17:22 到 T2",
                mustPay: mustPayItem("depart", "main", "Skyliner 至成田第2航廈"),
                detail: (
                  <>
                    <TimeList
                      selectable
                      listId="depart:main:skyliner"
                      defaultSelectedId="16:45"
                      intro={
                        <>
                          全車指定席，要先取位。對
                          <TextLink href={refs.skylinerTimetable.href}>Skyliner 時刻表</TextLink>
                          與
                          <TextLink href={refs.skylinerFares.href}>運賃</TextLink>
                          。最快約 36 分
                        </>
                      }
                      times={[
                        { id: "16:45", label: "16:45 開，約 17:22 到 T2" },
                        { id: "17:05", label: "17:05 開，約 17:42 到 T2（約 16:10 前由住宿出發）" },
                      ]}
                      note="錯過 16:45 可接 17:05 Skyliner。仍要目標 17:55 前到 T2。"
                    />
                  </>
                ),
                link: { href: refs.mapsOyamaNarita.href, label: "Google 地圖：大山駅至成田第2航廈" },
              },
                ] : []),
                {
                title: "T2 保安檢查後補買伴手禮",
                description: "約 17:22 到站後",
                detail: (
                  <>
                    <TimeNotice
                      items={[
                        { time: "7:30–21:30", role: "營業", note: "Fa-So-La SOUVENIR 第2航廈サテライト店，保安檢查後（國際線）" },
                      ]}
                    />
                    <TimeList
                      times={[
                        "只補尚未買齊的物品，不要當主買點",
                      ]}
                    />
                  </>
                ),
                link: { href: refs.mapsNaritaT2Souvenir.href, label: "Google 地圖：Fa-So-La SOUVENIR T2" },
              },
                ],
              },
              {
                label: "晚上",
                items: [
                {
                title: "香港快運 UO693",
                description: "20:55 起飛",
                detail: "成田 T2 出發，1/19 01:20（香港時間）抵香港 T1。",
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
                id: "depart-funawa",
                kind: "goods",
                periods: ["早上"],
                item: "芋ようかん等仲見世點心",
                shop: { href: refs.mapsFunawaNakamise.href, label: "舟和 浅草 仲見世１號店" },
                walk: "在金龍山浅草寺表參道仲見世，不要另繞",
                hours: "10:00–19:00，無休；仲見世各店時間不同",
                price: "價格出發前再對",
                when: "早上若走淺草寺，約 10:00 後於參道順路買；須約 13:30–14:00 前回到大山。",
              },
              {
                id: "depart-daikokuya",
                kind: "restaurant",
                periods: ["早上"],
                item: "海老天丼",
                shop: { href: refs.mapsDaikokuya.href, label: "大黒家天麩羅 本店" },
                walk: "雷門附近，傳法院通；由仲見世左轉約 1–2 分",
                hours: "現行 11:00–20:00",
                price: "售價出發前再對",
                when: "11:00 後至約 12:30 離開浅草前。可能須排隊。",
                share: [
                  { href: refs.daikokuyaOfficial.href, label: refs.daikokuyaOfficial.title },
                  { href: refs.daikokuyaReview.href, label: refs.daikokuyaReview.title },
                ],
              },
              {
                id: "depart-narita-souvenir",
                kind: "goods",
                periods: ["下午"],
                item: "尚未買齊的伴手禮",
                shop: { href: refs.mapsNaritaT2Souvenir.href, label: "Fa-So-La SOUVENIR 成田空港第2航廈サテライト店" },
                walk: "T2 保安檢查後（國際線）",
                hours: "7:30–21:30",
                price: "售價出發前再對",
                when: "約 17:22 到 T2 後、20:55 起飛前補買。不要當仙台盒裝的主買點。",
              },
            ]}
          />
        }
      />
      <SourceList
        links={[
          refs.skylinerFares,
          refs.skylinerTimetable,
          refs.nexTickets,
          refs.accessExpressFare,
          refs.accessExpressTime,
          refs.limousineNaritaTokyo,
          refs.sensoji,
          refs.sensojiHondo,
          refs.taitoSensoji,
          refs.mapsSensoji,
          refs.mapsAsakusaSensojiWalk,
          refs.mapsOyamaAsakusa,
          refs.mapsOyamaNippori,
          refs.mapsOyamaNarita,
          refs.mapsOyamaSensoji,
          refs.mapsOyamaSouth,
          refs.mapsTokyoOyama,
          refs.mapsTokyoNarita,
          refs.mapsYaesuNorth,
          refs.funawaNakamise,
          refs.taitoNakamise,
          refs.mapsFunawaNakamise,
          refs.naritaT2Souvenir,
          refs.mapsNaritaT2Souvenir,
          refs.daikokuyaOfficial,
          refs.daikokuyaReview,
          refs.mapsDaikokuya,
          refs.shisuiOutlet,
          refs.shisuiBus,
          refs.shisuiService,
          refs.mapsShisuiOutlet,
          refs.mapsOyamaYaesu,
          refs.mapsShisuiNaritaT2,
        ]}
      />
    </DayPanel>
  );
}

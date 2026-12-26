import { AlternativeActivity, AlternativeSlots, DaySchedule } from "../components/Alternatives";
import { MustBuy } from "../components/MustBuy";
import { DayPanel } from "../components/DayPanel";
import { SourceList } from "../components/SourceList";
import { TextLink } from "../components/TextLink";
import { TimeList } from "../components/TimeList";
import { TaxRefundSteps } from "../components/TaxRefundSteps";
import { TimeNotice } from "../components/TimeNotice";
import { Timeline, TimelinePeriods } from "../components/Timeline";
import { mustPayItem } from "../data/dayMustPay";
import { days } from "../data/pages";
import { foodPlaces } from "../data/foodPlaces";
import { refs } from "../data/refs";
import { supportPhotos } from "../data/supportPhotos";
import { useSelectedOptions } from "../hooks/useSelectedOptions";
import { foodPhotos } from "../data/foodPhotos";

const day = days[8];

export function DepartDay() {
  const options = useSelectedOptions();
  const outletOn = options.isSelected("depart-morning-shisui-outlet", day.id, "早上");

  return (
    <DayPanel day={day}>
      <DaySchedule
        alternatives={
          <AlternativeSlots
            mainTabLabels={{ 早上: "浅草寺" }}
            mainTabDetails={{ 早上: "金龍山浅草寺" }}
            mainTabImages={{ 早上: supportPhotos.sensoji }}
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
                            description: "1/18 週一離開日活動備選",
                            detail: (
                              <>
                                <TimeNotice
                                  items={[
                                    { time: "16:45 前", role: "要離開", note: "免稅商品較多時優先趕往成田巴士；17:40 仍可用；18:40 太緊" },
                                  ]}
                                />
                                <TimeList
                                  times={[
                                    "定休日年 1 回（2 月）；1/18 月曜不是公式已刊的定休日",
                                    "露天冬風大；衣著按當日氣溫",
                                    "1 月營業與巴士末班以官網為準",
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
                                  "自助退房；頁面未顯示退房時刻，見 Airbnb",
                                  "南口步行約 3 分入大山駅；東武東上線至池袋，轉丸ノ內線至東京駅",
                                  "車上約 29–30 分，轉乘 1 次；門到門約 50–70 分（估算，帶行李）",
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
                            description: "開館後至趕往成田巴士前；免稅多優先 16:45",
                            price: "特大ロッカー 1,000 日圓",
                            detail: (
                              <TimeList
                                times={[
                                  "公式コインロッカー 3 處；施設概要寫スーツケース対応サイズあり",
                                  "450区／1500区特大 114×54×60 cm，1,000 日圓（現金）；ラウンジ特大 116×35×64 cm，寬 35 cm，大箱或較窄",
                                  "公式未列有人行李寄存。須在閉館前取回",
                                  "若買免稅：商品須本人隨身至 T2 稅關確認完成後才可託運；購物較多優先趕 16:45 巴士",
                                ]}
                              />
                            ),
                            link: { href: refs.shisuiService.href, label: "酒々井 サービス（コインロッカー）" },
                          },
                          {
                            kind: "transport",
                            title: "直行巴士往成田空港第2ターミナル",
                            description: "建議 16:45 或 17:40 開；約 17:03／17:58 到 T2",
                            price: "大人片道 500 日圓",
                            detail: (
                              <TimeList
                                intro="上車時付費。不可預約。約 15 分。T2 下車在 1F 3番のりば"
                                times={[
                                  "16:45 開、約 17:03 到 T2（免稅商品較多時優先；較易趕稅關確認）",
                                  "17:40 開、約 17:58 到 T2（仍可用；目標約 17:30–18:00 到 T2 辦退稅後再報到）",
                                  "18:40 開、約 18:58 到 T2（僅餘起飛前約 2 小時，含退稅太緊，不建議）",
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
                    title: "退房，帶行李由大山出發",
                    description: "約 09:00–09:15（估算）",
                    mustPay: mustPayItem("depart", "main", "大山至浅草（IC）"),
                    detail: (
                      <TimeList
                        times={[
                          "自助退房；頁面未顯示退房時刻，見 Airbnb",
                          "帶齊大型行李；不要把行李留在住宿",
                          "南口步行約 3 分入大山駅",
                          "東武東上線至池袋，轉山手線至上野，再轉銀座線至浅草",
                          "較快一例車上約 42 分、轉乘 2 次，門到門約 60–80 分（估算，帶行李）",
                        ]}
                      />
                    ),
                    link: { href: refs.mapsOyamaAsakusa.href, label: "Google 地圖：大山駅至浅草駅" },
                  },
                  {
                    title: "行李寄佐川 浅草雷門SC",
                    description: "約 10:00–10:30（估算）",
                    mustPay: mustPayItem("depart", "main", "佐川行李寄存"),
                    detail: (
                      <TimeList
                        times={[
                          <>
                            <TextLink href={refs.sagawaAsakusaKaminarimon.href}>佐川急便 浅草雷門サービスセンター</TextLink>
                            ：台東区花川戸1-7-4
                          </>,
                          "平日 9:00–19:00（1/18 月曜）；土日祝 9:00–18:00",
                          "手荷物預かり ¥800／個・日（税込）；可寄スーツケース等大型行李",
                          "浅草駅步行約 5–8 分（估算）；須於當日營業結束前取回",
                          <>
                            滿員或暫停時改寄{" "}
                            <TextLink href={refs.jrUenoBaggage.href}>上野駅 3 樓手荷物預かり所（公園改札内）</TextLink>
                            ：每日 10:00–20:00；M 三邊合計 ≤200cm ¥1,000／件・日
                          </>,
                        ]}
                      />
                    ),
                    link: { href: refs.mapsAsakusaSagawaWalk.href, label: "Google 地圖：浅草駅步行至佐川浅草雷門SC" },
                  },
                  {
                    title: "浅草駅／佐川步行至金龍山浅草寺",
                    description: "徒歩約 5–10 分",
                    detail: "寄完行李後步行至雷門、仲見世、本堂。",
                    link: { href: refs.mapsAsakusaSensojiWalk.href, label: "Google 地圖：浅草駅步行至金龍山浅草寺" },
                  },
                  {
                    title: "金龍山浅草寺（雷門、仲見世、本堂）",
                    image: supportPhotos.sensoji,
                    description: "約 10:30–15:00（估算）",
                    detail: (
                      <>
                        <TimeNotice
                          items={[
                            { time: "10:00 起", role: "舟和", note: "仲見世１號店；約 10:00 後可買芋ようかん等" },
                            { time: "11:00 起", role: "大黒家", note: "海老天丼；可能須排隊" },
                            { time: "15:00 前", role: "要回佐川取行李", note: "取完再往日暮里趕 16:45 Skyliner" },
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
                    title: "佐川取回行李",
                    description: "約 15:00–15:20（估算）",
                    detail: (
                      <TimeList
                        times={[
                          "步行回花川戸 佐川急便 浅草雷門SC 取行李",
                          "平日須 19:00 前取回；趕 Skyliner 則約 15:20 前取完",
                        ]}
                      />
                    ),
                    link: { href: refs.mapsSagawaAsakusa.href, label: "Google 地圖：佐川急便 浅草雷門サービスセンター" },
                  },
                ],
              },
              {
                label: "下午",
                items: [
                ...(!outletOn ? [
                {
                title: "由浅草帶行李往日暮里",
                description: "約 15:20–15:40 出發（趕 16:45 Skyliner）",
                mustPay: mustPayItem("depart", "main", "浅草至日暮里（IC）"),
                detail: (
                  <TimeList
                    times={[
                      "浅草駅銀座線至上野駅，轉山手線外迴至日暮里",
                      "門到門約 25–40 分（估算，帶行李）",
                      "目標約 16:15–16:30 前到日暮里（估算）",
                      "目標約 17:22–17:30 到成田 T2（退稅＋報到；估算）",
                    ]}
                  />
                ),
                link: { href: refs.mapsAsakusaNippori.href, label: "Google 地圖：浅草駅至日暮里駅" },
              },
                {
                title: "Skyliner 至成田第2航廈",
                description: "平日 16:45 開，約 17:22 到 T2",
                ticket: {
                  price: "約 ¥2,470",
                  location: "日暮里駅乘車，成田空港第2航廈下車",
                  link: { href: refs.skylinerTimetable.href, label: "Skyliner 時刻表" },
                },
                detail: (
                  <>
                    <TimeList
                      selectable
                      listId="depart:main:skyliner"
                      defaultSelectedId="16:45"
                      intro={
                        <>
                          全車指定席，要先取位；現行平日表。對
                          <TextLink href={refs.skylinerTimetable.href}>Skyliner 時刻表</TextLink>
                          與
                          <TextLink href={refs.skylinerFares.href}>運賃</TextLink>
                          。最快約 36 分
                        </>
                      }
                      times={[
                        { id: "16:45", label: "16:45 開，約 17:22 到 T2（主選；約起飛前 3.5 小時）" },
                        { id: "17:05", label: "17:05 開，約 17:42 到 T2（約 16:20 前由浅草出發）" },
                      ]}
                      note="錯過 16:45 可接 17:05。有退稅時目標約 17:30–17:45 前到 T2（估算）。"
                    />
                  </>
                ),
                link: { href: refs.mapsOyamaNarita.href, label: "Google 地圖：大山駅至成田第2航廈" },
              },
                ] : []),
                {
                title: "T2 稅關確認／退稅（託運前）",
                description: "約 17:22–17:30 到站後立刻辦；確認完才報到",
                detail: (
                  <>
                    <TimeNotice
                      items={[
                        { time: "約 17:30 前", role: "要到 T2", note: "含退稅排隊與冬季緩衝（估算）" },
                        { time: "18:55 前", role: "要到櫃位", note: "香港快運建議起飛前至少 2 小時；退稅須更早完成" },
                      ]}
                    />
                    <TaxRefundSteps
                      note="リファンド方式適用 2026-11-01 起購入分：店內先稅込，出國稅關確認後才退稅。"
                      steps={[
                        {
                          title: "到 T2 本館 3F（安檢前）",
                          action: "約 17:22–17:30 到站後先辦稅關確認，不要先報到／託運。",
                        },
                        {
                          title: "稅關確認",
                          action: (
                            <>
                              Visit Japan Web（Customs_WiFi_For_TaxRefund／密碼 jcustoms）或稅關キオスク。綠＝確認完；紅＝帶齊該收據全部商品去稅關檢查處。
                            </>
                          ),
                        },
                        {
                          title: "領取退稅",
                          action: "現金：安檢前 Self Tax Refund，或安檢後 Cash Japan。非現金跟購入時店家指示。",
                        },
                        {
                          title: "再報到／託運",
                          action: "確認與退稅完成後才香港快運報到。託運後不能再辦，亦不能為退稅抽回行李。",
                        },
                      ]}
                      bring={[
                        "護照",
                        "全部免稅商品本人隨身（不可先放託運）",
                        "購入時登記的退款方式",
                        "同一收據商品不可缺件",
                        "消耗品若已在日本食用／使用：不要用自助機，向稅關職員申報（該項不可退）",
                      ]}
                      links={[
                        { href: refs.naritaTaxRefund.href, label: "成田：消費税返金手続き" },
                        { href: refs.jtaTaxFreeRefund.href, label: "觀光廳：リファンド方式" },
                      ]}
                    />
                    <TimeList
                      times={[
                        "四人同行；紅判定或排隊可再耗時，勿壓到起飛前 2 小時才到",
                      ]}
                    />
                  </>
                ),
                link: { href: refs.naritaTaxRefund.href, label: "成田空港：消費税返金手続き" },
              },
                {
                title: "香港快運報到／託運",
                description: "稅關確認後；起飛前至少 2 小時到櫃位",
                detail: (
                  <TimeList
                    times={[
                      "護照與機票；退稅確認完成後才託運",
                      "成田公式：出發 2 小時以上前到空港",
                      "報到後再入保安檢查",
                    ]}
                  />
                ),
                link: { href: refs.hkexpressCheckin.href, label: "香港快運 登機手續指南" },
              },
                {
                title: "T2 保安檢查後補買伴手禮",
                description: "報到入閘後；趕 20:55 前",
                detail: (
                  <>
                    <TimeNotice
                      items={[
                        { time: "起飛登機前", role: "要補完", note: "Fa-So-La SOUVENIR T2 サテライト；安檢後、20:55 起飛前" },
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
                image: foodPhotos.funawaImoYokan,
                order: "要買",
                shop: { href: foodPlaces.funawaNakamise.mapsHref, label: "舟和 浅草 仲見世１號店" },
                address: foodPlaces.funawaNakamise.address,
                walk: "在金龍山浅草寺表參道仲見世，不要另繞",
                hours: "10:00 起；約 15:00 前回到佐川取行李",
                when: "早上若走淺草寺，約 10:00 後於參道順路買；約 15:00 前回到佐川取行李。",
              },
              {
                id: "depart-daikokuya",
                kind: "restaurant",
                periods: ["早上"],
                item: "海老天丼",
                image: foodPhotos.daikokuyaTendon,
                shop: { href: foodPlaces.daikokuya.mapsHref, label: "大黒家天麩羅 本店" },
                address: foodPlaces.daikokuya.address,
                walk: "雷門附近，步行約 1–2 分",
                hours: "11:00 起；約 15:00 前離開浅草寺往佐川",
                when: "11:00 後至約 15:00 回佐川取行李前。可能須排隊。",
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
                image: foodPhotos.fasolaSouvenir,
                shop: { href: refs.mapsNaritaT2Souvenir.href, label: "Fa-So-La SOUVENIR 成田空港第2航廈サテライト店" },
                walk: "T2 保安檢查後（國際線）",
                hours: "起飛登機前補完",
                when: "報到入閘後、20:55 起飛前補買。不要當主買點。",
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
          refs.jtaTaxFreeRefund,
          refs.naritaTaxRefund,
          refs.naritaInterDep,
          refs.hkexpressCheckin,
        ]}
      />
    </DayPanel>
  );
}

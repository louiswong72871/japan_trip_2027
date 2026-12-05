import { ConfirmableStatus } from "../components/ConfirmableStatus";
import { AlternativeSlots, DaySchedule } from "../components/Alternatives";
import { MustBuy } from "../components/MustBuy";
import { DayPanel } from "../components/DayPanel";
import { SourceList } from "../components/SourceList";
import { TextLink } from "../components/TextLink";
import { TimeList } from "../components/TimeList";
import { TimeNotice } from "../components/TimeNotice";
import { StopSequence } from "../components/StopSequence";
import { Timeline, TimelinePeriods } from "../components/Timeline";
import { mustPayItem } from "../data/dayMustPay";
import { days } from "../data/pages";
import { foodPhotos } from "../data/foodPhotos";
import { refs } from "../data/refs";
import { useSelectedTimes } from "../hooks/useSelectedTimes";


const TOUR_MEETING_LIST_ID = "ginzan:tour:meeting-point";
const TOUR_MEETING_DEFAULT = "spal";

const SANKO_STOPS_OUT = [
  { role: "上車", name: "山形駅前" },
  { role: "途經", name: "山形駅西口" },
  { role: "落車", name: "大正ろまん館" },
] as const;

const SANKO_STOPS_BACK = [
  { role: "上車", name: "大正ろまん館" },
  { role: "途經", name: "山形駅西口" },
  { role: "落車", name: "山形駅前" },
] as const;


function TourMeetingDetail() {
  const selectedTimes = useSelectedTimes();
  const selectedId =
    selectedTimes.selectedId(TOUR_MEETING_LIST_ID, TOUR_MEETING_DEFAULT) ??
    TOUR_MEETING_DEFAULT;
  const useTaxi = selectedId === "taxi";

  const walk = useTaxi ? (
    <>
      出站後往東口，約 1–2 分到{" "}
      <TextLink href={refs.mapsYamagataTaxi.href}>予約計程車乘車處</TextLink>
      {" "}集合。
    </>
  ) : (
    <>
      出站後往東口，走落 1 樓迴轉處南邊，約 1–2 分到{" "}
      <TextLink href={refs.mapsSpalYamagata.href}>S-PAL</TextLink>
      {" "}前面集合。
    </>
  );

  return (
    <div className="text-base">
      <ul className="time-list m-0 list-none p-0">
        <li className="time-list-item relative ps-4 text-pretty text-fg">
          <span className="font-medium tabular-nums tracking-tight">
            <TextLink href={refs.kkday.href}>KKday 183402 銀山溫泉夜景半日遊</TextLink>
            ，由山形站東口出發，不是仙台出發的藏王樹冰團
          </span>
        </li>
        <li className="time-list-item relative ps-4 text-pretty text-fg">
          <span className="font-medium tabular-nums tracking-tight">
            15:00 前到集合點；行程表另列 15:10，以憑證為準
          </span>
        </li>
        <li className="time-list-item relative ps-4 text-pretty text-fg">
          <span className="font-medium tabular-nums tracking-tight">{walk}</span>
        </li>
        {[
          { id: "spal", label: "旅遊巴：S-PAL（エスパル）前" },
          { id: "taxi", label: "海獅車：予約計程車乘車處（予約タクシーのりば）" },
        ].map((option) => {
          const checked = selectedId === option.id;
          return (
            <li key={option.id} className="text-pretty text-fg">
              <label className="flex min-w-0 cursor-pointer items-start">
                <span className="time-list-check-hit flex shrink-0 items-center justify-center">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => {
                      if (!checked) {
                        selectedTimes.toggle(
                          TOUR_MEETING_LIST_ID,
                          option.id,
                          TOUR_MEETING_DEFAULT,
                        );
                      }
                    }}
                  />
                </span>
                <span className="min-w-0 pt-1.5 font-medium tabular-nums tracking-tight">
                  {option.label}
                </span>
              </label>
            </li>
          );
        })}
        {[
          "包含：車資、導遊、停車、過路、保險",
          "不包：餐食、小費、個人消費、銀山接駁巴士",
          "未達人數出發前 4 天可能取消",
          "出發前 1 天當地 17:00 決定是否因天候取消",
          "提前 10 分到，逾時不候",
        ].map((line) => (
          <li key={line} className="time-list-item relative ps-4 text-pretty text-fg">
            <span className="font-medium tabular-nums tracking-tight">{line}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

const day = days[1];

export function GinzanDay() {
  return (
    <DayPanel day={day}>
      <DaySchedule
        alternatives={
          <AlternativeSlots
            visitModes={[
              {
                attractionId: "ginzan",
                defaultMode: "tour",
                periods: [
                  {
                    label: "下午",
                    self: {
                      id: "ginzan-afternoon-highway-bus",
                      children: (
                        <>
                          <ConfirmableStatus id="bus-1-11" />
                          <Timeline
                        items={[
                          {
                            kind: "transport",
                            title: "酒店出發，步行至 22番",
                            description: "視班次；13:10 約 12:45 出發（估算）",
                            detail: (
                              <TimeList
                                times={[
                                  "由酒店行西口，約 4–5 分（估算；約 150 公尺，酒店在 5F）到青葉通り旧エデン 22番",
                                  "不是東口 76 番",
                                  "另留買票排隊時間",
                                  "趕 13:25 約 13:00 前到站；趕 13:40 約 13:15 前到站（估算）",
                                ]}
                              />
                            ),
                            link: { href: refs.mapsHotelBus22.href, label: "Google 地圖：酒店步行至 22番" },
                          },
                          {
                            kind: "transport",
                            title: "高速巴士往山形駅前",
                            description: "土日祝表",
                            mustPay: mustPayItem("ginzan", "self", "高速巴士來回（仙台↔山形）"),
                            detail: (
                              <TimeList
                                selectable
                                listId="ginzan:alt-self:highway-to-yamagata"
                                intro={
                                  <>
                                    1/11 是成人の日，用
                                    <TextLink href={refs.busSy.href}>土日祝高速巴士時刻</TextLink>
                                  </>
                                }
                                times={[
                                  { id: "13:10", label: "13:10 開、14:17 到山形駅前" },
                                  { id: "13:25", label: "錯過則 13:25 開、14:32 到" },
                                  { id: "13:40", label: "再遲 13:40 開、14:47 到；自行前往仍可用" },
                                ]}
                                note="若高速巴士停駛可改乘 JR 仙山線至山形"
                              />
                            ),
                          },
                          {
                            kind: "transport",
                            title: "山形駅前轉山交巴士往大正ろまん館",
                            description: "班次出發前再對",
                            mustPay: mustPayItem("ginzan", "self", "山交巴士來回（山形駅前↔大正ろまん館）"),
                            detail: (
                              <>
                                <StopSequence stops={SANKO_STOPS_OUT} />
                                <TimeList
                                  times={[
                                    "發車分鐘出發前再對山交時刻表",
                                  ]}
                                />
                              </>
                            ),
                            link: { href: refs.mapsTaishoRoman.href, label: "Google 地圖：大正ろまん館" },
                          },
                          {
                            kind: "transport",
                            title: "大正ろまん館轉官方接駁入村",
                            description: "每 20 分一班",
                            mustPay: mustPayItem("ginzan", "self", "官方接駁入村（往返）"),
                            detail: (
                              <>
                                <TimeNotice
                                  items={[
                                    { time: "18:00", role: "末班", note: "往路末班；車程約 10 分" },
                                    { time: "19:30", role: "末班", note: "復路末班；車程約 10 分" },
                                    { time: "前一日 17:00 前", role: "預約", note: "2026-12-19 起實施時間帶票價" },
                                  ]}
                                />
                                <TimeList
                                  times={[
                                    "館發：每時 00、20、40",
                                    "村發：每時 10、30、50",
                                    "無預約也可乘，但可能久候",
                                    "積雪時或只到銀山莊前，再步行約 10 分",
                                    "優先乘「往路開出 90 分後」的復路班",
                                  ]}
                                />
                              </>
                            ),
                          },
                        ]}
                      />
                        </>
                      ),
                    },
                    tour: {
                      id: "ginzan-tour-kkday-183402",
                      children: (
                        <>
                          <ConfirmableStatus id="kkday-183402" />
                          <ConfirmableStatus id="bus-1-11" />
                          <Timeline
                      items={[
                      {
                title: "酒店出發",
                description: "12:45（估算）",
                detail: (
                  <TimeList
                    times={[
                      "由酒店行西口，約 4–5 分（估算；約 150 公尺，酒店在 5F）到青葉通り旧エデン 22番",
                      "不是東口 76 番",
                      "另留買票排隊時間",
                    ]}
                  />
                ),
                link: { href: refs.mapsHotelBus22.href, label: "Google 地圖：酒店步行至 22番" },
              },
                {
                title: "高速巴士往山形",
                description: "13:10–14:17",
                mustPay: mustPayItem("ginzan", "tour", "高速巴士來回（仙台↔山形）"),
                detail: (
                  <TimeList
                    times={[
                      "22番上車",
                      <>
                        1/11 是成人の日，用
                        <TextLink href={refs.busSy.href}>土日祝高速巴士時刻</TextLink>
                      </>,
                    ]}
                    note="若高速巴士停駛可改乘 JR 仙山線至山形，出發前對 JR 時刻表。"
                  />
                ),
              },
                {
                title: "東口集合，開出跟團",
                description: "15:20 集合，15:30 開出",
                detail: <TourMeetingDetail />,
              },
                {
                title: "大正浪漫館轉接駁",
                description: "16:50",
                mustPay: mustPayItem("ginzan", "tour", "銀山接駁巴士（團不含）"),
                detail: "若當日須轉乘。接駁費團不含。",
                link: { href: refs.mapsTaishoRoman.href, label: "Google 地圖：大正ろまん館" },
              },
                {
                title: "銀山溫泉街",
                description: "約 16:50–18:20",
                detail: (
                  <>
                    <TimeNotice
                      items={[
                        { time: "11:00–18:00", role: "營業", note: "伊豆の華；LO 17:30。水曜定休，1/11 月曜現行有開，不定期休。團約 16:50 到，趕 LO 偏緊" },
                        { time: "14:30–18:00", role: "營業", note: "伊豆の華茶刻甘味。酒刻要預約，本行程不另訂" },
                        { time: "至 18:30", role: "營業", note: "江戸屋冬期；年中無休。入口附近可買胡桃餅菓子或山形漬物" },
                      ]}
                    />
                    <TimeList
                      times={[
                        "停留約 90 分，不適合作正餐",
                      ]}
                    />
                  </>
                ),
                link: { href: refs.mapsGinzanOnsen.href, label: "Google 地圖：銀山温泉" },
              },
                    ]}
                      idScope="ginzan:下午"
                    />
                        </>
                      ),
                    },
                  },
                  {
                    label: "晚上",
                    self: {
                      id: "ginzan-afternoon-highway-bus",
                      children: (
                        <>
                          <Timeline
                      items={[
                        {
                          title: "在銀山温泉街",
                          description: "最遲 19:30 離村",
                          detail: (
                            <TimeList
                              times={[
                                "優先乘「往路開出 90 分後」的復路班",
                                "復路末班 19:30，車程約 10 分回大正ろまん館",
                                "積雪時或從銀山莊前再步行約 10 分",
                                "街上可到伊豆の華或江戸屋；正餐回仙台後再吃利久",
                              ]}
                            />
                          ),
                          link: { href: refs.mapsGinzanOnsen.href, label: "Google 地圖：銀山温泉" },
                        },
                        {
                          kind: "transport",
                          title: "大正ろまん館轉山交巴士回山形駅前",
                          description: "班次出發前再對",
                          detail: (
                            <>
                              <StopSequence stops={SANKO_STOPS_BACK} />
                              <p className="m-0">不虛構發車分鐘。到站後轉 1 番乘高速巴士。</p>
                            </>
                          ),
                          link: { href: refs.mapsYamagataBus1.href, label: "Google 地圖：山形駅前 1番" },
                        },
                        {
                          kind: "transport",
                          title: "高速巴士回仙台，走西口回酒店",
                          description: "土日祝表",
                          detail: (
                            <>
                              <TimeNotice
                                items={[
                                  { time: "22:00", role: "LO", note: "利久 西口本店料理 LO。20:33 到 21:41 較寬裕；21:33 末班約 22:41 到則已過 LO" },
                                ]}
                              />
                              <TimeList
                                selectable
                                listId="ginzan:alt-night:highway-to-sendai"
                                intro={
                                  <>
                                    山形駅前 1 番開，到仙台駅前；對
                                    <TextLink href={refs.busSy.href}>高速巴士時刻</TextLink>
                                  </>
                                }
                                times={[
                                  { id: "20:33", label: "20:33 開、21:41 到仙台駅前" },
                                  { id: "21:03", label: "21:03 開、22:11 到" },
                                  { id: "21:33", label: "21:33 開、22:41 到（末班）" },
                                  "走西口回酒店，徒歩約 3 分，另加 5F",
                                  "若要在仙台吃晚餐，到站後可先走西口至利久 西口本店",
                                ]}
                              />
                            </>
                          ),
                          link: { href: refs.mapsWalk.href, label: "Google 地圖：西口步行至酒店" },
                        },
                      ]}
                    />
                        </>
                      ),
                    },
                    tour: {
                      id: "ginzan-tour-kkday-183402",
                      children: (
                        <Timeline
                      items={[
                      {
                title: "返回接駁，山形站解散",
                description: "18:20 回程，20:00 解散",
                detail: "解散後轉站前 1 番。",
              },
                {
                title: "高速巴士回仙台（較穩）",
                description: "20:33–21:41",
                detail: (
                  <>
                    <TimeNotice
                      items={[
                        { time: "17:00–22:30", role: "營業", note: "牛たん炭焼 利久 西口本店晚餐；無休。1/11 是祝日，晚餐時段與平日相同" },
                        { time: "22:00", role: "LO", note: "料理 LO。時間偏緊，不保證入座。喜助 LO 21:30，此班回程已來不及" },
                      ]}
                    />
                    <TimeList
                      times={[
                        "山形站前 1 番上車",
                        "不要趕 20:13",
                        "走西口回酒店，徒歩約 3 分，另加 5F，約 21:55 到",
                        "若要在仙台吃晚餐，到站後先走西口至牛たん炭焼 利久 西口本店（西口徒歩約 4 分）",
                      ]}
                    />
                  </>
                ),
                link: { href: refs.mapsYamagataBus1.href, label: "Google 地圖：山形駅前 1番" },
              },
                    ]}
                      idScope="ginzan:晚上"
                    />
                      ),
                    },
                  },
                ],
              },
            ]}
          />
        }
        timeline={
          <TimelinePeriods
            periods={[
              {
                label: "下午",
                items: [],
              },
              {
                label: "晚上",
                items: [],
              },
            ]}
          />
        }
        mustBuy={
          <MustBuy
            items={[
              {
                id: "ginzan-tanno-konnyaku",
                kind: "goods",
                image: foodPhotos.tamaKonnyaku,
                periods: ["下午"],
                item: "玉こんにゃく",
                shop: { href: refs.mapsSpalTanno.href, label: "丹野こんにゃく エスパル山形店" },
                walk: "山形駅東口 S-PAL 2F；集合點在 S-PAL 前",
                hours: "月曜 9:30–19:30（準 S-PAL）",
                price: "售價出發前再對",
                when: "約 14:17 到山形駅後、15:00 前到集合點前買。不要坐下來吃正餐，以免錯過 15:20 集合。",
                share: [
                  { href: refs.tannoShop.href, label: refs.tannoShop.title },
                  { href: refs.spalYamagataOfficial.href, label: refs.spalYamagataOfficial.title },
                ],
              },
              {
                id: "ginzan-izunohana",
                kind: "restaurant",
                image: foodPhotos.oroshiSoba,
                periods: ["下午"],
                item: "揚げ茄子おろしそば／蕎麦ソフト",
                shop: { href: refs.mapsIzunohana.href, label: "伊豆の華" },
                walk: "銀山温泉街",
                hours: "11:00–18:00，LO 17:30；茶刻甘味 14:30–18:00。水曜定休，1/11 月曜現行有開，不定期休。酒刻要預約，本行程不另訂",
                price: "售價出發前再對",
                when: "團約 16:50–18:20 在街；若要坐下來吃，須趕 LO 17:30，偏緊。",
                share: [
                  { href: refs.izunohanaOfficial.href, label: refs.izunohanaOfficial.title },
                  { href: refs.izunohanaReview.href, label: refs.izunohanaReview.title },
                ],
              },
              {
                id: "ginzan-edoya",
                kind: "goods",
                image: foodPhotos.kurumiMochi,
                periods: ["下午"],
                item: "胡桃餅菓子／山形漬物",
                shop: { href: refs.mapsEdoya.href, label: "おみやげの店 江戸屋" },
                walk: "銀山温泉入口附近，徒步約 2 分",
                hours: "8:00–21:00，冬期至 18:30，年中無休",
                price: "售價出發前再對",
                when: "約 16:50–18:20 停留內可買。",
                share: [{ href: refs.edoyaOfficial.href, label: refs.edoyaOfficial.title }],
              },
              {
                id: "ginzan-rikyu-dinner",
                kind: "restaurant",
                image: foodPhotos.rikyuGyutan,
                periods: ["晚上"],
                item: "炭焼牛たん／極定食",
                shop: { href: refs.mapsHotelRikyu.href, label: "牛たん炭焼 利久 西口本店" },
                walk: "仙台駅西口徒歩約 4 分；到站後先去用餐再回酒店較穩",
                hours: "晚餐 17:00–22:30，料理 LO 22:00；無休。1/11 是祝日，現行月～金與土日晚餐時段相同，祝日分段出發前再對",
                price: "售價出發前再對",
                when: "團約 21:41 到仙台駅前，時間偏緊，不保證入座。喜助 LO 21:30，此班回程已來不及。",
                share: [
                  { href: refs.rikyuNishiguchi.href, label: refs.rikyuNishiguchi.title },
                  { href: refs.rikyuReview.href, label: refs.rikyuReview.title },
                ],
              },
            ]}
          />
        }
      />
      <SourceList
        links={[
          refs.kkday,
          refs.shuttle,
          refs.busSy,
          refs.busYs,
          refs.senzan,
          refs.mapsHotelBus22,
          refs.mapsSpalYamagata,
          refs.mapsYamagataTaxi,
          refs.mapsYamagataBus1,
          refs.mapsTaishoRoman,
          refs.mapsGinzanOnsen,
          refs.mapsHotelSendaiWalk,
          refs.mapsWalk,
          refs.tannoShop,
          refs.spalYamagataOfficial,
          refs.mapsSpalTanno,
          refs.izunohanaOfficial,
          refs.izunohanaReview,
          refs.mapsIzunohana,
          refs.edoyaOfficial,
          refs.mapsEdoya,
          refs.rikyuNishiguchi,
          refs.rikyuReview,
          refs.mapsHotelRikyu,
        ]}
      />
    </DayPanel>
  );
}

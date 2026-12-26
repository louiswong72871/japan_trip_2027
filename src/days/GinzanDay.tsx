import { AlternativeActivity, AlternativeSlots, DaySchedule } from "../components/Alternatives";
import { MustBuy } from "../components/MustBuy";
import { DayPanel } from "../components/DayPanel";
import { SourceList } from "../components/SourceList";
import { TextLink } from "../components/TextLink";
import { TimeList } from "../components/TimeList";
import { TimeNotice } from "../components/TimeNotice";
import { StopSequence } from "../components/StopSequence";
import { TrainOptions } from "../components/TrainOptions";
import { Station } from "../components/Station";
import { Timeline, TimelinePeriods } from "../components/Timeline";
import { mustPayItem } from "../data/dayMustPay";
import { days } from "../data/pages";
import { foodPhotos } from "../data/foodPhotos";
import { foodPlaces } from "../data/foodPlaces";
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
            mainTabLabels={{ 早上: "山寺・立石寺" }}
            mainTabDetails={{ 早上: "宝珠山立石寺、仙山線" }}
            supplements={[
              {
                label: "早上",
                children: (
                  <>
                  <AlternativeActivity
                    kind="trip"
                    id="ginzan-morning-sendai-rinnoji"
                    tabLabel="仙台輪王寺"
                    tabDetail="北山・庭園"
                    title="早上改走仙台輪王寺，再趕銀山集合"
                  >
                    <Timeline
                      items={[
                        {
                          kind: "transport",
                          title: "酒店出發",
                          description: "約 08:30（估算）",
                          detail: (
                            <TimeList
                              times={[
                                "西口步行至仙台駅西口巴士池，或地鐵南北線往北仙台（過 4 個站）",
                                "市營巴士：西口 9 番 999／S899，或 14 番西中山行，「輪王寺前」下車",
                                "北仙台駅徒歩約 15 分亦可",
                              ]}
                            />
                          ),
                          link: { href: refs.mapsHotelSendaiRinnoji.href, label: "Google 地圖：酒店至仙台輪王寺" },
                        },
                        {
                          title: "金剛宝山 輪王寺（仙台北山）",
                          description: "午前",
                          mustPay: mustPayItem("ginzan", "tour-rinno", "仙台輪王寺庭園（大人）"),
                          price: "庭園 300 日圓",
                          detail: (
                            <TimeList
                              times={[
                                "庭園約 30–60 分；不要拖到中午後",
                                "是仙台北山的寺，不是日光山輪王寺",
                              ]}
                            />
                          ),
                          link: { href: refs.sendaiRinnoji.href, label: refs.sendaiRinnoji.title },
                        },
                        {
                          kind: "transport",
                          title: "回仙台駅，高速巴士往山形",
                          description: "趕 13:10 則約 12:45 前到 22番",
                          mustPay: mustPayItem("ginzan", "tour-rinno", "高速巴士來回（仙台↔山形）"),
                          detail: (
                            <TimeList
                              times={[
                                "由輪王寺前巴士或北仙台回仙台駅西口",
                                "22番上車（不是東口 76 番）",
                                "1/11 成人の日：用土日祝高速巴士時刻",
                                "13:10 開、14:17 到山形駅前；錯過 13:25／13:40",
                                "15:00 前須到東口 S-PAL 集合（貼緊截止）",
                              ]}
                            />
                          ),
                          link: { href: refs.mapsHotelBus22.href, label: "Google 地圖：酒店步行至 22番" },
                        },
                        {
                          title: "山形駅東口，15:00 前到集合點",
                          description: "15:00 前（貼緊）",
                          detail: (
                            <TimeList
                              times={[
                                "出站往東口 S-PAL 前；團 15:20 集合、15:30 開",
                                "可在 S-PAL 2F 丹野買玉こんにゃく，不要坐下吃正餐",
                              ]}
                            />
                          ),
                          link: { href: refs.mapsSpalYamagata.href, label: "Google 地圖：S-PAL 山形" },
                        },
                      ]}
                      idScope="ginzan:早上:輪王寺"
                    />
                  </AlternativeActivity>
                  <AlternativeActivity
                    kind="trip"
                    id="ginzan-morning-kajo-short"
                    tabLabel="霞城短停"
                    tabDetail="24F・城跡公園"
                    title="山寺後短停霞城，再趕東口集合"
                    hideWhenSelected={["ginzan-morning-sendai-rinnoji"]}
                  >
                    <Timeline
                      items={[
                        {
                          kind: "transport",
                          title: "酒店出發",
                          description: "約 07:45–08:00（估算）",
                          detail: (
                            <TimeList
                              times={[
                                "西口步行至仙台駅（約 3 分，含 5F）",
                                <TrainOptions
                                  listId="ginzan:tour:senzan-to-yamadera"
                                  intro="乘 JR 仙山線往山寺"
                                  options={[
                                    { id: "local", train: "普通", passing: "過 14 個站" },
                                    { id: "rapid", train: "快速", passing: "過 10 個站" },
                                    {
                                      id: "local-skip",
                                      train: "普通（通過部分站）",
                                      passing: (
                                        <>
                                          通過<Station>奥新川</Station>・<Station>面白山高原</Station>，過 12 個站
                                        </>
                                      ),
                                    },
                                  ]}
                                />,
                                "門到門約 60–75 分（估算，含步行與候車）",
                                "車資與時刻（第三方參考 ~910 日圓）",
                              ]}
                            />
                          ),
                          link: { href: refs.mapsHotelYamadera.href, label: "Google 地圖：酒店至山寺駅" },
                          mustPay: mustPayItem("ginzan", "tour", "JR 仙山線（仙台→山寺→山形）"),
                        },
                        {
                          title: "宝珠山 立石寺（山寺）",
                          description: "8:30 後入山",
                          mustPay: mustPayItem("ginzan", "tour", "立石寺入山（大人）"),
                          price: "大人 500 日圓",
                          detail: (
                            <TimeList
                              times={[
                                "山寺駅徒歩約 5–10 分至登山口",
                                "惡天或提早關門",
                                "石階往返官目安約 1.5 小時；雪／冰多留時間",
                                "約中午前下山；不要拖到下午才上五大堂",
                                "現金",
                              ]}
                            />
                          ),
                          link: { href: refs.mapsYamaderaTrail.href, label: "Google 地圖：山寺駅至立石寺登山口" },
                        },
                        {
                          kind: "transport",
                          title: "下山後仙山線往山形",
                          description: "中午前下山後",
                          detail: (
                            <TimeList
                              times={[
                                <TrainOptions
                                  listId="ginzan:tour:senzan-to-yamagata"
                                  intro="山寺→山形為仙山線短程"
                                  options={[
                                    { id: "local", train: "普通", passing: "過 5 個站" },
                                    { id: "rapid", train: "快速", passing: "過 3 個站" },
                                  ]}
                                />,
                                "到山形後走西口接霞城短停，不要直接先到東口集合",
                              ]}
                            />
                          ),
                          link: { href: refs.mapsYamaderaYamagata.href, label: "Google 地圖：山寺駅至山形駅" },
                        },
                        {
                          title: "霞城セントラル 24F 展望",
                          description: "到山形後；免費",
                          detail: (
                            <TimeList
                              times={[
                                "西口直結／連絡通路，徒歩約 3 分（監修資料）",
                                "日間街景，不是燈飾",
                              ]}
                            />
                          ),
                          link: { href: refs.mapsYamagataWestKajosen.href, label: "Google 地圖：西口至霞城セントラル" },
                        },
                        {
                          title: "霞城公園／山形城跡短走",
                          description: "24F 後；免費",
                          detail: (
                            <TimeList
                              times={[
                                "西口→南門公式徒歩約 10 分",
                                "無復原天守，不要當登城",
                                "東大手門櫓 1 月不宜預期可入",
                                "有餘裕才只加公園內一館",
                              ]}
                            />
                          ),
                          link: { href: refs.mapsYamagataWestKajoParkSouth.href, label: "Google 地圖：西口至霞城公園南門" },
                        },
                        {
                          kind: "transport",
                          title: "返東口集合點",
                          description: "14:20–14:30 前開始返",
                          detail: (
                            <TimeList
                              times={[
                                "由南門或西口轉東口；15:00 前到東口（貼緊截止）",
                                "團 15:20 集合、15:30 開",
                                "可在 S-PAL 2F 丹野買玉こんにゃく，不要坐下吃正餐",
                              ]}
                            />
                          ),
                          link: { href: refs.mapsKajoParkSouthEast.href, label: "Google 地圖：南門至東口" },
                        },
                      ]}
                      idScope="ginzan:早上:霞城短停"
                    />
                  </AlternativeActivity>
                  </>
                ),
              },
            ]}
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
                          <Timeline
                        items={[
                          {
                            kind: "transport",
                            title: "山形駅前（早上已到）",
                            description: "接早上山寺／輪王寺",
                            detail: (
                              <TimeList
                                times={[
                                  "早上主線山寺或備選輪王寺已到山形",
                                  "若早上未到山形：西口 22番高速或 JR 仙山線，仍須趕自行入村時刻",
                                ]}
                              />
                            ),
                            link: { href: refs.mapsYamagataBus1.href, label: "Google 地圖：山形駅前 1番" },
                          },
                          {
                            kind: "transport",
                            title: "山形駅前轉山交巴士往大正ろまん館",
                            description: "",
                            mustPay: mustPayItem("ginzan", "self", "山交巴士來回（山形駅前↔大正ろまん館）"),
                            detail: (
                              <>
                                <StopSequence stops={SANKO_STOPS_OUT} />
                                <TimeList
                                  times={[
                                    "發車分鐘見山交時刻表",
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
                                    "管制期不要由大正ろまん館步行入村（約 2 km 雪路）",
                                    "積雪時或只到銀山莊前，再步行約 10 分",
                                    "優先乘「往路開出 90 分後」的復路班",
                                  ]}
                                />
                              </>
                            ),
                          },
                        ]}
                      />
                      ),
                    },
                    tour: {
                      id: "ginzan-tour-kkday-183402",
                      children: (
                          <Timeline
                      items={[
                      {
                title: "山形駅東口（早上已到）",
                description: "接早上山寺／輪王寺",
                detail: (
                  <TimeList
                    times={[
                      "早上主線山寺或備選輪王寺已到山形",
                      "15:00 前到東口集合點（貼緊截止）",
                      <>
                        1/11 成人の日；回程高速用
                        <TextLink href={refs.busSy.href}>土日祝高速巴士時刻</TextLink>
                      </>,
                    ]}
                  />
                ),
                link: { href: refs.mapsSpalYamagata.href, label: "Google 地圖：S-PAL 山形" },
              },
                {
                title: "東口集合，開出跟團",
                description: "15:20 集合，15:30 開出",
                ticket: {
                  price: "$~",
                  hours: "15:20 集合，15:30 開出；18:20 回程，20:00 山形站解散",
                  location: "山形駅東口（S-PAL 前，或予約計程車乘車處）",
                  sale: "無固定開賣日，盡早下訂",
                  link: { href: refs.kkday.href, label: "KKday 183402" },
                },
                detail: <TourMeetingDetail />,
              },
                {
                title: "大正浪漫館轉接駁",
                description: "16:50",
                mustPay: mustPayItem("ginzan", "tour", "銀山接駁巴士（團不含）"),
                detail: "若當日須轉乘。接駁費團不含。管制期不要步行入村（約 2 km 雪路）。",
                link: { href: refs.mapsTaishoRoman.href, label: "Google 地圖：大正ろまん館" },
              },
                {
                title: "銀山溫泉街",
                description: "約 16:50–18:20",
                detail: (
                  <>
                    <TimeNotice
                      items={[
                        { time: "17:30 前", role: "要點完", note: "伊豆の華 LO。水曜定休，不定期休。團約 16:50 到，趕 LO 偏緊" },
                        { time: "14:30 起", role: "茶刻", note: "伊豆の華茶刻甘味至 18:00" },
                        { time: "18:30 前", role: "要買完", note: "江戸屋冬期；年中無休。入口附近可買胡桃餅菓子或山形漬物" },
                      ]}
                    />
                    <TimeList
                      times={[
                        "停留約 90 分，不適合作正餐",
                        "夜景／點燈不保證",
                      ]}
                    />
                  </>
                ),
                link: { href: refs.mapsGinzanOnsen.href, label: "Google 地圖：銀山温泉" },
              },
                    ]}
                      idScope="ginzan:下午"
                    />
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
                                "夜景／點燈不保證",
                                "街上可到伊豆の華或江戸屋；正餐回仙台後再吃利久",
                              ]}
                            />
                          ),
                          link: { href: refs.mapsGinzanOnsen.href, label: "Google 地圖：銀山温泉" },
                        },
                        {
                          kind: "transport",
                          title: "大正ろまん館轉山交巴士回山形駅前",
                          description: "",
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
                        { time: "22:00 前", role: "要點餐", note: "利久西口本店料理 LO；無休" },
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
                label: "早上",
                items: [
                  {
                    kind: "transport",
                    title: "酒店出發",
                    description: "約 07:45–08:00（估算）",
                    detail: (
                      <TimeList
                        times={[
                          "西口步行至仙台駅（約 3 分，含 5F）",
                          <TrainOptions
                                  listId="ginzan:self:senzan-to-yamadera"
                                  intro="乘 JR 仙山線往山寺"
                                  options={[
                                    { id: "local", train: "普通", passing: "過 14 個站" },
                                    { id: "rapid", train: "快速", passing: "過 10 個站" },
                                    {
                                      id: "local-skip",
                                      train: "普通（通過部分站）",
                                      passing: (
                                        <>
                                          通過<Station>奥新川</Station>・<Station>面白山高原</Station>，過 12 個站
                                        </>
                                      ),
                                    },
                                  ]}
                                />,
                          "門到門約 60–75 分（估算，含步行與候車）",
                          "車資與時刻（第三方參考 ~910 日圓）",
                        ]}
                      />
                    ),
                    link: { href: refs.mapsHotelYamadera.href, label: "Google 地圖：酒店至山寺駅" },
                    mustPay: mustPayItem("ginzan", "tour", "JR 仙山線（仙台→山寺→山形）"),
                  },
                  {
                    title: "宝珠山 立石寺（山寺）",
                    description: "8:30 後入山",
                    mustPay: mustPayItem("ginzan", "tour", "立石寺入山（大人）"),
                    price: "大人 500 日圓",
                    detail: (
                      <TimeList
                        times={[
                          "山寺駅徒歩約 5–10 分至登山口",
                          "惡天或提早關門",
                          "石階往返官目安約 1.5 小時；雪／冰多留時間",
                          "約中午前下山；不要拖到下午才上五大堂",
                          "現金",
                        ]}
                      />
                    ),
                    link: { href: refs.mapsYamaderaTrail.href, label: "Google 地圖：山寺駅至立石寺登山口" },
                  },
                  {
                    kind: "transport",
                    title: "下山後仙山線往山形",
                    description: "中午前下山後",
                    detail: (
                      <TimeList
                        times={[
                          <TrainOptions
                                  listId="ginzan:self:senzan-to-yamagata"
                                  intro="山寺→山形為仙山線短程"
                                  options={[
                                    { id: "local", train: "普通", passing: "過 5 個站" },
                                    { id: "rapid", train: "快速", passing: "過 3 個站" },
                                  ]}
                                />,
                          "15:00 前須到山形駅東口集合點（貼緊截止）",
                          "團 15:20 集合、15:30 開",
                        ]}
                      />
                    ),
                    link: { href: refs.mapsYamaderaYamagata.href, label: "Google 地圖：山寺駅至山形駅" },
                  },
                ],
              },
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
                order: "要買",
                shop: { href: foodPlaces.spalTanno.mapsHref, label: "丹野こんにゃく エスパル山形店" },
                address: foodPlaces.spalTanno.address,
                walk: "山形駅東口 S-PAL 2F；集合點在 S-PAL 前",
                hours: "月曜 9:30–19:30（準 S-PAL）",
                when: "早上山寺／輪王寺到山形後、15:00 前到集合點前買。不要坐下來吃正餐，以免錯過 15:20 集合。",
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
                shop: { href: foodPlaces.izunohana.mapsHref, label: "伊豆の華" },
                address: foodPlaces.izunohana.address,
                walk: "銀山温泉街",
                hours: "LO 17:30；茶刻甘味至 18:00。水曜定休，不定期休",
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
                order: "要買",
                shop: { href: foodPlaces.edoya.mapsHref, label: "おみやげの店 江戸屋" },
                address: foodPlaces.edoya.address,
                walk: "銀山温泉入口附近，徒步約 2 分",
                hours: "8:00–21:00，冬期至 18:30，年中無休",
                when: "約 16:50–18:20 停留內可買。",
                share: [{ href: refs.edoyaOfficial.href, label: refs.edoyaOfficial.title }],
              },
              {
                id: "ginzan-rikyu-dinner",
                kind: "restaurant",
                image: foodPhotos.rikyuGyutan,
                periods: ["晚上"],
                item: "炭焼牛たん／極定食",
                shop: { href: foodPlaces.rikyuNishiguchi.mapsHref, label: "牛たん炭焼 利久 西口本店" },
                address: foodPlaces.rikyuNishiguchi.address,
                walk: "仙台駅西口徒歩約 4 分；到站後先去用餐再回酒店較穩",
                hours: "須 22:00 前點餐（料理 LO）；無休",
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
          refs.yamaderaOfficial,
          refs.yamaderaYamagataKanko,
          refs.sendaiRinnoji,
          refs.sendaiRinnojiAccess,
          refs.kajosenOfficial,
          refs.kajosenViewLobby,
          refs.kajoParkOfficial,
          refs.mapsHotelYamadera,
          refs.mapsYamaderaTrail,
          refs.mapsYamaderaYamagata,
          refs.mapsHotelSendaiRinnoji,
          refs.mapsYamagataWestKajosen,
          refs.mapsYamagataWestKajoParkSouth,
          refs.mapsKajoParkSouthEast,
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

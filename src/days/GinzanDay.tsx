import { AlternativeActivity, AlternativeSlots, DaySchedule } from "../components/Alternatives";
import { FoodCard } from "../components/MustBuy";
import { DayPanel } from "../components/DayPanel";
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


function YamagataSnack() {
  return <FoodCard period="下午" entry={{
    id: "ginzan-tanno-konnyaku",
    kind: "goods",
    image: foodPhotos.tamaKonnyaku,
    periods: ["下午"],
    item: "玉こんにゃく",
    order: "要買",
    shop: { href: foodPlaces.spalTanno.mapsHref, label: "丹野こんにゃく エスパル山形店" },
    address: foodPlaces.spalTanno.address,
    walk: "山形駅東口 S-PAL 2F",
    hours: "月曜 9:30–19:30（準 S-PAL）",
    when: "先確認上車地點，預留候車時間。",
  }} />;
}

function GinzanGift() {
  return <FoodCard period="下午" entry={{
    id: "ginzan-edoya",
    kind: "goods",
    image: foodPhotos.kurumiMochi,
    periods: ["下午"],
    item: "胡桃餅菓子／山形漬物",
    order: "要買",
    shop: { href: foodPlaces.edoya.mapsHref, label: "おみやげの店 江戸屋" },
    address: foodPlaces.edoya.address,
    walk: "銀山温泉入口附近，徒步約 2 分",
    hours: "冬季 18:30 關門",
    when: "入街時買。",
  }} />;
}

function SendaiDinner() {
  return <FoodCard period="晚上" entry={{
    id: "ginzan-rikyu-dinner",
    kind: "restaurant",
    image: foodPhotos.rikyuGyutan,
    periods: ["晚上"],
    item: "炭焼牛たん／極定食",
    shop: { href: foodPlaces.rikyuNishiguchi.mapsHref, label: "牛たん炭焼 利久 西口本店" },
    address: foodPlaces.rikyuNishiguchi.address,
    walk: "仙台駅西口步行約 4 分",
    hours: "須 22:00 前點餐（料理 LO）；無休",
    when: "21:41 抵達後步行到店，座位待確認。",
    share: [
      { href: refs.rikyuReview.href, label: refs.rikyuReview.title },
    ],
  }} />;
}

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
          </span>
        </li>
        <li className="time-list-item relative ps-4 text-pretty text-fg">
          <span className="font-medium tabular-nums tracking-tight">
            確實集合時間及車種待確認，以訂單憑證為準。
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
          "餐食、小費、個人消費及接駁費另付。集合時備現金每人 1,300 日圓交導遊，代購金額待憑證確認。",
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
                          description: "約 08:30",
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
                          highlight: true,
                          title: "金剛宝山 輪王寺（仙台北山）",
                          description: "午前",
                          mustPay: mustPayItem("ginzan", "tour-rinno", "仙台輪王寺庭園（大人）"),
                          price: "庭園 300 日圓",
                          detail: (
                            <TimeList
                              times={[
                                "庭園約 30–60 分；不要拖到中午後",
                              ]}
                            />
                          ),
                          link: { href: refs.sendaiRinnoji.href, label: refs.sendaiRinnoji.title },
                        },
                        {
                          kind: "transport",
                          title: "山形駅前",
                          description: "12:45 仙台駅西口 22 番 · 高速巴士候車 25 分",
                          mustPay: mustPayItem("ginzan", "tour-rinno", "高速巴士來回（仙台↔山形）"),
                          detail: (
                            <TimeList
                              times={[
                                "由輪王寺前巴士或北仙台回仙台駅西口",
                                "22番上車（不是東口 76 番）",
                                "1/11 成人の日：用土日祝高速巴士時刻",
                                "13:10–14:17；備選 13:25／13:40",
                                "若乘 13:40，抵達後直接往東口，雪天延誤先聯絡導遊。",
                              ]}
                            />
                          ),
                          link: { href: refs.mapsHotelBus22.href, label: "Google 地圖：酒店步行至 22番" },
                        },
                        {
                          title: "山形駅東口",
                          description: "14:17 到，距 15:00 集合準備有 43 分",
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
                          description: "約 07:45–08:00",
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
                                "門到門約 60–75 分（含步行與候車）",
                                "車資與時刻（第三方參考 ~910 日圓）",
                              ]}
                            />
                          ),
                          link: { href: refs.mapsHotelYamadera.href, label: "Google 地圖：酒店至山寺駅" },
                          mustPay: mustPayItem("ginzan", "tour", "JR 仙山線（仙台→山寺→山形）"),
                        },
                        {
                          highlight: true,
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
                          title: "山形駅",
                          description: "中午前下山，山寺駅乘仙山線",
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
                          highlight: true,
                          title: "霞城セントラル 24F 展望",
                          description: "到山形後；免費",
                          detail: (
                            <TimeList
                              times={[
                                "西口直結／連絡通路，徒歩約 3 分",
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
                          description: "14:20–14:30 前回程",
                          detail: (
                            <TimeList
                              times={[
                                "由南門經山形駅西口返回東口。",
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
                            title: "山形駅前",
                            description: "未成團即查來回車位，再訂入村接駁",
                            detail: (
                              <TimeList
                                times={[
                                  <>先訂<TextLink href="https://secure.j-bus.co.jp/hon/Route/Highway?gpcd=060007&rocd=0001&uncd=0601">山形駅往返銀山</TextLink>，確認停靠大正ろまん館及是否已包接駁。1/11 班次、截售時間待確認，前一天無人預訂可能停駛。</>,
                                  <YamagataSnack key="snack" />,
                                  "若早上未到山形：西口 22番高速或 JR 仙山線，仍須趕自行入村時刻",
                                ]}
                              />
                            ),
                            link: { href: refs.mapsYamagataBus1.href, label: "Google 地圖：山形駅前 1番" },
                          },
                          {
                            kind: "transport",
                            title: "大正ろまん館",
                            description: "山形駅前乘山交巴士 · 班次及車程待確認",
                            mustPay: mustPayItem("ginzan", "self", "山交巴士來回（山形駅前↔大正ろまん館）"),
                            detail: (
                              <>
                                <StopSequence stops={SANKO_STOPS_OUT} />
                                <TimeList
                                  times={[
                                    <>未能訂來回車，可改乘 JR 到大石田駅。先核對來回列車，再於 1/10 17:00 前刷卡訂<TextLink href="https://www.ginzanonsen.jp/blog/archives/281">大石田直達銀山荘</TextLink>（¥5,500，免轉接駁）。西口提前 10 分集合，14:30 去、17:20 回或 16:10 去、19:00 回。錯過不補車。</>,
                                  ]}
                                />
                              </>
                            ),
                            link: { href: refs.mapsTaishoRoman.href, label: "Google 地圖：大正ろまん館" },
                          },
                          {
                            kind: "transport",
                            title: "大正ろまん館轉官方接駁入村",
                            description: "建議 16:20 去、17:50 優先回 · 餘位及轉乘待確認",
                            mustPay: mustPayItem("ginzan", "self", "官方接駁入村（往返）"),
                            detail: (
                              <>
                                <TimeNotice
                                  items={[
                                    { time: "16:00 → 17:30", role: "早一班", note: "15:40 前到館" },
                                    { time: "16:20 → 17:50", role: "建議", note: "16:00 前到館，約 18:00 回館，山形回程車選 18:20 或以後" },
                                    { time: "16:40 → 18:10", role: "晚一班", note: "16:20 前到館，山形回程車選 18:40 或以後" },
                                  ]}
                                />
                                <TimeList
                                  times={[
                                    <>未包接駁即訂<TextLink href="https://www.ginzanonsen.jp/blog/archives/524">指定去程來回票</TextLink>，1/10 17:00 截止。當日售票機只賣餘票，或等逾一小時。</>,
                                    "回程優先班固定在去程後 90 分，錯過須候補。",
                                    "每 20 分一班 · 去程首末班 09:00–18:00 · 回程首班 09:10",
                                    "乘 2 站約 10 分到銀山荘前，再步行約 10 分入街。管制期勿從館步行入村（約 2 km 雪路）。",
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
                title: "山形駅東口",
                description: "15:00 到集合點，預留 10 分",
                detail: (
                  <TimeList
                    times={[
                      <>
                        1/11 成人の日，回程用
                        <TextLink href={refs.busSy.href}>土日祝高速巴士時刻</TextLink>
                      </>,
                      <YamagataSnack key="snack" />,
                    ]}
                  />
                ),
                link: { href: refs.mapsSpalYamagata.href, label: "Google 地圖：S-PAL 山形" },
              },
                {
                title: "東口集合，開出跟團",
                description: "15:10–15:30 集合，15:30 開出",
                ticket: {
                  confirmationId: "kkday-183402",
                  price: "價格待確認",
                  location: "山形駅東口（S-PAL 前，或予約計程車乘車處）",
                  sale: "盡早下訂。未成團即查來回車位，1/10 17:00 前辦妥接駁預購",
                  link: { href: refs.kkday.href, label: "KKday 183402" },
                },
                detail: <TourMeetingDetail />,
              },
                {
                title: "大正浪漫館轉接駁",
                description: "約 16:50 到，轉車時間待確認",
                mustPay: mustPayItem("ginzan", "tour", "銀山接駁巴士（團不含）"),
                detail: "跟導遊轉接駁車，先確認回程集合地點及時間。管制期禁止步行入村（約 2 km 雪路）。",
                link: { href: refs.mapsTaishoRoman.href, label: "Google 地圖：大正ろまん館" },
              },
                {
                highlight: true,
                guideTime: "16:50 後",
                title: "銀山溫泉街",
                description: "按導遊指定時間折返，18:20 回程前預留接駁及候車時間",
                detail: <GinzanGift />,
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
                          highlight: true,
                          title: "在銀山温泉街",
                          description: "16:20 班約 16:40 入街 · 17:30 折返銀山荘前",
                          detail: (
                            <TimeList
                              times={[
                                "復路末班 19:30，車程約 10 分回大正ろまん館",
                                <GinzanGift key="gift" />,
                                "其他班次提前 20 分離街，預留步行及候車時間。",
                              ]}
                            />
                          ),
                          link: { href: refs.mapsGinzanOnsen.href, label: "Google 地圖：銀山温泉" },
                        },
                        {
                          kind: "transport",
                          title: "山形駅前",
                          description: "大正ろまん館乘山交巴士 · 班次及車程待確認",
                          detail: (
                            <>
                              <StopSequence stops={SANKO_STOPS_BACK} />
                              <p className="m-0">山形駅前 1 番轉高速巴士。</p>
                            </>
                          ),
                          link: { href: refs.mapsYamagataBus1.href, label: "Google 地圖：山形駅前 1番" },
                        },
                        {
                          kind: "transport",
                          title: "仙台駅西口",
                          description: "山形駅前乘高速巴士 · 土日祝表",
                          detail: (
                            <>
                              <SendaiDinner />
                              <TimeList
                                selectable
                                listId="ginzan:alt-night:highway-to-sendai" referenceTime="20:33"
                                intro={
                                  <>
                                    山形駅前 1 番 → 仙台駅前；對
                                    <TextLink href={refs.busSy.href}>高速巴士時刻</TextLink>
                                  </>
                                }
                                times={[
                                  { id: "20:33", label: "20:33–21:41" },
                                  { id: "21:03", label: "21:03–22:11" },
                                  { id: "21:33", label: "21:33–22:41（末班）" },
                                  "走西口回酒店，徒歩約 3 分，另加 5F",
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
                description: "18:20–20:00 · 回程 100 分，解散後有 33 分轉車",
                detail: "解散後轉站前 1 番。",
              },
                {
                title: "仙台駅西口",
                description: "20:33–21:41 · 山形駅前乘高速巴士 68 分，約 21:55 到酒店",
                detail: (
                  <>
                    <SendaiDinner />
                    <TimeList
                      times={[
                        "山形站前 1 番上車",
                        "不要趕 20:13",
                        "西口步行約 3 分至酒店，再上 5 樓。",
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
                    description: "約 07:45–08:00",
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
                          "門到門約 60–75 分（含步行與候車）",
                          "車資與時刻（第三方參考 ~910 日圓）",
                        ]}
                      />
                    ),
                    link: { href: refs.mapsHotelYamadera.href, label: "Google 地圖：酒店至山寺駅" },
                    mustPay: mustPayItem("ginzan", "tour", "JR 仙山線（仙台→山寺→山形）"),
                  },
                  {
                    highlight: true,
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
                    title: "山形駅",
                    description: "中午前下山，山寺駅乘仙山線",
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
                          "雪天預留候車時間，抵達山形後循東口指示出站。",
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
      />
    </DayPanel>
  );
}

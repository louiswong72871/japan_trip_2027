import { AlternativeActivity, AlternativeSlots, DaySchedule } from "../components/Alternatives";
import { MustBuy, SignatureFood } from "../components/MustBuy";
import { TextLink } from "../components/TextLink";
import { DayPanel } from "../components/DayPanel";
import { ShareLinks } from "../components/ShareLinks";
import { SourceList } from "../components/SourceList";
import { TimeList } from "../components/TimeList";
import { Timeline, TimelinePeriods } from "../components/Timeline";
import { mustPayItem } from "../data/dayMustPay";
import { days } from "../data/pages";
import { foodPlaces } from "../data/foodPlaces";
import { refs } from "../data/refs";
import { sightPhotos } from "../data/sightPhotos";
import { supportPhotos } from "../data/supportPhotos";

const day = days[3];

const onsenTownHighlights = (
  <>
    <div className="signature-food-list">
      <SignatureFood
        name="午餐：蔵王カフェ＆バル Chotto"
        address={foodPlaces.chotto.address}
        mapsHref={foodPlaces.chotto.mapsHref}
      />
      <SignatureFood
        name="備選輕食：すのこの湯 かわらや"
        address={foodPlaces.kawaraya.address}
        mapsHref={foodPlaces.kawaraya.mapsHref}
      />
    </div>
    <TimeList
      times={[
        <>
          沿
          <TextLink href={refs.mapsTakayuDori.href}>高湯通り</TextLink>
          。1/13 星期三，觀光協會案内所火・水定休，不要當室內備案
        </>,
        "かわらや出發前再對 023-694-9007",
        <>
          小食：
          <TextLink href={refs.mapsShirakaba.href}>白樺商店</TextLink>
          、
          <TextLink href={refs.mapsTakayuParlor.href}>TAKAYU温泉パーラー</TextLink>
        </>,
      ]}
    />
  </>
);

export function JuhyoDay() {
  return (
    <DayPanel day={day}>
      <section className="day-guide" aria-label="1/13 樹冰當日要點">
        <section>
          <h3 className="day-guide-heading">出發前要查</h3>
          <ol className="day-guide-steps">
            <li>
              <p className="day-guide-step-title">前一晚：好天／壞天</p>
              <ul className="day-guide-list">
                <li>
                  查樹冰頁與 tenki.jp <TextLink href={refs.tenkiZaoRopeway.href}>蔵王ロープウェイ天氣</TextLink>
                  （山腳附近，不代表山頂）
                </li>
                <li>好天／可上山：05:45 出發（主線 22番＋Z90）；備選東口直達約 07:40</li>
                <li>壞天／兩段停或明顯不是樹冰日：08:05–08:10 趕 08:30 高速巴士（温泉街）</li>
                <li>狐狸村與樹冰不可同日</li>
              </ul>
            </li>
            <li>
              <p className="day-guide-step-title">05:45 出發前：查運行</p>
              <ul className="day-guide-list">
                <li>
                  對 <TextLink href={refs.ropewayGuide.href}>冬季乘車案內</TextLink>
                  {" 與 "}
                  <TextLink href={refs.zaoResortStatus.href}>本日のゲレンデ情報</TextLink>
                </li>
                <li>兩段可分開停駛。沒有固定公布時刻。</li>
                <li>不要到山麓駅空等已停纜車重開。</li>
              </ul>
            </li>
            <li>
              <p className="day-guide-step-title">出發前：看即時影像</p>
              <p className="day-guide-step-detail">
                公式 <TextLink href={refs.ropewayLiveCam.href}>ライブカメラ</TextLink>
              </p>
            </li>
          </ol>
        </section>
      </section>
      <DaySchedule
        alternatives={
          <AlternativeSlots
            mainTabLabels={{ 早上: "好天：22番＋Z90" }}
            mainTabDetails={{ 早上: "蔵王ロープウェイ山麓駅、樹氷高原駅、地蔵山頂駅" }}
            mainTabImages={{ 早上: supportPhotos.juhyo }}
            mainExtras={{
              早上: (
                <>
                  <section className="day-guide" aria-label="纜車票">
                    <section>
                      <h3 className="day-guide-heading">優先乘車票</h3>
                      <ul className="day-guide-list">
                        <li>適用：山麓線上り（蔵王山麓駅→樹氷高原駅）</li>
                        <li>山頂線、回程及其他區間：走一般候車列</li>
                        <li>券上時刻是目安，不保證準時上車；混雜或運行情況可取消優先列</li>
                        <li>除纜車停駛外，買後不取消、不退款</li>
                        <li>
                          購買時段與餘額出發前再對
                          <TextLink href={refs.ropewayTicket.href}>WEB予約頁</TextLink>
                          ，不要用非官方 QR 或留言領票
                        </li>
                      </ul>
                    </section>
                    <section>
                      <h3 className="day-guide-heading">買哪種纜車票</h3>
                      <ul className="day-guide-list">
                        <li>只看樹冰：買地蔵山頂駅往復觀光票（4 區間，大人往復 4,400 日圓）</li>
                        <li>在樹氷高原駅轉乘山頂線</li>
                        <li>各區間只可乘 1 次</li>
                      </ul>
                    </section>
                  </section>
                </>
              ),
            }}
            supplements={[
              {
                label: "早上",
                children: (
                  <>
                    <AlternativeActivity
                      kind="trip"
                      id="juhyo-weather-east-direct"
                      tabLabel="東口 76番直達"
                      tabDetail="仙台駅東口→蔵王温泉 BT"
                      title="好天：東口 76番直達"
                    >
                      <Timeline
                        items={[
                          {
                            kind: "transport",
                            title: "酒店出發（東口直達）",
                            description: "07:40（估算）",
                            detail: (
                              <TimeList
                                times={[
                                  "酒店在西口；直達巴士在仙台駅東口 76番上車",
                                  "徒歩約 15 分至東口 76番（估算，含 5F）；出發前再對",
                                  "1/13 星期三：平日表；07:00 去程與 10:30 回程只土日祝及 12/28–1/5，當日不開",
                                  "座席指定予約制；無預約僅空位可乘，預約優先",
                                ]}
                              />
                            ),
                            link: { href: refs.mapsHotelEast76.href, label: "Google 地圖：酒店步行至仙台駅東口 76番" },
                          },
                          {
                            kind: "transport",
                            title: "冬季直達巴士往蔵王温泉",
                            description: "08:00–09:25",
                            mustPay: mustPayItem("juhyo", "direct", "冬季直達巴士來回（仙台東口↔蔵王温泉）"),
                            detail: (
                              <TimeList
                                intro="仙台駅東口 76番開，到蔵王温泉バスターミナル"
                                times={[
                                  "08:00 開、09:25 到（此備選主班）",
                                  "09:00 開、10:25 到",
                                  "10:00 開、11:25 到",
                                  "大人片道 2,800 日圓、小孩 1,400 日圓；無往復割引",
                                  "預約：出發前 1 個月起 09:00；電話 宮城交通 仙台高速バスセンター 022-261-5333（09:00–19:00）；亦可網上",
                                  "付款：預約翌日起 7 日內，且須在出發 7 日前付清",
                                  "往蔵王最遲前一日；回仙台當日 12:00 前",
                                ]}
                                note="比主線 08:20 到晚約 1 小時，仍可日間看樹冰。運行 2026-12-19～2027-03-14。"
                              />
                            ),
                            link: { href: refs.directBus.href, label: refs.directBus.title },
                            image: sightPhotos.zaoOnsenBusTerminal,
                          },
                          {
                            title: "步行至纜車山麓駅，上地蔵山頂看樹冰",
                            description: "山麓線 8:30–17:00，上行最終山麓 16:00",
                            mustPay: mustPayItem("juhyo", "direct", "蔵王ロープウェイ 地蔵山頂往復（大人）"),
                            image: supportPhotos.juhyo,
                            detail: (
                              <TimeList
                                times={[
                                  "由バスターミナル步行約 10–15 分至蔵王ロープウェイ山麓駅",
                                  "去地蔵山頂駅，在樹氷高原駅轉乘",
                                  "優先乘車只適用山麓線上り，山頂線與回程仍可能要排隊",
                                  "地蔵山頂駅往復大人 4,400 日圓",
                                  "強風可停纜；出發前再對運行",
                                  "趕 15:30 直達回程須更早下山；山麓上行最終 16:00 仍是硬截止",
                                ]}
                              />
                            ),
                            link: { href: refs.mapsZaoWalk.href, label: "Google 地圖：巴士總站步行至山麓駅" },
                          },
                          {
                            title: "下山後午餐（温泉街）",
                            description: "午前至午間",
                            detail: onsenTownHighlights,
                            link: { href: refs.mapsTakayuDori.href, label: "Google 地圖：蔵王温泉 高湯通り" },
                          },
                          {
                            kind: "transport",
                            title: "冬季直達巴士回仙台",
                            description: "15:30–16:55",
                            detail: (
                              <TimeList
                                intro="蔵王温泉バスターミナル開，到仙台駅東口"
                                times={[
                                  "15:30 開、16:55 到",
                                  "16:30 開、17:55 到",
                                  "17:30 開、18:55 到",
                                  "回酒店：東口徒歩約 15 分（估算，含 5F）；出發前再對",
                                ]}
                                note="回程亦須預約（當日 12:00 前）。山麓上行最終 16:00；趕 15:30 班須預留下山與步行至 BT。"
                              />
                            ),
                            link: { href: refs.mapsZaoBusTerminal.href, label: "Google 地圖：蔵王温泉バスターミナル" },
                          },
                        ]}
                        idScope="juhyo:早上:東口直達"
                      />
                    </AlternativeActivity>
                    <AlternativeActivity
                      kind="trip"
                      id="juhyo-weather-onsen-town"
                      tabLabel="壞天：温泉街"
                      tabDetail="蔵王温泉街"
                      tabImage={supportPhotos.zaoOnsenTown}
                      title="壞天：蔵王温泉街"
                    >
                      <Timeline
                        items={[
                          {
                            kind: "transport",
                            title: "酒店出發（壞天）",
                            description: "趕 8:30 則 08:05–08:10；改乘 8:45 則 08:20–08:25",
                            detail: (
                              <TimeList
                                times={[
                                  "由酒店步行約 4–5 分至仙台站前 22番（青葉通り旧エデン）",
                                  "酒店在西口，不是東口 76 番",
                                  "另留買票排隊時間",
                                  "1/13 是平日，不要用土日祝時刻；12/29–1/3 才改土日祝表，1/13 不是那段",
                                  "壞天改温泉街，不必趕首班纜車",
                                ]}
                              />
                            ),
                            link: { href: refs.mapsHotelBus22.href, label: "Google 地圖：酒店步行至 22番" },
                          },
                          {
                            kind: "transport",
                            title: "高速巴士往山形",
                            description: "08:30–09:37",
                            mustPay: mustPayItem("juhyo", "onsen", "高速巴士來回（仙台↔山形）"),
                            detail: (
                              <TimeList
                                intro="趕 10:20 Z90"
                                times={[
                                  "08:30 開、09:37 到（轉 10:20 Z90，較穩）",
                                  "08:45 開、09:52 到（轉 10:20 Z90）",
                                  "09:00 開、10:07 到（趕不上 10:20，改轉 11:20 Z90）",
                                  "09:20 開、10:27 到（轉 11:20 Z90）",
                                  "09:30 開、10:37 到（轉 11:20 Z90）",
                                  "09:40 開、10:47 到（轉 11:20 Z90）",
                                ]}
                                note="22番上車，到山形駅前。錯過 8:30 或 8:45，下一班約 10–15 分；9:00 起改轉 11:20 Z90。"
                              />
                            ),
                          },
                          {
                            kind: "transport",
                            title: "Z90 往蔵王温泉",
                            description: "10:20–10:57",
                            mustPay: mustPayItem("juhyo", "onsen", "蔵王巴士來回（去 Z90／回 C2）"),
                            detail: (
                              <TimeList
                                intro="山形駅前 1 番開，到蔵王温泉バスターミナル"
                                times={[
                                  "10:20 開、10:57 到（接 8:30／8:45 高速巴士）",
                                  "11:20 開、11:57 到（接 9:00 起的班次）",
                                  "12:20 開、12:57 到",
                                  "13:20 開、13:57 到",
                                ]}
                                note="定員制，滿員改的士上山，約 7,000 日圓。已到山形駅前而 Z90 本身停駛：原路乘高速巴士回仙台。平日回程山形駅前 1 番末班 21:33 開、22:41 到仙台駅前；末班後沒有增發。"
                              />
                            ),
                            link: { href: refs.mapsYamagataBus1.href, label: "Google 地圖：山形駅前 1番" },
                            image: sightPhotos.zaoOnsenBusTerminal,
                          },
                          {
                            title: "蔵王温泉街：走路、午餐",
                            description: "約 11:00–16:00",
                            image: sightPhotos.zaoOnsenTownWinter,
                            detail: (
                              <>
                                {onsenTownHighlights}
                                <TimeList
                                  times={[
                                    "不要到山麓駅空等已停纜車重開",
                                  ]}
                                />
                              </>
                            ),
                            link: { href: refs.mapsTakayuDori.href, label: "Google 地圖：蔵王温泉 高湯通り" },
                          },
                          {
                            kind: "transport",
                            title: "C2 回山形站",
                            description: "16:20–17:05",
                            detail: (
                              <TimeList
                                intro="蔵王温泉バスターミナル開，到山形駅前"
                                times={[
                                  "15:20 開、16:05 到（接 16:23 或之後的高速巴士較穩；16:13 較緊）",
                                  "16:20 開、17:05 到（接 17:18，與主線相同）",
                                  "17:20 開、18:05 到（接 18:18，較鬆）",
                                  "18:40 開、19:25 到（接 19:33 較緊，較穩 19:48）",
                                  "19:50 開、20:27 到（末班；接 20:58，或末班高速巴士 21:33）",
                                ]}
                                note="錯過 16:20 改乘 17:20 或之後。錯過末班 19:50：山形駅前的士約 7,000 日圓，再趕 21:33 高速巴士。"
                              />
                            ),
                            link: { href: refs.mapsZaoBusTerminal.href, label: "Google 地圖：蔵王温泉バスターミナル" },
                          },
                          {
                            kind: "transport",
                            title: "高速巴士回仙台",
                            description: "17:18–18:26",
                            detail: (
                              <TimeList
                                intro="山形駅前 1 番開，到仙台駅前"
                                times={[
                                  "16:23 開、17:31 到（接 15:20 C2，較穩）",
                                  "17:18 開、18:26 到（接 16:20 C2）",
                                  "18:18 開、19:26 到（接 17:20 C2）",
                                  "19:33 開、20:41 到（接 18:40 C2，較緊）",
                                  "19:48 開、20:56 到（接 18:40 C2，較穩）",
                                  "20:58 開、22:06 到（接 19:50 C2）",
                                  "21:33 開、22:41 到（末班；末班後沒有增發）",
                                ]}
                                note="走西口回酒店，徒歩約 3 分，另加 5F。錯過 21:33：改的士回仙台，車費出發前再對，不在此標價。回程後仍可到たんや善治郎駅前本店（11:00–23:00，LO 22:30）。"
                              />
                            ),
                            link: { href: refs.mapsYamagataBus1.href, label: "Google 地圖：山形駅前 1番" },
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
                    title: "酒店出發",
                    description: "05:45–05:50",
                    detail: (
                      <TimeList
                        times={[
                          "由酒店步行約 4–5 分至仙台站前 22番（青葉通り旧エデン）",
                          "酒店在西口，不是東口 76 番",
                          "另留買票排隊時間",
                          "1/13 是平日，不要用 1/11 土日祝時刻",
                        ]}
                      />
                    ),
                    link: { href: refs.mapsHotelBus22.href, label: "Google 地圖：酒店步行至 22番" },
                  },
                  {
                    title: "高速巴士往山形",
                    description: "06:10–07:17",
                    mustPay: mustPayItem("juhyo", "main", "高速巴士來回（仙台↔山形）"),
                    detail: (
                      <TimeList
                        selectable
                        listId="juhyo:main:highway-to-yamagata"
                        defaultSelectedId="06:10"
                        intro="趕 7:40 Z90"
                        times={[
                          { id: "06:10", label: "06:10 開、07:17 到（轉 7:40 Z90）" },
                          { id: "06:25", label: "06:25 開、07:32 到（較緊，轉 7:40 Z90）" },
                          { id: "06:40", label: "06:40 開、07:47 到（轉 8:40 Z90）" },
                          { id: "07:00", label: "07:00 開、08:07 到（轉 8:40 Z90）" },
                          { id: "07:12", label: "07:12 開、08:19 到（較緊，轉 8:40 Z90）" },
                          { id: "07:30", label: "07:30 開、08:37 到（轉 9:20 Z90）" },
                        ]}
                        note="22番上車，到山形駅前。錯過 6:10 可改乘 6:25 趕 7:40 Z90；再遲改轉 8:40 或 9:20 Z90。另有 6:50 開、7:26 到的 Z90，由仙台當日最早巴士趕不上。"
                      />
                    ),
                  },
                  {
                    title: "Z90 往蔵王温泉",
                    description: "07:40–08:20",
                    mustPay: mustPayItem("juhyo", "main", "蔵王巴士來回（去 Z90／回 C2）"),
                    detail: (
                      <TimeList
                        selectable
                        listId="juhyo:main:z90-to-zao"
                        defaultSelectedId="07:40"
                        intro="山形駅前 1 番開，到蔵王温泉バスターミナル"
                        times={[
                          { id: "07:40", label: "07:40 開、08:20 到" },
                          { id: "08:40", label: "08:40 開、09:17 到" },
                          { id: "09:20", label: "09:20 開、09:57 到" },
                          { id: "10:20", label: "10:20 開、10:57 到" },
                          { id: "11:20", label: "11:20 開、11:57 到" },
                          { id: "12:20", label: "12:20 開、12:57 到" },
                          { id: "13:20", label: "13:20 開、13:57 到" },
                          { id: "14:20", label: "14:20 開、14:57 到（較緊／停留較短）" },
                        ]}
                        note="定員制，滿員可在山形駅前改的士上山，約 7,000 日圓。更晚的 Z90 趕不上山麓上行 16:00。"
                      />
                    ),
                    link: { href: refs.mapsYamagataBus1.href, label: "Google 地圖：山形駅前 1番" },
                  },
                  {
                    title: "步行至纜車山麓駅，上地藏山頂看樹冰",
                    description: "山麓線 8:30–17:00，上行最終山麓 16:00",
                    mustPay: mustPayItem("juhyo", "main", "蔵王ロープウェイ 地蔵山頂往復（大人）"),
                    image: supportPhotos.juhyo,
                    detail: (
                      <>
                        <TimeList
                          times={[
                            "由バスターミナル步行約 10–15 分至蔵王ロープウェイ山麓駅",
                            "去地蔵山頂駅，在樹氷高原駅轉乘",
                            "優先乘車只適用山麓線上り，山頂線與回程仍可能要排隊",
                            "地蔵山頂駅往復大人 4,400 日圓",
                            "樹氷高原駅往復 2,200 日圓，不到山頂才考慮",
                            "強風可停纜；出發前再對運行",
                          ]}
                        />
                      </>
                    ),
                    link: { href: refs.mapsZaoWalk.href, label: "Google 地圖：巴士總站步行至山麓駅" },
                  },
                  {
                    title: "下山後午餐（温泉街）",
                    description: "午前至午間",
                    detail: onsenTownHighlights,
                    link: { href: refs.mapsTakayuDori.href, label: "Google 地圖：蔵王温泉 高湯通り" },
                  },
                ],
              },
              {
                label: "下午",
                continueMainFrom: "早上",
                items: [
                  {
                    title: "山麓駅 36SHOP",
                    description: "下山後，趕 16:20 C2 前",
                    detail: (
                      <TimeList
                        times={[
                          "山麓駅賣店：山形伴手禮與纜車原創商品",
                          "趕 16:20 C2 前在山麓駅買完，不要拖到巴士總站",
                          "買完後步行約 10–15 分至バスターミナル",
                        ]}
                      />
                    ),
                    link: { href: refs.mapsZaoRopeway.href, label: "Google 地圖：蔵王ロープウェイ山麓駅" },
                  },
                  {
                    title: "C2 回山形站",
                    description: "16:20–17:05",
                    detail: (
                      <TimeList
                        selectable
                        listId="juhyo:main:c2-to-yamagata"
                        defaultSelectedId="16:20"
                        intro="蔵王温泉バスターミナル開，到山形駅前"
                        times={[
                          { id: "14:20", label: "14:20 開、15:05 到" },
                          { id: "15:20", label: "15:20 開、16:05 到" },
                          { id: "16:20", label: "16:20 開、17:05 到" },
                          { id: "17:20", label: "17:20 開、18:05 到" },
                          { id: "18:40", label: "18:40 開、19:25 到" },
                          { id: "19:50", label: "19:50 開、20:27 到（末班）" },
                        ]}
                        note="錯過 16:20 可改乘較後班次，再轉對應高速巴士回仙台；末班 C2 19:50 接 20:58 或 21:33 末班高速巴士。"
                      />
                    ),
                    link: { href: refs.mapsZaoBusTerminal.href, label: "Google 地圖：蔵王温泉バスターミナル" },
                  },
                  {
                    title: "高速巴士回仙台",
                    description: "17:18–18:26",
                    detail: (
                      <TimeList
                        selectable
                        listId="juhyo:main:highway-to-sendai"
                        defaultSelectedId="17:18"
                        intro="山形駅前 1 番開，到仙台駅前"
                        times={[
                          { id: "17:18", label: "17:18 開、18:26 到（接 16:20 C2）" },
                          { id: "18:18", label: "18:18 開、19:26 到（接 17:20 C2）" },
                          { id: "19:33", label: "19:33 開、20:41 到（接 18:40 C2，較緊）" },
                          { id: "19:48", label: "19:48 開、20:56 到（接 18:40 C2，較穩）" },
                          { id: "20:58", label: "20:58 開、22:06 到（接 19:50 C2）" },
                          { id: "21:33", label: "21:33 開、22:41 到（末班）" },
                        ]}
                        note="走西口回酒店，徒歩約 3 分，另加 5F。"
                      />
                    ),
                    link: { href: refs.mapsYamagataBus1.href, label: "Google 地圖：山形駅前 1番" },
                  },
                ],
              },
              {
                label: "晚上",
                items: [
                  {
                    title: "たんや善治郎 仙台駅前本店吃牛舌",
                    description: "約 18:40 回酒店後",
                    detail: (
                      <>
                        <TimeList
                          times={[
                            "營業 11:00–23:00，料理 LO 22:30",
                            "酒店西口徒歩約 5–8 分（估算，含 5F）",
                            "樹冰異日較疲，選近路；味太助 LO 20:30 這天較緊",
                            "售價出發前再對",
                          ]}
                        />
                        <ShareLinks links={[{ href: refs.zenjiroReview.href, label: refs.zenjiroReview.title }]} />
                      </>
                    ),
                    link: { href: refs.mapsHotelZenjiro.href, label: "Google 地圖：酒店步行至善治郎駅前本店" },
                  },
                ],
              },
            ]}
          />
        }
        mustBuy={
          <MustBuy
            items={[
              {
                id: "juhyo-zao-shop",
                kind: "goods",
                periods: ["下午"],
                item: "蔵王ロープウェイ原創／山形伴手禮",
                shop: { href: refs.mapsZaoRopeway.href, label: "山麓駅売店 36SHOP" },
                walk: "在蔵王ロープウェイ山麓駅；其後步行約 10–15 分至巴士總站",
                hours: "須 16:20 前離開趕 C2；在山麓駅買，不要拖到巴士總站",
                price: "售價出發前再對",
              },
            ]}
          />
        }
      />
      <SourceList
        links={[
          refs.juhyo,
          refs.ropewayGuide,
          refs.ropewayTicket,
          refs.ropewayLiveCam,
          refs.zaoResortStatus,
          refs.tenkiZaoRopeway,
          refs.zaoSpaLiveCam,
          refs.feelTheZaoJuhyo,
          refs.lighting,
          refs.z90,
          refs.c2,
          refs.busSy,
          refs.busYs,
          refs.directBus,
          refs.yamagataJuhyoGuide,
          refs.mapsYamagataBus1,
          refs.mapsHotelBus22,
          refs.mapsHotelEast76,
          refs.mapsZaoBusTerminal,
          refs.mapsZaoRopeway,
          refs.mapsZaoWalk,
          refs.zao36Shop,
          refs.zenjiroShops,
          refs.zenjiroReview,
          refs.mapsHotelZenjiro,
          refs.zaoOnsenAbout,
          refs.zaoOnsenGourmet,
          refs.chottoFeelTheZao,
          refs.yamagataBusFare2024,
          refs.mapsTakayuDori,
          refs.mapsKawaraya,
          refs.mapsChotto,
          refs.mapsTakayuParlor,
          refs.mapsShirakaba,
          refs.kawarayaOfficial,
          refs.shirakabaOfficial,
          refs.zaoInfoCenter,
        ]}
      />
    </DayPanel>
  );
}

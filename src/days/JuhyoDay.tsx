import { ConfirmableStatus } from "../components/ConfirmableStatus";
import { AlternativeActivity, AlternativeSlots, DaySchedule } from "../components/Alternatives";
import { ConditionCards } from "../components/ConditionCards";
import { MustBuy } from "../components/MustBuy";
import { TextLink } from "../components/TextLink";
import { DayPanel } from "../components/DayPanel";
import { ShareLinks } from "../components/ShareLinks";
import { SourceList } from "../components/SourceList";
import { TimeList } from "../components/TimeList";
import { TimeNotice } from "../components/TimeNotice";
import { Timeline, TimelinePeriods } from "../components/Timeline";
import { ContentPhoto } from "../components/ContentPhoto";
import { mustPayItem } from "../data/dayMustPay";
import { days } from "../data/pages";
import { refs } from "../data/refs";
import { sightPhotos } from "../data/sightPhotos";
import { supportPhotos } from "../data/supportPhotos";

const day = days[3];

export function JuhyoDay() {
  return (
    <DayPanel day={day}>
      <section className="day-guide" aria-label="1/13 樹冰當日要點">
        <section>
          <h3 className="day-guide-heading">出發前要查</h3>
          <ol className="day-guide-steps">
            <li>
              <p className="day-guide-step-title">前一晚：決定要不要 05:45 出發</p>
              <ul className="day-guide-list">
                <li>
                  查樹冰頁與 tenki.jp <TextLink href={refs.tenkiZaoRopeway.href}>蔵王ロープウェイ天氣</TextLink>
                  （山腳附近，不代表山頂）
                </li>
                <li>
                  若已明顯不是樹冰日，或已顯示兩段都停：不用 05:45，旅館約 08:05–08:10 趕 08:30 高速巴士
                </li>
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
                <li>若仍想上山，須查完仍趕得及 05:45；睡到約 8 點就趕不上主線。</li>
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
            mainTabLabels={{ 早上: "樹冰" }}
            mainTabDetails={{ 早上: "蔵王ロープウェイ山麓駅、樹氷高原駅、地蔵山頂駅" }}
            mainTabImages={{ 早上: supportPhotos.juhyo }}
            mainExtras={{
              早上: (
                <>
                  <ConfirmableStatus id="juhyo-transport" />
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
                      <div className="day-guide-compare">
                        <article>
                          <h4 className="day-guide-subheading">只看樹冰（主線）</h4>
                          <ul className="day-guide-list">
                            <li>買地蔵山頂駅往復觀光票（4 區間，大人往復 4,400 日圓）</li>
                            <li>在樹氷高原駅轉乘山頂線</li>
                            <li>各區間只可乘 1 次</li>
                          </ul>
                        </article>
                        <article>
                          <h4 className="day-guide-subheading">若要滑雪（備註）</h4>
                          <ul className="day-guide-list">
                            <li>此行四人不是滑雪日，不要當主線</li>
                            <li>滑雪票只含山麓駅上り至樹氷高原駅 1 區間</li>
                            <li>另需當日有效スキーリフト券</li>
                          </ul>
                        </article>
                      </div>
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
                      id="juhyo-weather-onsen-town"
                      tabLabel="温泉街"
                      tabDetail="蔵王温泉街"
                     tabImage={supportPhotos.zaoOnsenTown}
                      title="天氣不好：仍去蔵王温泉街"
                    >
                      <ConfirmableStatus id="juhyo-transport" />
                      <Timeline
                        items={[
                          {
                            kind: "transport",
                            title: "酒店出發（較主線晚）",
                            description: "趕 8:30 則 08:05–08:10；改乘 8:45 則 08:20–08:25",
                            detail: (
                              <TimeList
                                times={[
                                  "由酒店步行約 4–5 分至仙台站前 22番（青葉通り旧エデン）",
                                  "酒店在西口，不是東口 76 番",
                                  "另留買票排隊時間",
                                  "1/13 是平日，不要用土日祝時刻；12/29–1/3 才改土日祝表，1/13 不是那段",
                                  "已決定不上山才用此表，不必趕首班纜車",
                                  "若已按主線 05:45 出發、抵達後纜車才停：不必折返，留在温泉街，按下面活動與回程即可",
                                  "約 11:00 到站後若兩段剛好在開：山麓上行最終 16:00，由バスターミナル步行約 10–15 分仍可短暫上山，再趕 C2 16:20 或 17:20。只是彈性，不是第二條樹冰主線。不要用宮城澄川或蔵王中央ロープウェイ代替，也不要在山麓駅空等重開",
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
                            title: "蔵王温泉街：吃飯、走路、泡湯",
                            description: "約 11:00–16:00",
                            mustPay: mustPayItem("juhyo", "onsen", "入浴（優先かわらや）"),
                            image: sightPhotos.zaoOnsenTownWinter,
                            detail: (
                              <>
                                <>
                                <TimeNotice
                                  items={[
                                    { time: "6:00–22:00", role: "足湯", note: "下湯前足湯通年；無料" },
                                    { time: "8:00–21:30", role: "足湯", note: "ろばた前足湯通年。不要去新左衛門足湯（冬季 12–3 月不可）" },
                                    { time: "11:30 起", role: "營業", note: "蔵王カフェ＆バル Chotto，日–木；LO 18:00。火曜定休，1/13 水曜現行有開；出發前再對" },
                                    { time: "9:30–19:00", role: "營業", note: "すのこの湯 かわらや輕食與泡湯；木曜定休，1/13 水曜現行有開" },
                                    { time: "11:00–15:00", role: "營業", note: "ろばた；LO 14:30，最終入店 14:00；出發前再對" },
                                    { time: "6:00–22:00", role: "營業", note: "下湯共同浴場通年。下湯前手湯與足湯同時段，無料" },
                                    { time: "10:00–19:00", role: "營業", note: "源七露天の湯；水曜日 14:00–19:00（亦有寫水曜日或終日休，出發前致電 023-693-0268）" },
                                    { time: "9:30–17:00", role: "營業", note: "白樺商店；不定休（023-694-9528）" },
                                    { time: "10:00–12:00、13:00–17:30", role: "營業", note: "TAKAYU温泉パーラー；ドリンク LO 17:15。1–3 月無休，臨時休看 Instagram" },
                                    { time: "9:30–17:00", role: "營業", note: "いがもちの里さんべカフェ；販売 8:30 至售完。高湯堂冬季 9:30–12:00／14:00–19:00，出發前再對" },
                                  ]}
                                />
                                <TimeList
                                  times={[
                                    <>
                                      由バスターミナル沿
                                      <TextLink href={refs.mapsTakayuDori.href}>高湯通り</TextLink>
                                      走。街景不是樹冰替代。1/13 星期三，觀光協會案内所火・水定休，不要當室內備案
                                    </>,
                                    <>
                                      <TextLink href={refs.mapsSukawaJinja.href}>酢川温泉神社</TextLink>
                                      ：高湯通り一の鳥居可停。參道急坡，積雪或結冰時不要硬走完。地址：山形市蔵王温泉坂の上関神811-6。無固定參觀時刻
                                    </>,
                                    <>
                                      足湯：
                                      <TextLink href={refs.mapsRobataZao.href}>ろばた</TextLink>
                                      前、與下湯前
                                    </>,
                                    <>
                                      午餐：高湯通り{" "}
                                      <TextLink href={refs.mapsChotto.href}>蔵王カフェ＆バル Chotto</TextLink>
                                    </>,
                                    <>
                                      或在{" "}
                                      <TextLink href={refs.mapsKawaraya.href}>すのこの湯 かわらや</TextLink>
                                      {" "}
                                      輕食：ざるそば 850 日圓、天ざる／天ぷらそば 1,400 日圓。出發前再對（023-694-9007）
                                    </>,
                                    <>
                                      也可到{" "}
                                      <TextLink href={refs.mapsRobataZao.href}>ろばた</TextLink>
                                    </>,
                                    "泡湯優先 かわらや（日帰り可入）：大人 600 日圓、小孩 300 日圓。毛巾租借未標明，請自備或到場再問",
                                    <>
                                      或{" "}
                                      <TextLink href={refs.mapsShimoyu.href}>下湯共同浴場</TextLink>
                                      （バスターミナル最近；大人 300 日圓、小人 100 日圓，料金箱投現金）。無人，沒有淋浴與上鎖置物櫃；強酸性泉，不可用肥皂。毛巾請自備
                                    </>,
                                    <>
                                      <TextLink href={refs.mapsGenshichi.href}>源七露天の湯</TextLink>
                                      只作午後備選。大人 600 日圓；毛巾 300 日圓、レンタルバスタオル 400 日圓；ボディソープ與洗髮精有備。巴士總站徒歩 10 分
                                    </>,
                                    "不要去湯の花茶屋 新左衛門の湯（毎週水曜定休）。不要去蔵王温泉大露天風呂（11 月下旬–4 月中旬冬季休業）",
                                    <>
                                      <TextLink href={refs.mapsShirakaba.href}>白樺商店</TextLink>
                                      （土合710-1）：稲花餅
                                    </>,
                                    <>
                                      小食：
                                      <TextLink href={refs.mapsTakayuParlor.href}>TAKAYU温泉パーラー</TextLink>
                                      。不要改去滑雪，也不要改乘蔵王中央ロープウェイ或宮城澄川代替樹冰
                                    </>,
                                    <>
                                      不列入必走：
                                      <TextLink href={refs.mapsSambe.href}>いがもちの里さんべ</TextLink>
                                      已遷童子平（蔵王温泉1221-2），不定休（023-694-9538）。不要特地走去延誤 16:20。山形酒のミュージアム水曜日定休，緑屋水曜・木曜定休，1/13 都不要去
                                    </>,
                                  ]}
                                />
                              </>
                                <ContentPhoto image={sightPhotos.sukawaOnsenJinja} />
                                <ShareLinks
                                  links={[
                                    { href: refs.zaoOnsenAbout.href, label: refs.zaoOnsenAbout.title },
                                    { href: refs.visitYamagataKawaraya.href, label: refs.visitYamagataKawaraya.title },
                                    { href: refs.chottoFeelTheZao.href, label: refs.chottoFeelTheZao.title },
                                    { href: refs.sukawaJinja.href, label: refs.sukawaJinja.title },
                                    { href: refs.visitYamagataHotspringZao.href, label: refs.visitYamagataHotspringZao.title },
                                    { href: refs.shirakabaOfficial.href, label: refs.shirakabaOfficial.title },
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
                      <ConditionCards
                        items={[
                          {
                            id: "both-closed",
                            if: "出發前官方兩段纜車都顯示停駛，或明顯不是看樹冰的日子",
                            then: (
                              <>
                                不要留在仙台，改走上面蔵王温泉街時間表。前一晚已能判斷的話，不用 05:45，旅館約 08:05。05:45 前再對{" "}
                                <TextLink href={refs.ropewayGuide.href}>運行</TextLink>
                                {" 與 "}
                                <TextLink href={refs.ropewayLiveCam.href}>ライブカメラ</TextLink>
                                。不要抵達後才在山麓駅等重開（不保證恢復）。兩段纜車可分開停駛。
                              </>
                            ),
                          },
                          {
                            id: "already-left",
                            if: "已按主線早出發，抵達後纜車才停",
                            then: "不到樹冰。勿從山麓駅走路上去。留在蔵王温泉街按上面活動與 C2／高速巴士回程。剛到巴士總站不必趕 11:20 C2，較穩 15:20、16:20 或 17:20。",
                          },
                          {
                            id: "late-ascent",
                            if: "已走温泉街班、約 11:00 到站後兩段剛好在開",
                            then: "山麓線上行最終 16:00，由バスターミナル步行約 10–15 分仍可短暫上山，再趕 C2 16:20 或較鬆的 17:20。這只是彈性，不是第二條樹冰主線。不要用宮城澄川或蔵王中央ロープウェイ代替。不要在山麓駅空等重開。",
                          },
                          {
                            id: "z90-stopped",
                            if: "已到山形駅前而 Z90 停駛",
                            then: "原路乘高速巴士回仙台。平日山形駅前 1 番末班 21:33 開、22:41 到仙台駅前；末班後沒有增發。",
                          },
                          {
                            id: "summit-closed",
                            if: "山麓線有開、山頂線停駛",
                            then: "若仍按主線上山，最多到樹氷高原駅。那裡不是地蔵山頂的樹冰原。不要走路去山頂。",
                          },
                          {
                            id: "poor-visibility",
                            if: "纜車有開但吹雪或濃霧",
                            then: "可能看不到樹冰。山頂展望台也可能關閉。不保證當日再恢復。若出發前已明顯不是看樹冰的日子，改走上面温泉街時間表。",
                          },
                          {
                            id: "no-substitute",
                            if: "纜車停駛或看不到樹冰",
                            then: "不要改用宮城澄川雪上車「樹冰幻想回廊」或蔵王中央ロープウェイ代替，也不要改去狐狸村（與樹冰不可同日）。不要改去滑雪當替代。",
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
                title: "步行至纜車山麓駅，上地藏山頂",
                description: "山麓線 8:30–17:00，上行最終山麓 16:00",
                mustPay: mustPayItem("juhyo", "main", "蔵王ロープウェイ 地蔵山頂往復（大人）"),
                detail: (
                  <>
                    <TimeNotice
                      items={[
                        { time: "8:45–16:45", role: "營業", note: "山頂線" },
                      ]}
                    />
                    <TimeList
                      times={[
                        "由バスターミナル步行約 10–15 分至蔵王ロープウェイ山麓駅",
                        "去地蔵山頂駅，在樹氷高原駅轉乘；不用宮城澄川代替",
                        "優先乘車只適用山麓線上り，山頂線與回程仍可能要排隊",
                        "地蔵山頂駅往復大人 4,400 日圓",
                        "樹氷高原駅往復 2,200 日圓，不到山頂才考慮",
                        "不要走到蔵王中央ロープウェイ温泉駅",
                      ]}
                    />
                  </>
                ),
                link: { href: refs.mapsZaoWalk.href, label: "Google 地圖：巴士總站步行至山麓駅" },
              },
                ],
              },
              {
                label: "下午",
                continueMainFrom: "早上",
                items: [
                {
                title: "在山頂，傍晚前下山",
                image: supportPhotos.juhyo,
                description: "傍晚前",
                detail: (
                  <TimeList
                    times={[
                      "午餐可在山形市或溫泉街",
                      "2026-27 夜燈不含 1/13",
                    ]}
                  />
                ),
              },
                {
                title: "山麓駅 36SHOP",
                description: "下山後，趕 16:20 C2 前",
                detail: (
                  <TimeList
                    times={[
                      "山麓駅賣店：山形伴手禮與纜車原創商品",
                      "營業時間出發前再對（纜車山麓線 8:30–17:00）",
                      "買完後步行約 10–15 分至バスターミナル趕 16:20 C2",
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
                    note="走西口回酒店，徒歩約 3 分，另加 5F。仙台東口冬季直達巴士 2026-27 季尚未公布，不能當可訂。"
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
                    description: "約 18:40 回酒店後；11:00–23:00，LO 22:30",
                    detail: (
                      <>
                        <TimeNotice
                          items={[
                            { time: "15:00–19:00", role: "預約", note: "1/13 星期三平日可致電預約 022-723-1877" },
                          ]}
                        />
                        <TimeList
                          times={[
                            "由酒店走西口約 5–8 分（估算，含 5F）；JR仙台駅徒歩 1 分",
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
                hours: "營業時間出發前再對（纜車山麓線 8:30–17:00）；趕 16:20 C2 前在山麓駅買，不要拖到巴士總站",
                price: "售價出發前再對",
              },
            ]}
          />
        }
      />
      <section className="day-guide">
        <section>
          <h3 className="day-guide-heading">只看樹冰要帶</h3>
          <p className="day-guide-note">可低於零下 10℃，須防寒。</p>
          <ul className="day-guide-list">
            <li>防水防風外套</li>
            <li>保暖中層</li>
            <li>防風褲或保暖褲</li>
            <li>保暖帽</li>
            <li>頸巾或面罩</li>
            <li>手套</li>
            <li>厚襪</li>
            <li>防滑冬靴</li>
            <li>太陽眼鏡</li>
            <li>暖包</li>
          </ul>
          <p className="day-guide-note">此行不是滑雪日。不要另備滑雪裝備當主線。</p>
        </section>
      </section>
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
          refs.mapsZaoBusTerminal,
          refs.mapsZaoRopeway,
          refs.mapsZaoWalk,
          refs.zao36Shop,
          refs.zenjiroShops,
          refs.zenjiroReview,
          refs.mapsHotelZenjiro,
          refs.zaoOnsenAbout,
          refs.zaoOnsenGourmet,
          refs.visitYamagataKyodo,
          refs.visitYamagataKawaraya,
          refs.visitYamagataGenshichi,
          refs.kawarayaOfficial,
          refs.genshichiOfficial,
          refs.zaoInfoCenter,
          refs.chottoFeelTheZao,
          refs.yamagataBusFare2024,
          refs.mapsTakayuDori,
          refs.mapsShimoyu,
          refs.mapsKawaraya,
          refs.mapsGenshichi,
          refs.mapsChotto,
          refs.mapsTakayuParlor,
          refs.mapsRobataZao,
          refs.visitYamagataHotspringZao,
          refs.zaoOnsenShopping,
          refs.shirakabaOfficial,
          refs.sambeOfficial,
          refs.sukawaJinja,
          refs.zaoSakeMuseum,
          refs.mapsSukawaJinja,
          refs.mapsShirakaba,
          refs.mapsSambe,
        ]}
      />
    </DayPanel>
  );
}

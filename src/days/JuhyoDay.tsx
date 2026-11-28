import { DayTopAlerts } from "../components/ConfirmableStatus";
import { AlternativeActivity, AlternativeSlots, DaySchedule } from "../components/Alternatives";
import { ConditionCards } from "../components/ConditionCards";
import { MustBuy } from "../components/MustBuy";
import { Callout } from "../components/Callout";
import { TextLink } from "../components/TextLink";
import { DayPanel } from "../components/DayPanel";
import { ShareLinks } from "../components/ShareLinks";
import { SourceList } from "../components/SourceList";
import { TimeList } from "../components/TimeList";
import { TimelinePeriods } from "../components/Timeline";
import { days } from "../data/pages";
import { refs } from "../data/refs";

const day = days[3];

export function JuhyoDay() {
  return (
    <DayPanel day={day}>
      <Callout lead="不保證看到完整樹冰">
        1/13 是 1 月中旬。公式樹冰頁：1月為成長期，2月最盛，3月衰退。山形蔵王觀光寫例年見頃為 1
        月下旬至 2 月末，不是保證當日看得到樹冰。必去地蔵山頂駅，不用宮城澄川或蔵王中央ロープウェイ代替。纜車與巴士均可因吹雪停駛。主線仍是自助早出發，勿趕末班。查閱 2026-11-25。
      </Callout>
      <DayTopAlerts ids={["juhyo-transport"]} />
      <section className="day-guide" aria-label="1/13 樹冰當日要點">
        <section>
          <h3 className="day-guide-heading">出發前要查</h3>
          <p className="day-guide-lede">前一天對氣溫與風，當日早上對運行，出發前再看即時影像。查閱 2026-11-25。</p>
          <ol className="day-guide-steps">
            <li>
              <p className="day-guide-step-title">前一天查氣溫與風</p>
              <p className="day-guide-step-detail">
                公式樹冰頁：1–2 月平均氣溫約零下 10–15℃，平均風速約 10–15 m/s。地蔵山頂駅標高 1,661 m，樹氷高原駅 1,331 m。
                tenki.jp <TextLink href={refs.tenkiZaoRopeway.href}>蔵王ロープウェイ天氣</TextLink>
                頁註明顯示的是山腳附近預報，不代表山頂。
              </p>
            </li>
            <li>
              <p className="day-guide-step-title">當日早上確認兩段纜車</p>
              <p className="day-guide-step-detail">
                對 <TextLink href={refs.ropewayGuide.href}>冬季乘車案內</TextLink>
                {" 與 "}
                <TextLink href={refs.zaoResortStatus.href}>本日のゲレンデ情報</TextLink>
                。兩段可分開停駛。
              </p>
            </li>
            <li>
              <p className="day-guide-step-title">出發前再看即時影像</p>
              <p className="day-guide-step-detail">
                公式 <TextLink href={refs.ropewayLiveCam.href}>ライブカメラ</TextLink>
                標在山麓駅側；觀光協會鏡頭也是由山麓駅望向地蔵岳，不代表山頂天氣或樹冰能見度。
              </p>
            </li>
          </ol>
        </section>
        <section>
          <h3 className="day-guide-heading">優先乘車票</h3>
          <p className="day-guide-lede">公式可在網上買優先乗車券，只加快第一段上山。山頂線與回程仍可能要排隊。查閱 2026-11-25。</p>
          <ul className="day-guide-list">
            <li>適用：山麓線上り（蔵王山麓駅→樹氷高原駅）</li>
            <li>山頂線、回程及其他區間：走一般候車列</li>
            <li>券上時刻是目安，不保證準時上車；混雜或運行情況可取消優先列</li>
            <li>除纜車停駛外，買後不取消、不退款</li>
            <li>購買時段與餘額出發前再對公式 WEB予約頁，不要用非官方 QR 或留言領票</li>
          </ul>
          <p className="day-guide-lede">
            <TextLink href={refs.ropewayTicket.href}>{refs.ropewayTicket.title}</TextLink>
          </p>
        </section>
        <section>
          <h3 className="day-guide-heading">先想好玩什麼再買票</h3>
          <p className="day-guide-lede">
            兩段線：蔵王山麓駅—樹氷高原駅—地蔵山頂駅，在樹氷高原駅轉乘。主線只看樹冰，不是滑雪日。票價為現行參考（公式冬季案内，查閱 2026-11-25），2027年當日未公布，出發前再對。
          </p>
          <div className="day-guide-compare">
            <article>
              <h4 className="day-guide-subheading">只看樹冰（主線）</h4>
              <ul className="day-guide-list">
                <li>買地蔵山頂駅往復觀光票（公式：4 區間，大人往復 4,400 日圓）</li>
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
      <DaySchedule
        alternatives={
          <AlternativeSlots
            supplements={[
              {
                label: "早上",
                children: (
                  <>
                    <AlternativeActivity kind="trip" id="juhyo-morning-weather-stop" tabLabel="吹雪改温泉街／市區" title="纜車或巴士吹雪停駛">
                      <ConditionCards
                        items={[
                          {
                            id: "both-closed",
                            if: "出發前官方兩段纜車都顯示停駛",
                            then: (
                              <>
                                當日不上山。不要抵達後才在山麓駅等重開（不保證恢復）。出發前對{" "}
                                <TextLink href={refs.ropewayGuide.href}>運行</TextLink>。兩段纜車可分開停駛。
                              </>
                            ),
                          },
                          {
                            id: "z90-stopped",
                            if: "已到山形駅前而 Z90 停駛",
                            then: "原路乘高速巴士回仙台。平日回程班次見下午／晚上時間軸。",
                          },
                          {
                            id: "summit-closed",
                            if: "山麓線有開、山頂線停駛",
                            then: "最多到樹氷高原駅。那裡不是地蔵山頂的樹冰原。不要走路去山頂。",
                          },
                          {
                            id: "arrived-onsen",
                            if: "兩段都停、人已到山麓／温泉街",
                            then: (
                              <>
                                不到樹冰。勿從山麓駅走路上去。改在蔵王温泉街吃飯或泡湯，乘 
                                <TextLink href={refs.c2.href}>C2</TextLink> 回山形。若剛到巴士總站，11:20
                                較緊，較穩 12:20 或 13:20。C2 平日蔵王温泉バスターミナル開：7:00、7:45、8:40、9:40、10:20、11:20、12:20、13:20、14:20、15:20、16:20、17:20、18:40、19:50（末班）。現行平日表，出發前再對。
                              </>
                            ),
                          },
                          {
                            id: "poor-visibility",
                            if: "纜車有開但吹雪或濃霧",
                            then: "可能看不到樹冰。山頂展望台也可能關閉。不保證當日再恢復。山麓線上行最終 16:00。",
                          },
                          {
                            id: "no-substitute",
                            if: "纜車停駛或看不到樹冰",
                            then: "不要改用宮城澄川雪上車「樹冰幻想回廊」或蔵王中央ロープウェイ代替。",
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
                price: "片道 1,100 日圓",
                detail: (
                  <TimeList
                    selectable
                    listId="juhyo:main:highway-to-yamagata"
                    defaultSelectedId="06:10"
                    intro="現行平日表，趕 7:40 Z90（出發前再對 2027年1月）："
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
                detail: (
                  <TimeList
                    selectable
                    listId="juhyo:main:z90-to-zao"
                    defaultSelectedId="07:40"
                    intro="現行平日表，山形駅前 1 番開，到蔵王温泉バスターミナル（出發前再對 2027年1月）："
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
                    note="定員制，滿員可在山形駅前改的士上山（縣官方寫約 7,000 日圓，出發前再對）。不是由仙台酒店走路可到。更晚的 Z90 趕不上山麓上行 16:00。"
                  />
                ),
                link: { href: refs.mapsYamagataBus1.href, label: "Google 地圖：山形駅前 1番" },
              },
                {
                title: "步行至纜車山麓駅，上地藏山頂",
                description: "山麓線 8:30–17:00，上行最終山麓 16:00",
                price: "地藏山頂往復大人 4,400 日圓",
                detail: (
                  <TimeList
                    times={[
                      "由バスターミナル步行約 10–15 分至蔵王ロープウェイ山麓駅",
                      "去地蔵山頂駅，在樹氷高原駅轉乘；不用宮城澄川代替",
                      "優先乘車只適用山麓線上り，山頂線與回程仍可能要排隊",
                      "地蔵山頂駅往復大人 4,400 日圓為現行參考（查閱 2026-11-25），出發前再對",
                      "樹氷高原駅往復 2,200 日圓，不到山頂才考慮",
                      "山頂線 8:45–16:45",
                      "不要走到蔵王中央ロープウェイ温泉駅",
                    ]}
                  />
                ),
                link: { href: refs.mapsZaoWalk.href, label: "Google 地圖：巴士總站步行至山麓駅" },
              },
                ],
              },
              {
                label: "下午",
                items: [
                {
                title: "在山頂，傍晚前下山",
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
                      "官方山麓駅賣店，賣山形伴手禮與纜車原創商品",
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
                    intro="現行平日表，蔵王温泉バスターミナル開，到山形駅前（出發前再對 2027年1月）："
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
                price: "片道 1,100 日圓",
                detail: (
                  <TimeList
                    selectable
                    listId="juhyo:main:highway-to-sendai"
                    defaultSelectedId="17:18"
                    intro="現行平日表，山形駅前 1 番開，到仙台駅前（出發前再對 2027年1月）："
                    times={[
                      { id: "17:18", label: "17:18 開、18:26 到（接 16:20 C2）" },
                      { id: "18:18", label: "18:18 開、19:26 到（接 17:20 C2）" },
                      { id: "19:33", label: "19:33 開、20:41 到（接 18:40 C2，較緊）" },
                      { id: "19:48", label: "19:48 開、20:56 到（接 18:40 C2，較穩）" },
                      { id: "20:58", label: "20:58 開、22:06 到（接 19:50 C2）" },
                      { id: "21:33", label: "21:33 開、22:41 到（末班）" },
                    ]}
                    note="走西口回酒店。仙台東口冬季直達巴士 2026-27 季尚未公布，不能當可訂。"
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
                        <TimeList
                          times={[
                            "由酒店走西口約 5–8 分（估算，含 5F）；官方 JR仙台駅徒歩 1 分",
                            "1/13 星期三平日，15:00–19:00 可致電預約 022-723-1877",
                            "樹冰異日較疲，選近路；味太助 LO 20:30 這天較緊",
                            "官方未標價，出發前再對",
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
          <p className="day-guide-lede">公式提醒可低於零下 10℃，須防寒。只寫品名，不是購物清單。查閱 2026-11-25。</p>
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
          <p className="day-guide-lede">備註：四人行程不是滑雪日。若另滑才另備雪褲、雪靴、護目鏡、頭盔與雪具，並另買當日リフト券。</p>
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
        ]}
      />
    </DayPanel>
  );
}

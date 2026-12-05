import { ConfirmableStatus } from "../components/ConfirmableStatus";
import { AlternativeActivity, AlternativeSlots, DaySchedule } from "../components/Alternatives";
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
import { foodPhotos } from "../data/foodPhotos";
import { supportPhotos } from "../data/supportPhotos";

const day = days[4];

export function DontoDay() {
  return (
    <DayPanel day={day}>
      <DaySchedule
        alternatives={
          <AlternativeSlots
            mainTabLabels={{ 下午: "松島伴手禮" }}
            mainTabDetails={{ 下午: "阿部蒲鉾店、ずんだ茶寮、仙台駅" }}
            mainTabImages={{ 下午: supportPhotos.matsushimaKaigan }}
            mainExtras={{
              早上: <ConfirmableStatus id="koha-open" />,
              晚上: <ConfirmableStatus id="donto-traffic" />,
            }}
            supplements={[
              {
                label: "下午",
                children: (
                  <>
                    <AlternativeActivity kind="trip" id="donto-afternoon-matsushima-walk" tabLabel="松島散步" tabDetail="五大堂、瑞巌寺、福浦橋" tabImage={supportPhotos.matsushimaGodaido} title="松島海岸步行：五大堂、瑞巌寺、福浦橋">
                    <Timeline
                      items={[
                        {
                          title: "從松島海岸駅開始走",
                          description: "午後；或こうは當日沒開時改走這段",
                          detail: (
                            <TimeList
                              times={[
                                "已在松島海岸駅前。こうは須出發前致電確認（022-353-3588 二號店）；不定休，賣完可早關",
                              ]}
                            />
                          ),
                          link: { href: refs.mapsMatsushimaKaigan.href, label: "Google 地圖：松島海岸駅" },
                        },
                        {
                          title: "五大堂",
                          image: supportPhotos.matsushimaGodaido,
                          description: "徒歩約 8 分",
                          detail: (
                            <TimeList
                              times={[
                                "松島海岸駅徒歩約 8 分",
                                "入場費用出發前再對",
                              ]}
                            />
                          ),
                          link: { href: refs.mapsGodaido.href, label: "Google 地圖：松島海岸駅步行至五大堂" },
                        },
                        {
                          title: "瑞巌寺",
                          description: "1 月 8:30–15:30",
                          mustPay: mustPayItem("donto", "main", "瑞巌寺（大人）"),
                          detail: (
                            <>
                              <TimeNotice
                                items={[
                                  { time: "15:00", role: "最終受付", note: "閉門前 30 分，即 1 月 15:00" },
                                ]}
                              />
                              <TimeList
                                times={[
                                  "拝観所要約 30–40 分",
                                  "JR松島海岸駅より徒歩10分",
                                  "小孩（中小）500 日圓",
                                ]}
                              />
                            </>
                          ),
                          link: { href: refs.mapsZuiganji.href, label: "Google 地圖：松島海岸駅步行至瑞巌寺" },
                        },
                        {
                          title: "福浦橋",
                          description: "11 月–3 月 8:30–16:30",
                          mustPay: mustPayItem("donto", "main", "福浦橋通行（大人）"),
                          detail: (
                            <TimeList
                              times={[
                                "步行分鐘出發前再對",
                              ]}
                            />
                          ),
                          link: { href: refs.mapsFukuura.href, label: "Google 地圖：松島海岸駅步行至福浦橋" },
                        },
                        {
                          kind: "transport",
                          title: "仙石線回仙台，走あおば通出口回酒店",
                          description: "午後；建議 14:32 或 14:53 開",
                          detail: (
                            <TimeList
                              times={[
                                "松島海岸駅乘仙石線普通、あおば通方面（仙台是前一站）",
                                "現行平日午後約 20 分一班；車上約 37–38 分到仙台駅，再約 2–3 分到あおば通",
                                "要趕 16:20–16:40 酒店出發：14:32 開、15:09 到仙台、15:12 到あおば通；14:53 開、15:31 到仙台。15:10 開、15:48 到仙台則休息偏緊",
                                "在あおば通出口 1 出，步行約 1 分回酒店；回酒店後再出發趕松焚祭傍晚場次",
                                "現行平日末班 22:41 開、23:19 到仙台、23:21 到あおば通；此午後回程不必用末班。2027 時刻出發前再對（現行參考：JR東日本 2612 表）",
                              ]}
                            />
                          ),
                          link: { href: refs.mapsHotelMatsushima.href, label: "Google 地圖：酒店至松島海岸駅" },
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
                title: "酒店出發，乘仙石線至松島海岸",
                description: "11:30 前到；約 40 分",
                mustPay: mustPayItem("donto", "main", "仙石線來回（仙台↔松島海岸）"),
                detail: (
                  <TimeList
                    times={[
                      <span key="aoba">
                        從 <TextLink href={refs.mapsHotelAoba.href}>あおば通出口 1</TextLink> 入站較近（酒店徒歩約 1 分）
                      </span>,
                      <span key="kaigan">
                        趕 11:30 前到 <TextLink href={refs.mapsMatsushimaKaigan.href}>松島海岸駅</TextLink>
                      </span>,
                      <TextLink key="matsushima-route" href={refs.mapsHotelMatsushima.href}>公共交通路線</TextLink>,
                    ]}
                  />
                ),
                link: { href: refs.mapsHotelAoba.href, label: "Google 地圖：酒店步行至あおば通駅" },
              },
                {
                title: "かき松島こうは吃蠔",
                description: "約 11:30 起",
                detail: (
                  <>
                    <TimeNotice
                      items={[
                        { time: "11:30–16:00", role: "營業", note: "晝約此時段；不定休，賣完可早關" },
                      ]}
                    />
                    <TimeList
                      times={[
                        "站前徒步即到",
                        "出發前致電確認當日有開（022-353-3588 二號店）",
                        "可點生蠔、烤蠔",
                        "吃完後可順路看一下海岸",
                      ]}
                    />
                  </>
                ),
                image: foodPhotos.yakiGaki,
                link: { href: refs.mapsKoha.href, label: "Google 地圖：かき松島こうは" },
              },
                ],
              },
              {
                label: "下午",
                items: [
                {
                title: "阿部蒲鉾店 松島寺町店",
                description: "吃蠔後，順路",
                price: "手焼き 1枚 400 日圓（稅込）",
                detail: (
                  <>
                    <TimeNotice
                      items={[
                        { time: "9:00–18:00", role: "營業", note: "松島觀光協會營業時間" },
                        { time: "閉店約 30 分前", role: "手焼き", note: "約 10 分，予約不要" },
                      ]}
                    />
                    <TimeList
                      times={[
                        "せんだい旅日和：松島海岸駅徒歩約 3 分",
                        "時間緊則略過，改在駅 2F ずんだ茶寮",
                      ]}
                    />
                    <ShareLinks links={[{ href: refs.abeMatsushimaReview.href, label: refs.abeMatsushimaReview.title }]} />
                  </>
                ),
                image: foodPhotos.sasaKamaboko,
                link: { href: refs.mapsAbeMatsushima.href, label: "Google 地圖：阿部蒲鉾店 松島寺町店" },
              },
                {
                title: "ずんだ茶寮 松島海岸駅店",
                description: "回程上車前",
                detail: (
                  <>
                    <TimeNotice
                      items={[
                        { time: "10:00–17:00", role: "營業" },
                        { time: "16:30", role: "LO", note: "喫茶 LO" },
                      ]}
                    />
                    <TimeList
                      times={[
                        "在松島海岸駅 2F",
                        "價格出發前再對",
                      ]}
                    />
                  </>
                ),
                image: foodPhotos.zundaMochi,
                link: { href: refs.mapsZundaMatsushima.href, label: "Google 地圖：ずんだ茶寮 松島海岸駅店" },
              },
                {
                kind: "transport",
                title: "仙石線回仙台",
                description: "午後；建議 14:32 或 14:53 開",
                detail: (
                  <TimeList
                    times={[
                      "松島海岸駅乘仙石線普通、あおば通方面（仙台是前一站）",
                      "現行平日午後約 20 分一班；車上約 37–38 分到仙台駅，再約 2–3 分到あおば通",
                      "要趕 16:20–16:40 酒店出發：14:32 開、15:09 到仙台；14:53 開、15:31 到。15:10 開、15:48 到則只夠買伴手禮，休息偏緊",
                      "先買盒裝伴手禮在仙台駅下車，再走西口徒歩約 3 分回酒店；或坐到あおば通、出口 1 徒歩約 1 分",
                      "回酒店後再出發趕松焚祭傍晚場次",
                      "現行平日末班 22:41 開、23:19 到仙台、23:21 到あおば通；此午後回程不必用末班。2027 時刻出發前再對（現行參考：JR東日本 2612 表）",
                    ]}
                  />
                ),
                link: { href: refs.mapsHotelMatsushima.href, label: "Google 地圖：酒店至松島海岸駅" },
              },
                {
                title: "仙台駅盒裝伴手禮",
                description: "回到仙台後，出發趕松焚祭前",
                detail: (
                  <>
                    <TimeNotice
                      items={[
                        { time: "8:00–21:00", role: "營業", note: "喜久福：喜久水庵 2F北側" },
                        { time: "8:00–21:00", role: "營業", note: "萩の月：菓匠三全 おみやげ処せんだい1號店 2F" },
                      ]}
                    />
                    <TimeList
                      times={[
                        "酒店西口徒歩約 3 分入站",
                        "松焚祭會開到夜間，不要把盒裝留到祭後才買",
                      ]}
                    />
                    <ShareLinks
                      links={[
                        { href: refs.kikufukuReview.href, label: refs.kikufukuReview.title },
                        { href: refs.hagiNoTsukiReview.href, label: refs.hagiNoTsukiReview.title },
                      ]}
                    />
                  </>
                ),
                image: foodPhotos.daifuku,
                link: { href: refs.mapsKikufukuSendai.href, label: "Google 地圖：喜久水庵 仙台駅" },
              },
                ],
              },
              {
                label: "晚上",
                items: [
                {
                kind: "transport",
                title: "酒店出發，步行至西口巴士池",
                description: "16:20–16:40 出門（估算；趕 18:00 後到）",
                detail: "步行約 5–8 分。不要由酒店走路去（約 4.7 公里）；乘巴士",
                link: { href: refs.mapsHotelWestBusPool.href, label: "Google 地圖：酒店步行至西口巴士池" },
              },
                {
                kind: "transport",
                title: "乘巴士至龍宝寺入口",
                description: "平時約 20–25 分",
                detail: (
                  <TimeList
                    times={[
                      "平時由西口巴士池 13・14 番乘仙台市營巴士（現行參考，出發前再對）",
                      "臨時便與站位 2027 年未公布",
                      "規制時段預留 60–90 分",
                    ]}
                  />
                ),
                link: { href: refs.mapsRyuoji.href, label: "Google 地圖：龍宝寺入口" },
              },
                {
                kind: "transport",
                title: "步行至大崎八幡宮",
                description: "約 8–10 分",
                link: { href: refs.mapsOsakiHachimangu.href, label: "Google 地圖：大崎八幡宮" },
              },
                {
                title: "大崎八幡宮松焚祭",
                image: supportPhotos.dontosai,
                description: "18:00 後到達（建議）",
                price: "參觀免費",
                detail: (
                  <>
                    <TimeNotice
                      lead="2027 時刻未公布，以下按 2026 模式"
                      items={[
                        { time: "9:00–21:00", role: "受付", note: "御祈願受付" },
                        { time: "夕方／日沒頃", role: "點火", note: "2026 報道約 17:00 點火；2027 未公布" },
                        { time: "18:00 後", role: "建議到達", note: "點火後到；裸参り盡量此時段到" },
                        { time: "15 日未明", role: "開至", note: "火可燃至此時；不要把 15 日早晨當正場" },
                      ]}
                    />
                    <TimeList
                      times={[
                        "裸参り須事前向神社申請，旅客不要當日臨時加入",
                      ]}
                    />
                  </>
                ),
              },
                {
                kind: "transport",
                title: "回酒店",
                description: "祭後；現行平日末班約 21:52–21:59",
                detail: (
                  <TimeList
                    times={[
                      "龍宝寺入口乘仙台市營巴士往仙台駅：S831–S866（県庁市役所経由）、S870–S880（晩翠通経由）",
                      "現行平日夜間仍有班，約 10–20 分一班至 20 時前後，其後較疏，末班約 21:52–21:59（2026-04-01 改正）",
                      "2027 祭當日臨時便尚未公布；出發前再對",
                    ]}
                  />
                ),
                link: { href: refs.mapsRyuoji.href, label: "Google 地圖：龍宝寺入口" },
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
                id: "donto-koha",
                kind: "restaurant",
                periods: ["早上"],
                item: "生蠔／烤蠔",
                image: foodPhotos.yakiGaki,
                shop: { href: refs.mapsKoha.href, label: "かき松島こうは 松島海岸駅前店" },
                walk: "站前徒步即到",
                hours: "晝約 11:30–16:00；不定休，賣完可早關",
                when: "出發前致電確認當日有開（022-353-3588 二號店）。",
                share: [{ href: refs.koha.href, label: refs.koha.title }],
              },
              {
                id: "donto-zunda-shake",
                kind: "goods",
                periods: ["下午"],
                item: "ずんだシェイク",
                image: foodPhotos.zundaMochi,
                shop: { href: refs.mapsZundaMatsushima.href, label: "ずんだ茶寮 松島海岸駅店" },
                walk: "在松島海岸駅 2F",
                hours: "10:00–17:00，喫茶 LO 16:30",
                price: "價格出發前再對",
              },
              {
                id: "donto-sasa",
                kind: "goods",
                periods: ["下午"],
                item: "手焼き笹かま／現成笹かま",
                image: foodPhotos.sasaKamaboko,
                shop: { href: refs.mapsAbeMatsushima.href, label: "阿部蒲鉾店 松島寺町店" },
                walk: "せんだい旅日和：松島海岸駅徒步約 3 分",
                hours: "9:00–18:00（松島觀光協會）；手焼き至閉店約 30 分前",
                price: "手焼き 1枚 400 日圓（稅込）",
                when: "時間緊則略過。",
                share: [{ href: refs.abeMatsushimaReview.href, label: refs.abeMatsushimaReview.title }],
              },
              {
                id: "donto-kiku-hagi",
                kind: "goods",
                periods: ["下午"],
                item: "喜久福／萩の月",
                image: foodPhotos.daifuku,
                shop: { href: refs.mapsKikufukuSendai.href, label: "喜久水庵 仙台駅2F北側" },
                walk: "回仙台後，酒店西口徒歩約 3 分入站",
                hours: "喜久水庵、菓匠三全 おみやげ処せんだい1號店均 8:00–21:00",
                price: "萩の月通販 6個入 1,590 日圓、8個入 2,120 日圓；店頭價出發前再對",
                when: "出發趕松焚祭前買齊；這是仙台盒裝伴手禮的最後機會。",
                share: [
                  { href: refs.kikufukuReview.href, label: refs.kikufukuReview.title },
                  { href: refs.hagiNoTsukiReview.href, label: refs.hagiNoTsukiReview.title },
                ],
              },
            ]}
          />
        }
      />
      <SourceList
        links={[
          refs.koha,
          refs.matsutaki,
          refs.matutaki,
          refs.shrineTraffic,
          refs.sendaiBusRyuoji,
          refs.mapsHotelAoba,
          refs.mapsKoha,
          refs.mapsHotelMatsushima,
          refs.mapsMatsushimaKaigan,
          refs.jrMatsushimaKaiganUpWd,
          refs.mapsHotelWestBusPool,
          refs.mapsRyuoji,
          refs.mapsOsakiHachimangu,
          refs.zuiganjiGuide,
          refs.godaidoTown,
          refs.fukuuraTown,
          refs.mapsGodaido,
          refs.mapsZuiganji,
          refs.mapsFukuura,
          refs.zundaSaryo,
          refs.mapsZundaMatsushima,
          refs.abeStore,
          refs.abeMatsushimaSentabi,
          refs.matsushimaAbeKanko,
          refs.mapsAbeMatsushima,
          refs.kikufukuLivit,
          refs.mapsKikufukuSendai,
          refs.sanzenStores,
          refs.hagiNoTsukiShop,
          refs.mapsSanzenOmayage1,
          refs.abeMatsushimaReview,
          refs.kikufukuReview,
          refs.hagiNoTsukiReview,
        ]}
      />
    </DayPanel>
  );
}

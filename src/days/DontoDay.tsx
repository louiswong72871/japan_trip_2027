import { ConfirmableStatus } from "../components/ConfirmableStatus";
import { AlternativeActivity, AlternativeSlots, DaySchedule } from "../components/Alternatives";
import { MustBuy } from "../components/MustBuy";
import { DayPanel } from "../components/DayPanel";
import { DayMustPay } from "../components/DayMustPay";
import { ShareLinks } from "../components/ShareLinks";
import { SourceList } from "../components/SourceList";
import { TextLink } from "../components/TextLink";
import { TimeList } from "../components/TimeList";
import { Timeline, TimelinePeriods } from "../components/Timeline";
import { days } from "../data/pages";
import { refs } from "../data/refs";
import { foodPhotos } from "../data/foodPhotos";
import { supportPhotos } from "../data/supportPhotos";

const day = days[4];

export function DontoDay() {
  return (
    <DayPanel day={day}>
      <DayMustPay dayId="donto" />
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
                                "不要由仙台酒店走路來",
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
                          price: "大人 1,000 日圓",
                          detail: (
                            <TimeList
                              times={[
                                "最終受付為閉門前 30 分，即 1 月 15:00",
                                "拝観所要約 30–40 分",
                                "JR松島海岸駅より徒歩10分",
                                "小孩（中小）500 日圓",
                              ]}
                            />
                          ),
                          link: { href: refs.mapsZuiganji.href, label: "Google 地圖：松島海岸駅步行至瑞巌寺" },
                        },
                        {
                          title: "福浦橋",
                          description: "11 月–3 月 8:30–16:30",
                          price: "通行大人 300 日圓；高、中、小學生 100 日圓",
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
                          description: "午後",
                          price: "片道 440 日圓",
                          detail: "回酒店後再出發趕松焚祭傍晚場次。",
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
                price: "片道 440 日圓",
                detail: (
                  <TimeList
                    times={[
                      <span key="aoba">
                        從 <TextLink href={refs.mapsHotelAoba.href}>あおば通出口 1</TextLink> 入站較近（酒店徒歩約 1 分）
                      </span>,
                      <span key="kaigan">
                        趕 11:30 前到 <TextLink href={refs.mapsMatsushimaKaigan.href}>松島海岸駅</TextLink>
                      </span>,
                      "不要由酒店走路去",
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
                  <TimeList
                    times={[
                      "站前徒步即到",
                      "晝約 11:30–16:00；不定休，賣完可早關",
                      "出發前致電確認當日有開（022-353-3588 二號店）",
                      "可點生蠔、烤蠔",
                      "吃完後可順路看一下海岸",
                    ]}
                  />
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
                    <TimeList
                      times={[
                        "せんだい旅日和：松島海岸駅徒歩約 3 分",
                        "松島觀光協會營業時間 9:00–18:00",
                        "手焼き約 10 分，予約不要，閉店約 30 分前為止",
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
                  <TimeList
                    times={[
                      "在松島海岸駅 2F",
                      "10:00–17:00，喫茶 LO 16:30",
                      "價格出發前再對",
                    ]}
                  />
                ),
                image: foodPhotos.zundaMochi,
                link: { href: refs.mapsZundaMatsushima.href, label: "Google 地圖：ずんだ茶寮 松島海岸駅店" },
              },
                {
                title: "仙石線回仙台",
                description: "午後",
                price: "片道 440 日圓",
                detail: "回仙台後，先在駅店補盒裝伴手禮，再回酒店休息，隨後出發趕松焚祭傍晚場次。",
              },
                {
                title: "仙台駅盒裝伴手禮",
                description: "回到仙台後，出發趕松焚祭前",
                detail: (
                  <>
                    <TimeList
                      times={[
                        "酒店西口徒歩約 3 分入站",
                        "喜久福：喜久水庵 2F北側，8:00–21:00",
                        "萩の月：菓匠三全 おみやげ処せんだい1號店 2F，8:00–21:00",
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
                title: "大崎八幡宮松焚祭",
                image: supportPhotos.dontosai,
                description: "傍晚至夜間",
                price: "參觀免費",
                detail: (
                  <TimeList
                    intro="2027 時刻未公布，以下按 2026 模式"
                    times={[
                      "不要由酒店走路去（約 4.7 公里）；乘巴士",
                      <span key="west-bus">
                        酒店步行約 5–8 分到 <TextLink href={refs.mapsHotelWestBusPool.href}>西口巴士池</TextLink>
                      </span>,
                      <span key="ryuoji">
                        平時約 20–25 分到 <TextLink href={refs.mapsRyuoji.href}>龍宝寺入口</TextLink>
                      </span>,
                      <span key="hachimangu">
                        再步行約 8–10 分至 <TextLink href={refs.mapsOsakiHachimangu.href}>大崎八幡宮</TextLink>
                      </span>,
                      "臨時便與站位 2027 年未公布",
                      "規制時段預留 60–90 分",
                      "御祈願受付 9:00–21:00",
                      "御神火：神社寫夕方 5 時頃或日沒頃，2026 年報道約 17:00 點火",
                      "裸参り盡量 18:00 後到，16:00–19:00 最擠",
                      "火可燃至 15 日未明；觀賞高峰在 14 日傍晚至夜間，不要把 15 日早晨當正場",
                      "裸参り須事前向神社申請，旅客不要當日臨時加入",
                      "不要主要靠夜路步行",
                    ]}
                  />
                ),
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
          refs.mapsHotelAoba,
          refs.mapsKoha,
          refs.mapsHotelMatsushima,
          refs.mapsMatsushimaKaigan,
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

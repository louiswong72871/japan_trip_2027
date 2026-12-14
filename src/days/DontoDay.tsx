import { AlternativeActivity, AlternativeSlots, DaySchedule } from "../components/Alternatives";
import { MustBuy, SignatureFood } from "../components/MustBuy";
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
import { foodPlaces } from "../data/foodPlaces";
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
            supplements={[
              {
                label: "早上",
                children: (
                  <AlternativeActivity
                    kind="trip"
                    id="donto-morning-asaichi"
                    tabLabel="朝市短停"
                    tabDetail="西口・約 8:00 後"
                    title="出發前短停仙台朝市，再去松島蠔"
                  >
                    <Timeline
                      items={[
                        {
                          kind: "transport",
                          title: "酒店出發，步行至仙台朝市",
                          description: "約 8:00 後到",
                          detail: (
                            <TimeList
                              times={[
                                "酒店西口徒歩約 5 分至仙台朝市（估算，含 5F）",
                                "朝市約 8:00 開；1/14（木）有開",
                              ]}
                            />
                          ),
                          link: { href: refs.mapsHotelAsaichi.href, label: "Google 地圖：酒店步行至仙台朝市" },
                        },
                        {
                          title: "仙台朝市短停",
                          description: "逛約 30–45 分；免費入場",
                          detail: (
                            <TimeList
                              times={[
                                "約 8:00–18:00（店各異）",
                                "想買／想食再現場決定",
                              ]}
                            />
                          ),
                          link: { href: refs.mapsAsaichi.href, label: "Google 地圖：仙台朝市" },
                        },
                        {
                          kind: "transport",
                          title: "回あおば通駅，乘仙石線至松島海岸",
                          description: "11:30 前到；最遲あおば通 10:48 開",
                          mustPay: mustPayItem("donto", "main", "仙石線來回（仙台↔松島海岸）"),
                          detail: (
                            <>
                              <TimeNotice
                                items={[
                                  { time: "10:48", role: "最遲上車", note: "あおば通開、11:29 到松島海岸；下一班到松島海岸 11:49 到，趕不上 11:30" },
                                ]}
                              />
                              <TimeList
                                times={[
                                  "朝市步行回あおば通駅（估算約 5 分）",
                                  "あおば通乘仙石線普通、松島海岸・石巻方面",
                                  "現行平日あおば通開、松島海岸到：08:14→08:55、08:58→09:39、09:28→10:10、09:56→10:37、10:08→10:49、10:28→11:08、10:48→11:29",
                                  "只乘往松島海岸、高城町或石巻的班次；往東塩釜、多賀城的班次不到松島海岸",
                                  "2027 時刻出發前再對（JR東日本 2612 表）",
                                ]}
                              />
                            </>
                          ),
                          link: { href: refs.jrAobaSensekiDownWd.href, label: "あおば通駅 仙石線 松島海岸・石巻方面 平日時刻表" },
                        },
                        {
                          title: "かき松島こうは吃生蠔／烤蠔",
                          description: "約 11:30 起；要在賣完／閉店前",
                          detail: (
                            <>
                              <SignatureFood
                                name="生蠔／烤蠔" action="要點"
                                image={foodPhotos.yakiGaki}
                                address={foodPlaces.koha.address}
                                mapsHref={foodPlaces.koha.mapsHref}
                              />
                              <TimeNotice
                                items={[
                                  { time: "16:00 前", role: "要吃完", note: "晝約至此時；不定休，賣完可早關" },
                                ]}
                              />
                              <TimeList
                                times={[
                                  "站前徒步即到",
                                  "出發前致電確認當日有開（022-353-3588 二號店）",
                                ]}
                              />
                            </>
                          ),
                          link: { href: refs.mapsKoha.href, label: "Google 地圖：かき松島こうは" },
                        },
                      ]}
                      idScope="donto:早上:朝市短停"
                    />
                  </AlternativeActivity>
                ),
              },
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
                                "冬天寺院／景點多約 15:30 關",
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
                                "現行平日末班 22:41 開、23:19 到仙台、23:21 到あおば通；此午後回程不必用末班。2027 時刻出發前再對（JR東日本 2612 表）",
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
                title: "かき松島こうは吃生蠔／烤蠔",
                description: "約 11:30 起；要在賣完／閉店前",
                detail: (
                  <>
                    <SignatureFood
                      name="生蠔／烤蠔" action="要點"
                      image={foodPhotos.yakiGaki}
                      address={foodPlaces.koha.address}
                      mapsHref={foodPlaces.koha.mapsHref}
                    />
                    <TimeNotice
                      items={[
                        { time: "16:00 前", role: "要吃完", note: "晝約至此時；不定休，賣完可早關" },
                      ]}
                    />
                    <TimeList
                      times={[
                        "站前徒步即到",
                        "出發前致電確認當日有開（022-353-3588 二號店）",
                        "可點生蠔、烤蠔",
                        "吃蠔可能用掉大半個早上，留時間給伴手禮／回程",
                        "吃完後可順路看一下海岸",
                      ]}
                    />
                  </>
                ),
                link: { href: refs.mapsKoha.href, label: "Google 地圖：かき松島こうは" },
              },
                ],
              },
              {
                label: "下午",
                items: [
                {
                title: "阿部蒲鉾店買手焼き笹かま／現成笹かま",
                description: "吃蠔後，順路；要在閉店約 30 分前",
                price: "手焼き ¥400",
                detail: (
                  <>
                    <SignatureFood
                      name="手焼き笹かま／現成笹かま" action="要點"
                      image={foodPhotos.sasaKamaboko}
                      address={foodPlaces.abeMatsushima.address}
                      mapsHref={foodPlaces.abeMatsushima.mapsHref}
                      price="手焼き ¥400"
                    />
                    <TimeNotice
                      items={[
                        { time: "閉店約 30 分前", role: "手焼き受付", note: "約 10 分，予約不要" },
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
                link: { href: refs.mapsAbeMatsushima.href, label: "Google 地圖：阿部蒲鉾店 松島寺町店" },
              },
                {
                title: "ずんだ茶寮喝ずんだシェイク（松島海岸駅）",
                description: "回程上車前；要在 16:30 前（喫茶 LO）",
                detail: (
                  <>
                    <SignatureFood
                      name="ずんだシェイク" action="要點"
                      image={foodPhotos.zundaMochi}
                      address={foodPlaces.zundaMatsushima.address}
                      mapsHref={foodPlaces.zundaMatsushima.mapsHref}
                      price="S ¥420／T ¥530"
                    />
                    <TimeNotice
                      items={[
                        { time: "16:30 前", role: "要點完", note: "喫茶 LO；店約開至 17:00" },
                      ]}
                    />
                    <TimeList
                      times={[
                        "在松島海岸駅 2F",
                        "售價出發前再對",
                      ]}
                    />
                  </>
                ),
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
                      "現行平日末班 22:41 開、23:19 到仙台、23:21 到あおば通；此午後回程不必用末班。2027 時刻出發前再對（JR東日本 2612 表）",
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
                        { time: "趕松焚祭前", role: "要買完", note: "喜久福：喜久水庵 2F北側；萩の月：菓匠三全 おみやげ処せんだい1號店 2F" },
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
                      "平時由西口巴士池 13・14 番乘仙台市營巴士（出發前再對）",
                      "當日交通規制，用大眾交通",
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
                        <>
                          2027 時刻與臨時交通出發前再對
                          <TextLink href={refs.matsutaki.href}>松焚祭</TextLink>
                        </>,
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
                order: "要點",
                image: foodPhotos.yakiGaki,
                shop: { href: foodPlaces.koha.mapsHref, label: "かき松島こうは 松島海岸駅前店" },
                address: foodPlaces.koha.address,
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
                order: "要點",
                image: foodPhotos.zundaMochi,
                shop: { href: foodPlaces.zundaMatsushima.mapsHref, label: "ずんだ茶寮 松島海岸駅店" },
                address: foodPlaces.zundaMatsushima.address,
                walk: "在松島海岸駅 2F",
                hours: "10:00–17:00，喫茶 LO 16:30",
                price: "S ¥420／T ¥530",
              },
              {
                id: "donto-sasa",
                kind: "goods",
                periods: ["下午"],
                item: "手焼き笹かま／現成笹かま",
                order: "要點",
                image: foodPhotos.sasaKamaboko,
                shop: { href: foodPlaces.abeMatsushima.mapsHref, label: "阿部蒲鉾店 松島寺町店" },
                address: foodPlaces.abeMatsushima.address,
                walk: "せんだい旅日和：松島海岸駅徒步約 3 分",
                hours: "9:00–18:00（松島觀光協會）；手焼き至閉店約 30 分前",
                price: "手焼き ¥400",
                when: "時間緊則略過。",
                share: [{ href: refs.abeMatsushimaReview.href, label: refs.abeMatsushimaReview.title }],
              },
              {
                id: "donto-kiku-hagi",
                kind: "goods",
                periods: ["下午"],
                item: "喜久福／萩の月",
                order: "要買",
                image: foodPhotos.daifuku,
                shop: { href: foodPlaces.kikufukuSendai.mapsHref, label: "喜久水庵 仙台駅2F北側" },
                address: foodPlaces.kikufukuSendai.address,
                walk: "回仙台後，酒店西口徒歩約 3 分入站",
                hours: "須趕松焚祭出發前買完；兩店現行至 21:00",
                price: "通販 6個 ¥1,590／8個 ¥2,120；店頭價出發前再對",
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
          refs.asaichiOfficial,
          refs.asaichiClosedJan2027,
          refs.mapsHotelAsaichi,
          refs.mapsAsaichi,
          refs.jrAobaSensekiDownWd,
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

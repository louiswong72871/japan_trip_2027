import type { TimelineEntry } from "../components/Timeline";
import { AlternativeActivity, AlternativeSlots, DaySchedule } from "../components/Alternatives";
import { MustBuy, RestaurantCardBody, SignatureFood } from "../components/MustBuy";
import { DayPanel } from "../components/DayPanel";
import { ShareLinks } from "../components/ShareLinks";
import { TextLink } from "../components/TextLink";
import { TimeList } from "../components/TimeList";
import { TimeNotice } from "../components/TimeNotice";
import { Timeline, TimelinePeriods } from "../components/Timeline";
import { mustPayItem } from "../data/dayMustPay";
import { days } from "../data/pages";
import { foodPhotos } from "../data/foodPhotos";
import { foodPlaces } from "../data/foodPlaces";
import { refs } from "../data/refs";
import { supportPhotos } from "../data/supportPhotos";

const day = days[2];

const sendaiReturn: TimelineEntry[] = [
  {
    kind: "transport",
    title: "仙台駅",
    description: "14:32–15:09 · 松島海岸駅乘仙石線普通 · 15 站 · 37 分",
    detail: (
      <TimeList
        times={[
          "松島海岸駅乘仙石線普通、あおば通方面（仙台是前一站）",
          "現行平日午後約 20 分一班；車上約 37–38 分到仙台駅，再約 2–3 分到あおば通",
          "14:53–15:31（+22 分）· 15:10–15:48（+39 分）",
          "現行平日末班 22:41–23:19，あおば通 23:21。",
        ]}
      />
    ),
    link: { href: refs.mapsHotelMatsushima.href, label: "Google 地圖：酒店至松島海岸駅" },
  },
  {
    title: "仙台駅盒裝伴手禮",
    description: "15:09–16:00 · 購物及回酒店約 51 分（14:32 班次）",
    detail: (
      <>
        <TimeNotice
          items={[
            { time: "せり草庵前", role: "要買完", note: "喜久福：喜久水庵 2F北側；萩の月：菓匠三全 おみやげ処せんだい1號店 2F" },
          ]}
        />
        <TimeList
          times={[
            "仙台駅西口步行約 3 分回酒店。",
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
];

const matsuLunch = {
  highlight: true,
  title: "午餐｜松島かき小屋 MATSU",
  foodName: "牡蠣食べ放題",
  description: "11:00 已訂位 · 預計 12:00 離店",
  detail: (
    <SignatureFood name="牡蠣食べ放題" action="要點"
      address={foodPlaces.matsu.address} mapsHref={foodPlaces.matsu.mapsHref}
      price="蒸蠔放題 45 分 ¥3,500／人">
      <TimeList times={[
        "10:37 抵松島海岸駅，步行約 10 分至みちのく伊達政宗歴史館內，約 10:47 到店報到。",
        <>如會遲到，先致電 <a href="tel:+81223544131">022-354-4131</a>。</>,
        <>放題加蠔飯及蠔湯 ¥500，另可選蠔料理定食 ¥2,200。<TextLink href={refs.matsu.href}>餐牌</TextLink></>,
      ]} />
    </SignatureFood>
  ),
};

export function FoxDay() {
  return (
    <DayPanel day={day}>
      <DaySchedule
        alternatives={
          <AlternativeSlots
            mainTabLabels={{ 早上: "松島午餐・吃蠔", 下午: "松島伴手禮" }}
            mainTabDetails={{ 早上: "09:38 出門・仙石線至松島海岸", 下午: "阿部蒲鉾店、ずんだ茶寮" }}
            mainTabImages={{ 下午: supportPhotos.matsushimaKaigan }}
            supplements={[
              {
                label: "早上",
                children: (
                  <AlternativeActivity
                    kind="trip"
                    id="fox-morning-asaichi"
                    tabLabel="朝市短停"
                    tabDetail="08:50 出門・逛 40 分"
                    title="出發前短停仙台朝市，再去松島蠔"
                  >
                    <Timeline
                      items={[
                        {
                          kind: "transport",
                          title: "仙台朝市",
                          description: "08:50–08:55 · 酒店步行約 5 分",
                          detail: (
                            <TimeList
                              times={[
                                "酒店西口徒歩約 5 分至仙台朝市（含 5F）",
                                "朝市約 08:00 開門",
                              ]}
                            />
                          ),
                          link: { href: refs.mapsHotelAsaichi.href, label: "Google 地圖：酒店步行至仙台朝市" },
                        },
                        {
                          highlight: true,
                          title: "仙台朝市短停",
                          description: "08:55–09:35 · 逛 40 分",
                          detail: (
                            <TimeList
                              times={[
                                "約 8:00–18:00（店各異）",
                                "09:35 離開，預留 21 分步行及候車。",
                              ]}
                            />
                          ),
                          link: { href: refs.mapsAsaichi.href, label: "Google 地圖：仙台朝市" },
                        },
                        {
                          kind: "transport",
                          title: "松島海岸駅",
                          description: "09:56–10:37 · あおば通駅乘仙石線普通 · 16 站 · 41 分",
                          mustPay: mustPayItem("fox", "main", "仙石線來回（仙台↔松島海岸）"),
                          detail: (
                            <>
                              <TimeNotice
                                items={[
                                  { time: "10:08", role: "後備", note: "10:49 到站，步行到店約 10:59，僅餘 1 分鐘" },
                                ]}
                              />
                              <TimeList
                                times={[
                                  "朝市步行回あおば通駅（約 5 分）",
                                  "乘高城町行普通車，經仙台、多賀城、陸前浜田。",
                                  "只乘往松島海岸、高城町或石巻的班次；往東塩釜、多賀城的班次不到松島海岸",
                                ]}
                              />
                            </>
                          ),
                          link: { href: refs.jrAobaSensekiDownWd.href, label: "あおば通駅 仙石線 松島海岸・石巻方面 平日時刻表" },
                        },
                        matsuLunch,
                      ]}
                      idScope="fox:早上:朝市短停"
                    />
                  </AlternativeActivity>
                ),
              },
              {
                label: "下午",
                children: (
                  <AlternativeActivity
                    kind="trip"
                    id="fox-afternoon-matsushima-walk"
                    tabLabel="松島散步"
                    tabDetail="五大堂、瑞巌寺、福浦橋"
                    tabImage={supportPhotos.matsushimaGodaido}
                    title="松島散步：五大堂、瑞巌寺、福浦橋"
                  >
                    <Timeline
                      items={[
                        {
                          highlight: true,
                          title: "五大堂",
                          description: "約 12:00 從 MATSU 步行至海邊 · 免費",
                          link: { href: "https://www.google.com/maps/dir/?api=1&origin=松島かき小屋MATSU&destination=松島五大堂&travelmode=walking", label: "Google 地圖：MATSU 至五大堂" },
                        },
                        {
                          highlight: true,
                          title: "瑞巌寺",
                          description: "大人 ¥1,000",
                          mustPay: mustPayItem("fox", "main", "瑞巌寺（大人）"),
                          detail: (
                            <TimeList
                              times={[
                                "JR松島海岸駅より徒歩10分",
                              ]}
                            />
                          ),
                          link: { href: refs.mapsZuiganji.href, label: "Google 地圖：松島海岸駅步行至瑞巌寺" },
                        },
                        {
                          highlight: true,
                          title: "福浦橋",
                          description: "11 月–3 月 8:30–16:30",
                          mustPay: mustPayItem("fox", "main", "福浦橋通行（大人）"),
                          link: { href: refs.mapsFukuura.href, label: "Google 地圖：松島海岸駅步行至福浦橋" },
                        },
                        ...sendaiReturn,
                      ]}
                    />
                  </AlternativeActivity>
                ),
              },
              {
                label: "晚上",
                children: (
                  <>
                    <AlternativeActivity
                      kind="restaurant"
                      id="fox-evening-zenjiro"
                      title="仙台駅西口 · 步行約 2 分"
                      link={{ href: refs.mapsHotelZenjiro.href, label: "Google 地圖：酒店步行至善治郎駅前本店" }}
                    >
                      <RestaurantCardBody
                        name="たんや善治郎 仙台駅前本店"
                        image={foodPhotos.zenjiroGyutan}
                        address={foodPlaces.zenjiroEkimae.address}
                        mapsHref={foodPlaces.zenjiroEkimae.mapsHref}
                        hours="11:00–23:00，LO 22:30"
                        share={[{ href: refs.zenjiroReview.href, label: refs.zenjiroReview.title }]}
                        order="厚切鹽燒牛舌定食"
                      />
                    </AlternativeActivity>
                    <AlternativeActivity
                      kind="restaurant"
                      id="fox-evening-kaku"
                      title="一番町 · 酒店步行約 10–15 分"
                      link={{ href: refs.mapsHotelKakuBrandome.href, label: "Google 地圖：酒店步行至閣 ブランドーム本店" }}
                    >
                      <RestaurantCardBody
                        name="牛たん料理 閣 ブランドーム本店"
                        image={foodPhotos.kakuEntrance}
                        address={foodPlaces.kakuBrandome.address}
                        mapsHref={foodPlaces.kakuBrandome.mapsHref}
                        hours="17:00–22:30，最終入店 22:00"
                        order="たんタタキ"
                        price="¥3,190"
                      >
                        <TimeList
                          times={[
                            "一番町商店街 B1",
                            "平日晚餐可預約 2–5 人；冇預約：整理券 16:00 起",
                            "味太助本店這天定休",
                          ]}
                        />
                      </RestaurantCardBody>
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
                    kind: "transport",
                    title: "松島海岸駅",
                    description: "09:38 酒店出發，步行及候車 18 分。09:56–10:37 · あおば通駅乘仙石線普通 · 16 站 · 41 分",
                    mustPay: mustPayItem("fox", "main", "仙石線來回（仙台↔松島海岸）"),
                    detail: (
                      <TimeList
                        times={[
                          <span key="aoba">
                            從 <TextLink href={refs.mapsHotelAoba.href}>あおば通出口 1</TextLink> 入站較近（酒店徒歩約 1 分）
                          </span>,
                          <span key="kaigan">
                            乘高城町行普通車，經仙台、多賀城、陸前浜田，在 <TextLink href={refs.mapsMatsushimaKaigan.href}>松島海岸駅</TextLink> 下車。
                          </span>,
                          <>備選：<TextLink href={refs.jrAobaSensekiDownWd.href}>10:08 松島海岸行</TextLink>，10:49 到站，步行到店約 10:59，僅餘 1 分鐘。多賀城行不到。</>,
                        ]}
                      />
                    ),
                    link: { href: refs.mapsHotelAoba.href, label: "Google 地圖：酒店步行至あおば通駅" },
                  },
                  matsuLunch,
                ],
              },
              {
                label: "下午",
                items: [
                  {
                    highlight: true,
                    title: "阿部蒲鉾店買手焼き笹かま／現成笹かま",
                    foodName: "手焼き笹かま／現成笹かま",
                    description: "約 12:00 從 MATSU 往松島海岸駅方向步行到店",
                    detail: (
                      <SignatureFood
                        name="手焼き笹かま／現成笹かま" action="要點"
                        image={foodPhotos.sasaKamaboko}
                        address={foodPlaces.abeMatsushima.address}
                        mapsHref={foodPlaces.abeMatsushima.mapsHref}
                        price="手焼き ¥400"
                      >
                        <TimeNotice
                          items={[
                            { time: "閉店約 30 分前", role: "手焼き受付", note: "約 10 分，予約不要" },
                          ]}
                        />
                        <TimeList
                          times={[
                            "松島海岸駅步行約 3 分",
                            "時間緊則略過，改在駅 2F ずんだ茶寮",
                          ]}
                        />
                        <ShareLinks links={[{ href: refs.abeMatsushimaReview.href, label: refs.abeMatsushimaReview.title }]} />
                      </SignatureFood>
                    ),
                    link: { href: refs.mapsAbeMatsushima.href, label: "Google 地圖：阿部蒲鉾店 松島寺町店" },
                  },
                  {
                    highlight: true,
                    guideTime: "16:30 前",
                    title: "ずんだ茶寮喝ずんだシェイク（松島海岸駅）",
                    foodName: "ずんだシェイク",
                    description: "回程上車前到松島海岸駅 2F",
                    detail: (
                      <SignatureFood
                        name="ずんだシェイク" action="要點"
                        image={foodPhotos.zundaMochi}
                        address={foodPlaces.zundaMatsushima.address}
                        mapsHref={foodPlaces.zundaMatsushima.mapsHref}
                        price="S ¥420／T ¥530"
                      >
                        <TimeNotice
                          items={[
                            { time: "16:30 前", role: "最後點餐", note: "堂食 · 約 17:00 關門" },
                          ]}
                        />

                      </SignatureFood>
                    ),
                    link: { href: refs.mapsZundaMatsushima.href, label: "Google 地圖：ずんだ茶寮 松島海岸駅店" },
                  },
                  ...sendaiReturn,
                ],
              },
              {
                label: "晚上",
                items: [
                  {
                    highlight: true,
                    guideTime: "按訂位",
                    title: "せり草庵吃芹鍋",
                    foodName: "芹鍋",
                    description: "訂位待確認，預留 15 分由酒店出發。",
                    detail: (
                      <SignatureFood
                        name="合鴨仙台せり鍋" action="要點"
                        image={foodPhotos.seriNabe}
                        address={foodPlaces.serisoan.address}
                        mapsHref={foodPlaces.serisoan.mapsHref}
                        walk="酒店西口步行約 6–10 分（含上 5F）"
                        price="¥2,980"
                      >
                        <TimeList
                          times={[
                            "せり草庵滿座可選附近餐廳",
                            "最後點餐 21:30",
                          ]}
                        />
                      </SignatureFood>
                    ),
                    link: { href: refs.mapsHotelSerisoan.href, label: "Google 地圖：酒店步行至せり草庵" },
                  },
                  { title: "回到酒店", description: "せり草庵步行 · 約 6–10 分" },
                ],
              },
            ]}
          />
        }
        mustBuy={
          <MustBuy
            items={[
              {
                id: "fox-abe-matsushima",
                kind: "goods",
                periods: ["下午"],
                item: "手焼き笹かま／現成笹かま",
                shop: { href: foodPlaces.abeMatsushima.mapsHref, label: "阿部蒲鉾店 松島寺町店" },
                address: foodPlaces.abeMatsushima.address,
                walk: "せんだい旅日和：松島海岸駅徒步約 3 分",
                hours: "9:00–18:00（松島觀光協會）；手焼き至閉店約 30 分前",
                price: "手焼き ¥400",
              },
              {
                id: "fox-zunda-matsushima",
                kind: "restaurant",
                periods: ["下午"],
                item: "ずんだシェイク",
                order: "要點",
                shop: { href: foodPlaces.zundaMatsushima.mapsHref, label: "ずんだ茶寮 松島海岸駅店" },
                address: foodPlaces.zundaMatsushima.address,
                walk: "在松島海岸駅 2F",
                hours: "10:00–17:00，喫茶 LO 16:30",
                price: "S ¥420／T ¥530",
              },
              {
                id: "fox-kikufuku-hagi",
                kind: "goods",
                periods: ["下午"],
                item: "喜久福／萩の月",
                shop: { href: refs.mapsKikufukuSendai.href, label: "喜久水庵／菓匠三全 仙台駅" },
                address: foodPlaces.kikufukuSendai.address,
                walk: "回仙台後，酒店西口徒歩約 3 分入站",
                hours: "せり草庵前買完；兩店現行至 21:00",
                price: "通販 6個 ¥1,590／8個 ¥2,120",
                when: "回仙台駅後買。",
                share: [
                  { href: refs.kikufukuReview.href, label: refs.kikufukuReview.title },
                  { href: refs.hagiNoTsukiReview.href, label: refs.hagiNoTsukiReview.title },
                ],
              },
            ]}
          />
        }
      />
    </DayPanel>
  );
}

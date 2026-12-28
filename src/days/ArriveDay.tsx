import { AlternativeActivity, AlternativeSlots, DaySchedule } from "../components/Alternatives";
import { RestaurantCardBody, SignatureFood } from "../components/MustBuy";
import { DayPanel } from "../components/DayPanel";
import { ShareLinks } from "../components/ShareLinks";
import { StationMap } from "../components/StationMap";
import { TextLink } from "../components/TextLink";
import { TimeList } from "../components/TimeList";
import { TimeNotice } from "../components/TimeNotice";
import { TimelinePeriods } from "../components/Timeline";
import { mustPayItem } from "../data/dayMustPay";
import { days } from "../data/pages";
import { foodPhotos } from "../data/foodPhotos";
import { foodPlaces } from "../data/foodPlaces";
import { refs } from "../data/refs";

const day = days[0];

export function ArriveDay() {
  return (
    <DayPanel day={day}>
      <DaySchedule
        alternatives={
          <AlternativeSlots
            supplements={[
              {
                label: "晚上",
                children: (
                  <>
                    <AlternativeActivity
                      kind="restaurant"
                      id="arrive-evening-zenjiro"
                      title="仙台駅西口 · 步行約 2 分"
                      link={{ href: refs.mapsHotelZenjiro.href, label: "Google 地圖：酒店步行至善治郎駅前本店" }}
                    >
                      <RestaurantCardBody
                        name="たんや善治郎 仙台駅前本店"
                        image={foodPhotos.zenjiroGyutan}
                        address={foodPlaces.zenjiroEkimae.address}
                        mapsHref={foodPlaces.zenjiroEkimae.mapsHref}
                        hours="11:00–23:00，LO 22:30"
                        order="厚切鹽燒牛舌定食"
                        share={[{ href: refs.zenjiroReview.href, label: refs.zenjiroReview.title }]}
                      >
                        <TimeList
                          times={[
                            "週日不設預約，可能須排隊",
                          ]}
                        />
                      </RestaurantCardBody>
                    </AlternativeActivity>
                    <AlternativeActivity
                      kind="restaurant"
                      id="arrive-evening-kisuke"
                      title="仙台駅西口 · 步行約 5 分"
                      link={{ href: refs.mapsHotelKisuke.href, label: "Google 地圖：酒店步行至喜助駅前中央本店" }}
                    >
                      <RestaurantCardBody
                        name="味の牛たん喜助 駅前中央本店"
                        image={foodPhotos.kisukeGyutan}
                        address={foodPlaces.kisukeEkimae.address}
                        mapsHref={foodPlaces.kisukeEkimae.mapsHref}
                        hours="11:00–22:00，LO 21:30"
                        price="3枚6切 2,596 日圓（しお／たれ／みそ）"
                        order="牛たん焼定食"
                        share={[{ href: refs.kisukeReview.href, label: refs.kisukeReview.title }]}
                      >
                        <TimeList
                          times={[
                            "不定休",
                            "鹽燒／醬燒／味噌",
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
                    title: "沙田市中心巴士總站",
                    description: "05:20 查 A41 · 05:35 未到轉的士",
                    link: { href: refs.mapsShaTinCentral.href, label: "Google 地圖：沙田市中心巴士總站" },
                  },
                  {
                    kind: "transport",
                    title: "香港國際機場 T2",
                    description: "龍運 A41 · 約 50–70 分",
                    mustPay: mustPayItem("arrive", "main", "龍運 A41 往機場 T2"),
                    detail: (
                      <>
                        <TimeList
                          intro="沙田市中心巴士總站"
                          times={[
                            "碩門邨首班 05:25，沙田市中心到站時間待確認。",
                            "二號客運大樓（落客站）下車",
                          ]}
                        />
                        <p className="mt-2.5">
                          <TextLink href={refs.kmbA41.href}>A41 時間表</TextLink>
                        </p>
                      </>
                    ),
                    link: { href: refs.mapsShaTinBusT2.href, label: "Google 地圖：沙田市中心至機場 T2" },
                  },
                  {
                    title: "T2 7F U 行段 · 報到",
                    description: "06:55 · 距報到截止 60 分",
                    detail: (
                      <TimeList
                        times={[
                          "落車後步行約 5–10 分。",
                          <>07:55截止報到及託運，08:25關閉登機閘口。</>,
                        ]}
                      />
                    ),
                  },
                  {
                    highlight: true,
                    title: "香港國際機場 T2 出發",
                    description: "08:55",
                    detail: "香港快運 UO890 往仙台，登機閘口看機場顯示屏。",
                  },
                ],
              },
              {
                label: "下午",
                items: [
                  {
                    title: "抵仙台機場",
                    description: "14:00",
                    detail: (
                      <>
                        <TimeList
                          times={[
                            "出關及領行李約 30–60 分，視當日而定",
                            "跟指示往仙台空港駅",
                          ]}
                        />
                        <StationMap
                          src="/maps/sendai-airport-station.png"
                          alt="仙台空港駅構內圖"
                          caption="仙台空港駅"
                          href={refs.senatKounai.href}
                          linkLabel="仙台空港駅 構内図"
                        />
                      </>
                    ),
                  },
                  {
                    kind: "transport",
                    title: "仙台駅",
                    description: "仙台機場乘アクセス線 · 約 25 分",
                    mustPay: mustPayItem("arrive", "main", "仙台空港アクセス線（IC）"),
                    detail: (
                      <>
                        <TimeList
                          selectable
                          listId="arrive:main:access-line"
                          defaultSelectedId="14:48"
                          times={[
                            { id: "14:28", label: "14:28–14:55 · 轉乘僅 28 分" },
                            { id: "14:48", label: "14:48–15:13" },
                            { id: "15:08", label: "15:08–15:33" },
                            { id: "15:28", label: "15:28–15:53" },
                          ]}
                          note="仙台駅通常停 3 番線，當日待確認。"
                        />
                        <StationMap
                          src="/maps/sendai-station-all.png"
                          alt="仙台駅構內立體圖"
                          caption="仙台駅西口"
                          href={refs.jreSendaiMap.href}
                          linkLabel="JR東日本：仙台駅構内図"
                        />
                      </>
                    ),
                    link: { href: refs.mapsTransit.href, label: "Google 地圖：仙台空港至酒店" },
                  },
                  {
                    title: "リッチモンドホテルプレミア仙台駅前 · 入住",
                    description: "仙台駅西口 · 步行約 3 分 · 5F 前台",
                    detail: (
                      <>
                        <TimeNotice
                          items={[
                            { time: "14:00 起", role: "入住" },
                          ]}
                        />
                        <StationMap
                          src="/maps/sendai-station-2f.png"
                          alt="仙台駅2F構內圖（西口）"
                          caption="仙台駅西口"
                          href={refs.jreSendaiMap.href}
                          linkLabel="JR東日本：仙台駅構内図"
                        />
                      </>
                    ),
                    link: { href: refs.mapsWalk.href, label: "Google 地圖：西口步行至酒店" },
                  },
                  {
                    highlight: true,
                    guideTime: "16:00 前",
                    title: "阿部蒲鉾店本店",
                    description: "",
                    detail: (
                      <SignatureFood
                        walk="酒店沿クリスロード步行約 5–8 分"
                        name="笹かま／ひょうたん揚げ" action="要點"
                        image={foodPhotos.sasaKamaboko}
                        address={foodPlaces.abeHonten.address}
                        mapsHref={foodPlaces.abeHonten.mapsHref}
                        price="ひょうたん揚げ ¥400"
                      >
                        <TimeNotice
                          items={[
                            { time: "16:00 前", role: "手焼き受付", note: "1枚 ¥400（稅込），約 10 分" },
                          ]}
                        />
                        <TimeList
                          times={[
                            "ひょうたん揚げ至 18:30，賣完即止",
                          ]}
                        />
                        <ShareLinks
                          links={[
                            { href: refs.abeHyotanReview.href, label: refs.abeHyotanReview.title },
                          ]}
                        />
                      </SignatureFood>
                    ),
                    link: { href: refs.mapsHotelAbeWalk.href, label: "Google 地圖：酒店步行至阿部蒲鉾店本店" },
                  },
                ],
              },
              {
                label: "晚上",
                items: [
                  {
                    highlight: true,
                    guideTime: "20:30 截單",
                    title: "味太助本店 · 晚餐",
                    description: "",
                    detail: (
                      <SignatureFood
                        walk="阿部本店步行約 11 分（700 公尺）"
                        name="厚切牛舌定食" action="要點"
                        image={foodPhotos.sendaiGyutan}
                        address={foodPlaces.ajiTasuke.address}
                        mapsHref={foodPlaces.ajiTasuke.mapsHref}
                        price="定食 ¥2,900"
                      >
                        <p>厚切牛舌、麥飯、牛尾湯</p>
                        <p>最後點餐 20:30 · 星期二定休</p>
                        <ShareLinks
                          links={[
                            { href: refs.ajiTasukeReview.href, label: refs.ajiTasukeReview.title },
                          ]}
                        />
                      </SignatureFood>
                    ),
                    link: { href: refs.mapsAbeAjiWalk.href, label: "Google 地圖：阿部本店步行至味太助本店" },
                  },
                  {
                    highlight: true,
                    guideTime: "19:30 前",
                    title: "ずんだ茶寮 · 仙台駅",
                    description: "勾当台公園駅 → 仙台駅 · 南北線往富沢，2 站約 3 分",
                    detail: (
                      <SignatureFood
                        name="ずんだシェイク" action="要點"
                        image={foodPhotos.zundaMochi}
                        address={foodPlaces.zundaKomichi.address}
                        mapsHref={foodPlaces.zundaKomichi.mapsHref}
                        price="S ¥420／T ¥530"
                      >
                        <TimeList
                          times={[
                            "仙台駅 3F ずんだ小径店（堂食最後點餐 18:00）／2F エクスプレス（至 19:30）",
                          ]}
                        />
                        <ShareLinks
                          links={[
                            { href: refs.zundaKomichiReview.href, label: refs.zundaKomichiReview.title },
                          ]}
                        />
                      </SignatureFood>
                    ),
                    link: { href: refs.mapsAjiSendaiTransit.href, label: "Google 地圖：味太助本店地鐵至仙台駅" },
                  },
                  {
                    title: "仙台駅 2F 買喜久福、萩の月",
                    foodName: "喜久福、萩の月",
                    description: "21:00 前",
                    detail: (
                      <>
                        <div className="signature-food-list">
                          <SignatureFood name="喜久福" action="要買" image={foodPhotos.daifuku} address={foodPlaces.kikufukuSendai.address} mapsHref={foodPlaces.kikufukuSendai.mapsHref} price="¥150／個" />
                          <SignatureFood name="萩の月" action="要買" image={foodPhotos.hagiNoTsuki} address={foodPlaces.sanzenOmayage1.address} mapsHref={foodPlaces.sanzenOmayage1.mapsHref} price="通販 6個 ¥1,590／8個 ¥2,120" />
                        </div>
                        <TimeList
                          times={[
                            "到おみやげ処補買包裝笹かま（阿部 2、8 號店）",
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
                  },
                  {
                    title: "回酒店",
                    description: "仙台駅西口步行約 3 分",
                    link: { href: refs.mapsWalk.href, label: "Google 地圖：西口步行至酒店" },
                  },
                ],
              },
            ]}
          />
        }
      />
    </DayPanel>
  );
}

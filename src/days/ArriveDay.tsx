import { AlternativeActivity, AlternativeSlots, DaySchedule } from "../components/Alternatives";
import { MustBuy, RestaurantCardBody, SignatureFood } from "../components/MustBuy";
import { DayPanel } from "../components/DayPanel";
import { ShareLinks } from "../components/ShareLinks";
import { SourceList } from "../components/SourceList";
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
                      title="改去たんや善治郎 仙台駅前本店"
                      link={{ href: refs.mapsHotelZenjiro.href, label: "Google 地圖：酒店步行至善治郎駅前本店" }}
                    >
                      <RestaurantCardBody
                        name="たんや善治郎 仙台駅前本店"
                        image={foodPhotos.zenjiroGyutan}
                        address={foodPlaces.zenjiroEkimae.address}
                        mapsHref={foodPlaces.zenjiroEkimae.mapsHref}
                        hours="11:00–23:00，LO 22:30"
                        order="厚切鹽燒定食"
                        share={[{ href: refs.zenjiroReview.href, label: refs.zenjiroReview.title }]}
                      >
                        <TimeList
                          times={[
                            "酒店西口徒歩約 5–8 分（估算，含 5F）",
                            "1 月 1 日定休",
                            "1/10 週日可能須排隊",
                          ]}
                        />
                      </RestaurantCardBody>
                    </AlternativeActivity>
                    <AlternativeActivity
                      kind="restaurant"
                      id="arrive-evening-kisuke"
                      title="改去味の牛たん喜助 駅前中央本店"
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
                            "酒店西口徒歩約 5–8 分（估算，含 5F）",
                            "元旦定休，不定休日有",
                            "可選しお、たれ、みそ；價格已含稅",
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
                    title: "沙田市中心巴士總站候車",
                    description: "建議 05:30–05:40（香港時間）前到站候車",
                    detail: (
                      <TimeList
                        times={[
                          "主線上車點是沙田市中心（沙田市中心巴士總站）",
                          "趕預估頭班可乘時段，先行到站候車",
                        ]}
                      />
                    ),
                    link: { href: refs.mapsShaTinCentral.href, label: "Google 地圖：沙田市中心巴士總站" },
                  },
                  {
                    title: "龍運 A41 往機場 T2",
                    description: "建議約 05:40–05:55（香港時間）在沙田市中心上車",
                    mustPay: mustPayItem("arrive", "main", "龍運 A41 往機場 T2"),
                    detail: (
                      <>
                        <TimeList
                          intro="沙田市中心巴士總站"
                          times={[
                            "頭班由碩門邨 05:25 開，05:25–10:25 約 20–25 分一班",
                            "頭班到沙田市中心的分鐘未見分站表，預估約 05:40–05:55 有車可乘（估算）",
                            "沙田市中心至 T2 落客站預估 50–70 分（估算；星期日清晨或較快。全程碩門邨至地面運輸中心常見刊載約 91 分，含前段與終站）",
                            "在二號客運大樓（落客站）下車，不要坐到地面運輸中心",
                            "不要把車上時間當全程；另加候車與 T2 內移動",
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
                    title: "步行至 T2 U 閘口報到",
                    description: "建議 06:55（香港時間）前到報到處",
                    detail: (
                      <TimeList
                        times={[
                          "A41 在 T2 離境層落客；步行至 U 閘口約 5–10 分（估算）",
                          "香港快運建議起飛前至少 2 小時到櫃位，即 06:55 前",
                        ]}
                      />
                    ),
                  },
                  {
                    title: "香港國際機場 T2 出發",
                    description: "08:55（香港時間）",
                    detail: "香港快運 UO890，在 T2 U 閘口報到後登機。14:00 到仙台機場。",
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
                            "出關及領行李約 30–60 分（估算），視當日而定",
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
                    title: "アクセス線往仙台站",
                    description: "視出關時間；車程約 25 分",
                    mustPay: mustPayItem("arrive", "main", "仙台空港アクセス線（IC）"),
                    detail: (
                      <>
                        <TimeList
                          selectable
                          listId="arrive:main:access-line"
                          times={[
                            { id: "14:28", label: "14:28 開、14:55 到" },
                            { id: "14:48", label: "14:48 開、15:13 到" },
                            { id: "15:08", label: "15:08 開、15:33 到" },
                            { id: "15:28", label: "15:28 開、15:53 到" },
                          ]}
                          note="到著多為 3 番線。14:28 較緊，較穩乘 14:48 或 15:08。若錯過該班可接下一班アクセス線。"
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
                    title: "西口步行至酒店入住",
                    description: "到站後約 5–10 分（估算）",
                    detail: (
                      <>
                        <TimeNotice
                          items={[
                            { time: "14:00 起", role: "入住" },
                          ]}
                        />
                        <TimeList
                          times={[
                            "出仙台站西口，徒歩約 3 分，前台在 5F",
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
                ],
              },
              {
                label: "晚上",
                items: [
                  {
                    title: "ずんだ茶寮喝ずんだシェイク",
                    description: "",
                    detail: (
                      <>
                        <SignatureFood
                          name="ずんだシェイク" action="要點"
                          image={foodPhotos.zundaMochi}
                          address={foodPlaces.zundaKomichi.address}
                          mapsHref={foodPlaces.zundaKomichi.mapsHref}
                          price="S ¥420／T ¥530"
                        />
                        <TimeList
                          times={[
                            "酒店西口入仙台駅上樓（約 5–10 分，估算，含 5F）",
                            "3F ずんだ小径店；逾時改 2F エクスプレス（至 19:30）",
                          ]}
                        />
                        <ShareLinks
                          links={[
                            { href: refs.sentabiZunda.href, label: refs.sentabiZunda.title },
                            { href: refs.zundaShake.href, label: refs.zundaShake.title },
                            { href: refs.zundaKomichiReview.href, label: refs.zundaKomichiReview.title },
                          ]}
                        />
                      </>
                    ),
                    link: { href: refs.mapsZundaKomichi.href, label: "Google 地圖：酒店至ずんだ茶寮 ずんだ小径店" },
                  },
                  {
                    title: "阿部蒲鉾店本店吃笹かま／ひょうたん揚げ",
                    description: "",
                    detail: (
                      <>
                        <SignatureFood
                          name="笹かま／ひょうたん揚げ" action="要點"
                          image={foodPhotos.sasaKamaboko}
                          address={foodPlaces.abeHonten.address}
                          mapsHref={foodPlaces.abeHonten.mapsHref}
                          price="ひょうたん揚げ ¥400"
                        />
                        <TimeNotice
                          items={[
                            { time: "16:00 前", role: "手焼き受付", note: "1枚 ¥400（稅込），約 10 分；抵達日若過 16:00 則趕不上" },
                          ]}
                        />
                        <TimeList
                          times={[
                            "酒店西口沿クリスロード徒歩約 5–8 分（估算）",
                            "ひょうたん揚げ至 18:30，賣完即止",
                            "本店元日休；駅 2F 現炸店已於 2021 年結束，勿去駅內店",
                          ]}
                        />
                        <ShareLinks
                          links={[
                            { href: refs.abeHyotanSentabi.href, label: refs.abeHyotanSentabi.title },
                            { href: refs.abeHyotanReview.href, label: refs.abeHyotanReview.title },
                          ]}
                        />
                      </>
                    ),
                    link: { href: refs.mapsHotelAbeWalk.href, label: "Google 地圖：酒店步行至阿部蒲鉾店本店" },
                  },
                  {
                    title: "味太助本店吃牛舌定食",
                    description: "",
                    detail: (
                      <>
                        <SignatureFood
                          name="厚切牛舌定食" action="要點"
                          image={foodPhotos.sendaiGyutan}
                          address={foodPlaces.ajiTasuke.address}
                          mapsHref={foodPlaces.ajiTasuke.mapsHref}
                          price="定食 ¥2,900"
                        />
                        <TimeList
                          times={[
                            "阿部本店徒歩約 11 分（700 公尺）",
                            "星期二定休，不能改去 1/12",
                            "定食：厚切牛舌、麥飯、テールスープ；料理 LO 20:30",
                            "週日可能須排隊",
                          ]}
                        />
                        <ShareLinks
                          links={[
                            { href: refs.ajiTasuke.href, label: refs.ajiTasuke.title },
                            { href: refs.ajiTasukeReview.href, label: refs.ajiTasukeReview.title },
                          ]}
                        />
                      </>
                    ),
                    link: { href: refs.mapsAbeAjiWalk.href, label: "Google 地圖：阿部本店步行至味太助本店" },
                  },
                  {
                    title: "仙台駅 2F 買喜久福、萩の月",
                    description: "",
                    price: "通販 6個 ¥1,590／8個 ¥2,120",
                    detail: (
                      <>
                        <div className="signature-food-list">
                          <SignatureFood name="喜久福" action="要買" image={foodPhotos.daifuku} address={foodPlaces.kikufukuSendai.address} mapsHref={foodPlaces.kikufukuSendai.mapsHref} price="¥150／個" />
                          <SignatureFood name="萩の月" action="要買" image={foodPhotos.hagiNoTsuki} address={foodPlaces.sanzenOmayage1.address} mapsHref={foodPlaces.sanzenOmayage1.mapsHref} price="通販 6個 ¥1,590／8個 ¥2,120" />
                        </div>
                        <TimeList
                          times={[
                            "南北線：勾当台公園駅上車 → 仙台駅下車（1 站）",
                            "出閘上 2F；包裝笹かま可在おみやげ処補（阿部 2號、8號店）",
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
                    link: { href: refs.mapsAjiSendaiTransit.href, label: "Google 地圖：味太助本店地鐵至仙台駅" },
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
                id: "arrive-zunda-shake",
                kind: "goods",
                periods: ["下午", "晚上"],
                item: "ずんだシェイク",
                order: "要點",
                image: foodPhotos.zundaMochi,
                shop: { href: foodPlaces.zundaKomichi.mapsHref, label: "ずんだ茶寮 仙台駅ずんだ小径店" },
                address: foodPlaces.zundaKomichi.address,
                walk: "酒店西口徒歩約 3 分入站，再上 3F",
                hours: "物販 9:00–21:00，喫茶 10:00–18:00（LO）；2F エクスプレス 9:00–19:30",
                price: "S ¥420／T ¥530",
                share: [{ href: refs.zundaKomichiReview.href, label: refs.zundaKomichiReview.title }],
              },
              {
                id: "arrive-hyotan",
                kind: "goods",
                periods: ["晚上"],
                item: "ひょうたん揚げ",
                order: "要點",
                image: foodPhotos.sasaKamaboko,
                shop: { href: foodPlaces.abeHonten.mapsHref, label: "阿部蒲鉾店本店" },
                address: foodPlaces.abeHonten.address,
                walk: "酒店西口沿クリスロード徒歩約 5–8 分（估算）",
                hours: "ひょうたん揚げ 10:00–18:30，賣完即止",
                price: "ひょうたん揚げ ¥400；手焼き ¥400（稅込）",
                when: "手焼き受付通常趕不上，以現炸為主。",
                share: [{ href: refs.abeHyotanReview.href, label: refs.abeHyotanReview.title }],
              },
              {
                id: "arrive-kikufuku",
                kind: "goods",
                periods: ["下午", "晚上"],
                item: "喜久福",
                order: "要買",
                image: foodPhotos.daifuku,
                shop: { href: foodPlaces.kikufukuSendai.mapsHref, label: "喜久水庵 仙台駅2F北側" },
                address: foodPlaces.kikufukuSendai.address,
                walk: "酒店西口徒歩約 3 分入站",
                hours: "8:00–21:00",
                price: "¥150／個",
                share: [{ href: refs.kikufukuReview.href, label: refs.kikufukuReview.title }],
              },
              {
                id: "arrive-hagi",
                kind: "goods",
                periods: ["下午", "晚上"],
                item: "萩の月",
                image: foodPhotos.hagiNoTsuki,
                order: "要買",
                shop: { href: foodPlaces.sanzenOmayage1.mapsHref, label: "菓匠三全 おみやげ処せんだい1號店" },
                address: foodPlaces.sanzenOmayage1.address,
                walk: "酒店西口徒歩約 3 分入站，2F",
                hours: "8:00–21:00",
                price: "通販 6個 ¥1,590／8個 ¥2,120",
                share: [{ href: refs.hagiNoTsukiReview.href, label: refs.hagiNoTsukiReview.title }],
              },
            ]}
          />
        }
      />
      <SourceList
        links={[
          refs.hkexpressCheckin,
          refs.hkexpressT2,
          refs.hkiaT2,
          refs.hkiaDepartures,
          refs.kmbA41,
          refs.mtrAel,
          refs.mtrJp,
          refs.mapsShaTinCentral,
          refs.mapsShaTinWalkBus,
          refs.mapsShaTinBusT2,
          refs.mapsShaTinRailT2,
          refs.mapsShaTinDriveT2,
          refs.hotel,
          refs.senatTime,
          refs.senatFare,
          refs.senatKounai,
          refs.jreSendaiMap,
          refs.mapsTransit,
          refs.mapsWalk,
          refs.mapsDrive,
          refs.sendaiTaxiAirport,
          refs.ajiTasuke,
          refs.zenjiroShops,
          refs.kisukeEkimae,
          refs.zundaSaryo,
          refs.zundaShake,
          refs.sentabiZunda,
          refs.abeHyotanSentabi,
          refs.kikufukuLivit,
          refs.sanzenStores,
          refs.hagiNoTsukiShop,
          refs.mapsAbeAjiWalk,
          refs.mapsHotelAjiTasuke,
          refs.mapsHotelZenjiro,
          refs.mapsHotelKisuke,
          refs.mapsZundaKomichi,
          refs.mapsZundaExpress,
          refs.mapsAbeHonten,
          refs.mapsKikufukuSendai,
          refs.mapsSanzenOmayage1,
          refs.sentabiSouvenirs,
          refs.zundaKomichiReview,
          refs.abeHyotanReview,
          refs.ajiTasukeReview,
          refs.hagiNoTsukiReview,
          refs.kikufukuReview,
          refs.zenjiroReview,
          refs.kisukeReview,
        ]}
      />
    </DayPanel>
  );
}

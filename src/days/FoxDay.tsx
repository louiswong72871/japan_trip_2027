import { AlternativeActivity, AlternativeSlots, DaySchedule } from "../components/Alternatives";
import { MustBuy, RestaurantCardBody, SignatureFood } from "../components/MustBuy";
import { DayPanel } from "../components/DayPanel";
import { ShareLinks } from "../components/ShareLinks";
import { SourceList } from "../components/SourceList";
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

export function FoxDay() {
  return (
    <DayPanel day={day}>
      <DaySchedule
        alternatives={
          <AlternativeSlots
            mainTabLabels={{ 早上: "仙石線→こうは", 下午: "松島伴手禮" }}
            mainTabDetails={{ 早上: "あおば通・松島海岸", 下午: "阿部蒲鉾店、ずんだ茶寮、仙台駅" }}
            mainTabImages={{ 下午: supportPhotos.matsushimaKaigan }}
            supplements={[
              {
                label: "早上",
                children: (
                  <AlternativeActivity
                    kind="trip"
                    id="fox-morning-asaichi"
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
                                "朝市約 8:00 開；1/12（火）有開（1 月休業日不含 12 日）",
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
                          mustPay: mustPayItem("fox", "main", "仙石線來回（仙台↔松島海岸）"),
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
                                  "可點生蠔、烤蠔",
                                ]}
                              />
                            </>
                          ),
                          link: { href: refs.mapsKoha.href, label: "Google 地圖：かき松島こうは" },
                        },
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
                          description: "無料",
                          detail: (
                            <TimeList times={["松島海岸駅徒歩約 8 分"]} />
                          ),
                          link: { href: refs.mapsGodaido.href, label: "Google 地圖：松島海岸駅步行至五大堂" },
                        },
                        {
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
                          title: "福浦橋",
                          description: "11 月–3 月 8:30–16:30",
                          mustPay: mustPayItem("fox", "main", "福浦橋通行（大人）"),
                          link: { href: refs.mapsFukuura.href, label: "Google 地圖：松島海岸駅步行至福浦橋" },
                        },
                        {
                          kind: "transport",
                          title: "仙石線回仙台",
                          description: "午後；建議 14:32 或 14:53 開",
                          detail: (
                            <TimeList
                              times={[
                                "松島海岸駅乘仙石線普通、あおば通方面（仙台是前一站）",
                                "現行平日午後約 20 分一班；車上約 37–38 分到仙台駅",
                                "14:32 開、15:09 到仙台；14:53 開、15:31 到。15:10 開、15:48 到仍夠買盒裝伴手禮再去せり草庵",
                                "在あおば通出口 1 出，步行約 1 分回酒店",
                              ]}
                            />
                          ),
                          link: { href: refs.mapsHotelMatsushima.href, label: "Google 地圖：酒店至松島海岸駅" },
                        },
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
                      title="せり草庵滿座，改去たんや善治郎駅前本店"
                      link={{ href: refs.mapsHotelZenjiro.href, label: "Google 地圖：酒店步行至善治郎駅前本店" }}
                    >
                      <RestaurantCardBody
                        name="たんや善治郎 仙台駅前本店"
                        image={foodPhotos.zenjiroGyutan}
                        address={foodPlaces.zenjiroEkimae.address}
                        mapsHref={foodPlaces.zenjiroEkimae.mapsHref}
                        hours="11:00–23:00，LO 22:30"
                        share={[{ href: refs.zenjiroReview.href, label: refs.zenjiroReview.title }]}
                      >
                        <TimeList
                          times={[
                            "營業 11:00–23:00，料理 LO 22:30",
                            "由酒店走西口約 5–8 分（估算）",
                          ]}
                        />
                      </RestaurantCardBody>
                    </AlternativeActivity>
                    <AlternativeActivity
                      kind="restaurant"
                      id="fox-evening-kaku"
                      title="せり草庵滿座，改去牛たん料理 閣 ブランドーム本店"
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
                        share={[{ href: refs.kakuBrandomeOfficial.href, label: refs.kakuBrandomeOfficial.title }]}
                      >
                        <TimeList
                          times={[
                            "酒店西口徒歩約 10–15 分（估算，含 5F；一番町アーケード B1）",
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
                    title: "酒店出發，乘仙石線至松島海岸",
                    description: "11:30 前到；約 40 分",
                    mustPay: mustPayItem("fox", "main", "仙石線來回（仙台↔松島海岸）"),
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
                        <TimeList times={["在松島海岸駅 2F"]} />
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
                          "14:32 開、15:09 到仙台；14:53 開、15:31 到。15:10 開、15:48 到仍夠買盒裝伴手禮再去せり草庵",
                          "先買盒裝伴手禮在仙台駅下車，再走西口徒歩約 3 分回酒店；或坐到あおば通、出口 1 徒歩約 1 分",
                          "現行平日末班 22:41 開、23:19 到仙台、23:21 到あおば通；此午後回程不必用末班。（JR東日本 2612 表）",
                        ]}
                      />
                    ),
                    link: { href: refs.mapsHotelMatsushima.href, label: "Google 地圖：酒店至松島海岸駅" },
                  },
                  {
                    title: "仙台駅盒裝伴手禮",
                    description: "回到仙台後，せり草庵前",
                    detail: (
                      <>
                        <TimeNotice
                          items={[
                            { time: "せり草庵前", role: "要買完", note: "喜久福：喜久水庵 2F北側；萩の月：菓匠三全 おみやげ処せんだい1號店 2F" },
                          ]}
                        />
                        <TimeList
                          times={[
                            "酒店西口徒歩約 3 分入站",
                            "1/15 赴東京前這是仙台盒裝伴手禮的最後機會",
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
                    title: "せり草庵吃芹鍋",
                    description: "約 16:00 回酒店後",
                    detail: (
                      <>
                        <SignatureFood
                          name="合鴨仙台せり鍋" action="要點"
                          image={foodPhotos.seriNabe}
                          address={foodPlaces.serisoan.address}
                          mapsHref={foodPlaces.serisoan.mapsHref}
                          price="¥2,980"
                        />
                        <TimeList
                          times={[
                            "酒店西口徒歩約 6–10 分（估算，含 5F）",
                            "味太助本店這天定休",
                            "料理 LO 21:30",
                          ]}
                        />
                        <ShareLinks
                          links={[
                            { href: refs.seriNabeOfficial.href, label: refs.seriNabeOfficial.title },
                            { href: refs.seriNabeFeature.href, label: refs.seriNabeFeature.title },
                            { href: refs.serisoan.href, label: refs.serisoan.title },
                          ]}
                        />
                      </>
                    ),
                    link: { href: refs.mapsHotelSerisoan.href, label: "Google 地圖：酒店步行至せり草庵" },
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
                id: "fox-koha",
                kind: "restaurant",
                periods: ["早上"],
                item: "生蠔／烤蠔",
                order: "要點",
                shop: { href: foodPlaces.koha.mapsHref, label: "かき松島こうは 松島海岸駅前店" },
                address: foodPlaces.koha.address,
                walk: "松島海岸駅前徒步即到",
                hours: "晝約 11:30–16:00；不定休，賣完可早關",
                when: "出發前致電 022-353-3588（二號店）確認當日有開。",
              },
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
                when: "せり草庵前買齊；1/15 赴東京前這是仙台盒裝伴手禮的最後機會。",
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
          refs.mapsKoha,
          refs.mapsHotelAoba,
          refs.mapsHotelMatsushima,
          refs.mapsMatsushimaKaigan,
          refs.jrMatsushimaKaiganUpWd,
          refs.asaichiOfficial,
          refs.asaichiClosedJan2027,
          refs.mapsHotelAsaichi,
          refs.mapsAsaichi,
          refs.jrAobaSensekiDownWd,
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
          refs.serisoan,
          refs.seriNabeOfficial,
          refs.seriNabeFeature,
          refs.mapsHotelSerisoan,
          refs.zenjiroShops,
          refs.zenjiroReview,
          refs.mapsHotelZenjiro,
          refs.kakuBrandomeOfficial,
          refs.mapsHotelKakuBrandome,
        ]}
      />
    </DayPanel>
  );
}

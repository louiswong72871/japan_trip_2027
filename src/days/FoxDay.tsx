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

const day = days[2];

export function FoxDay() {
  return (
    <DayPanel day={day}>
      <DaySchedule
        alternatives={
          <AlternativeSlots
            mainTabLabels={{ 早上: "新幹線＋循環巴士" }}
            mainTabDetails={{ 早上: "白石蔵王駅、循環巴士" }}
            supplements={[
              {
                label: "早上",
                children: (
                  <AlternativeActivity
                    kind="trip"
                    id="fox-morning-tohoku-citizen-bus"
                    tabLabel="東北本線＋市民巴士"
                    tabDetail="火／金"
                    title="東北本線＋市民巴士"
                  >
                    <Timeline
                      items={[
                        {
                          title: "酒店 5F 出發",
                          description: "05:55–06:05（估算）",
                          detail: (
                            <>
                              <TimeNotice
                                items={[
                                  { time: "6:30", role: "開", note: "酒店早餐；此出發波未必趕及" },
                                ]}
                              />
                              <TimeList
                                times={[
                                  "走仙台站西口（徒歩約 3 分）",
                                  "入站轉東北本線 5 番線",
                                ]}
                              />
                            </>
                          ),
                          link: { href: refs.mapsHotelSendaiWalk.href, label: "Google 地圖：酒店步行至仙台駅" },
                        },
                        {
                          title: "東北本線往白石駅",
                          description: "06:27–07:15",
                          mustPay: mustPayItem("fox", "tohoku", "東北本線普通運賃（仙台→白石）"),
                          detail: (
                            <TimeList
                              times={[
                                "白石駅 07:15 到",
                                "出西口，在西口巴士站上等 07:58 福岡線",
                                "07:01 開、07:51 到的普通車只餘約 7 分轉巴士，較緊，不作為此路線主班",
                                "再遲 07:25 開、08:14 到，趕不上 07:58；改回主線乘新幹線趕 10:15 循環巴士",
                              ]}
                            />
                          ),
                          link: { href: refs.mapsShiroishi.href, label: "Google 地圖：白石駅" },
                        },
                        {
                          title: "市民巴士往狐狸村",
                          description: "07:58–08:43",
                          mustPay: mustPayItem("fox", "tohoku", "市民巴士（白石駅→狐狸村）（一般）"),
                          detail: (
                            <>
                              <TimeNotice
                                items={[
                                  { time: "9:00", role: "開園", note: "須在園外等候約 17 分（冬季）" },
                                ]}
                              />
                              <TimeList
                                times={[
                                  "白石市民巴士「きゃっするくん」福岡線 第 3 便；只火、金延伸至キツネ村",
                                  "祝日及 12/29–1/3 運休",
                                  "白石駅 07:58 開，キツネ村 08:43 到。不須預約",
                                  "錯過 07:58 沒有下一班早上市民巴士到村；改回主線乘新幹線趕 10:15 循環巴士，或改乘的士",
                                ]}
                              />
                            </>
                          ),
                          link: { href: refs.mapsFoxVillage.href, label: "Google 地圖：宮城蔵王キツネ村" },
                        },
                        {
                          title: "狐狸村",
                          description: "09:00–15:00",
                          mustPay: mustPayItem("fox", "tohoku", "狐狸村入場"),
                          detail: (
                            <>
                              <TimeNotice
                                items={[
                                  { time: "15:30", role: "最終入場" },
                                  { time: "水曜", role: "定休", note: "出發前再對" },
                                  { time: "15:00 前", role: "要離開", note: "必須離場趕末班循環巴士" },
                                ]}
                              />
                              <TimeList
                                times={[
                                  "無前售票，個人不用預約",
                                  "暴風雪可縮短；雨天照常",
                                  "公車班次疏",
                                  "不要亂摸、追、手餵；用園方飼料",
                                  "自備午餐",
                                ]}
                              />
                            </>
                          ),
                        },
                        {
                          title: "回程接主線末班循環巴士",
                          description: "15:00 開，15:36 到白石蔵王駅",
                          mustPay: mustPayItem("fox", "tohoku", "循環巴士回白石蔵王駅（大人）"),
                          detail: (
                            <TimeList
                              times={[
                                "回程仍乘タケヤ交通循環巴士第 2 便／末班，再轉新幹線，接主線下午時刻",
                                "惡天提早關門可改乘 12:10 回白石蔵王駅",
                                "錯過 15:00 末班請職員叫的士回白石蔵王駅",
                              ]}
                            />
                          ),
                        },
                      ]}
                      idScope="fox:早上:東北本線"
                    />
                    <p className="text-base">
                      公共交通未能成行時，可改查
                      <TextLink href={refs.kkdayFoxPrivate.href}>KKday 23981</TextLink>
                      包車半日（尚未下訂。2027年1月檔期未公布，出發前再對）
                    </p>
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
                            "售價出發前再對",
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
                    title: "酒店 5F 出發",
                    description: "09:10–09:15（估算）",
                    detail: (
                      <TimeList
                        times={[
                          "走仙台站西口（徒歩約 3 分）",
                          "入站轉 3 樓新幹線改札、4 樓 14 番線",
                          "發車前 20–25 分到月台",
                        ]}
                      />
                    ),
                    link: { href: refs.mapsHotelSendaiWalk.href, label: "Google 地圖：酒店步行至仙台駅" },
                  },
                  {
                    title: "新幹線往白石蔵王駅",
                    description: "09:41–09:55",
                    mustPay: mustPayItem("fox", "main", "新幹線自由席來回（仙台↔白石蔵王）"),
                    detail: (
                      <TimeList
                        selectable
                        listId="fox:main:shinkansen-outbound"
                        defaultSelectedId="09:41"
                        intro="趕 10:15 巴士第 1 便"
                        times={[
                          { id: "08:07", label: "08:07 開、08:20 到，やまびこ 126號" },
                          { id: "08:40", label: "08:40 開、08:53 到，やまびこ 128號" },
                          { id: "09:41", label: "09:41 開、09:55 到，やまびこ 132號" },
                        ]}
                        note="仙台 14番線開，白石蔵王駅 2番線到。不要乘不停白石蔵王駅的はやぶさ／こまち。指定席用えきねっと再查。自由席價為第三方報價，出發前再對。"
                      />
                    ),
                    link: { href: refs.mapsShiroishiZao.href, label: "Google 地圖：白石蔵王駅" },
                  },
                  {
                    title: "循環巴士往狐狸村",
                    description: "10:15–10:49",
                    mustPay: mustPayItem("fox", "main", "循環巴士來回（白石蔵王↔狐狸村）（大人）"),
                    detail: (
                      <>
                      <TimeList
                        selectable
                        listId="fox:main:bus-to-village"
                        defaultSelectedId="10:15"
                        intro={
                          <>
                            只標便數，對
                            <TextLink href={refs.takeya.href}>循環巴士時刻</TextLink>
                            。1/12 平日不能用山麓アクセス線
                          </>
                        }
                        times={[
                          { id: "10:15", label: "10:15 開、10:49 到（第 1 便）" },
                          { id: "13:05", label: "13:05 開、13:39 到（第 2 便）" },
                        ]}
                        note="白石蔵王駅前上車，在站前等車。不定預約。錯過或滿員 10:15 可改乘 13:05 第 2 便，或改乘白石蔵王駅前的士。"
                      />
                      </>
                    ),
                  },
                  {
                    title: "狐狸村",
                    description: "10:49–15:00",
                    mustPay: mustPayItem("fox", "main", "狐狸村入場"),
                    detail: (
                      <>
                        <TimeNotice
                          items={[
                            { time: "15:30", role: "最終入場" },
                            { time: "水曜", role: "定休", note: "出發前再對" },
                            { time: "15:00 前", role: "要離開", note: "必須離場趕末班；園內官方賣店有キツネグッズ，離場前買，售價出發前再對" },
                          ]}
                        />
                        <TimeList
                          times={[
                            <>
                              無前售票，個人不用預約；詳見
                              <TextLink href={refs.foxHome.href}>宮城蔵王キツネ村官網</TextLink>
                            </>,
                            "暴風雪可縮短；雨天照常",
                            "公車班次疏",
                            "不要亂摸、追、手餵；用園方飼料",
                            "自備午餐",
                          ]}
                        />
                      </>
                    ),
                    link: { href: refs.mapsFoxVillage.href, label: "Google 地圖：宮城蔵王キツネ村" },
                  },
                ],
              },
              {
                label: "下午",
                items: [
                  {
                    title: "循環巴士回白石蔵王駅",
                    description: "15:00–15:36",
                    detail: (
                      <TimeList
                        selectable
                        listId="fox:main:bus-from-village"
                        defaultSelectedId="15:00"
                        times={[
                          { id: "12:10", label: "12:10 開、12:46 到（第 1 便；惡天提早關門時）" },
                          { id: "15:00", label: "15:00 開、15:36 到（第 2 便／末班）" },
                        ]}
                        note="惡天提早關門可改乘 12:10 回白石蔵王駅；錯過 15:00 末班請職員叫的士回白石蔵王駅。另一路線回程也乘此末班，再轉新幹線。"
                      />
                    ),
                  },
                  {
                    title: "新幹線回仙台",
                    description: "16:51–17:05",
                    detail: (
                      <TimeList
                        selectable
                        listId="fox:main:shinkansen-return"
                        defaultSelectedId="16:51"
                        intro="末班循環巴士 15:36 到白石蔵王駅"
                        times={[
                          { id: "15:51", label: "15:51 開、16:05 到，やまびこ 141號（較緊）" },
                          { id: "16:51", label: "16:51 開、17:05 到，やまびこ 143號（較穩）" },
                          { id: "17:24", label: "17:24 開、17:39 到，やまびこ 67號（盛岡行；平日表標時刻變更）" },
                          { id: "17:51", label: "17:51 開、18:06 到，やまびこ 145號" },
                          { id: "18:49", label: "18:49 開、19:03 到，やまびこ 149號" },
                          { id: "19:50", label: "19:50 開、20:04 到，やまびこ 153號" },
                          { id: "21:09", label: "21:09 開、21:23 到，やまびこ 157號" },
                          { id: "21:28", label: "21:28 開、21:42 到，やまびこ 219號" },
                          { id: "23:13", label: "23:13 開、23:27 到，やまびこ 223號（末班）" },
                        ]}
                        note="白石蔵王駅 1番線開。走西口回酒店，徒歩約 3 分，另加 5F。指定席用えきねっと再查。"
                      />
                    ),
                  },
                ],
              },
              {
                label: "晚上",
                items: [
                  {
                    title: "せり草庵吃芹鍋",
                    description: "約 17:20 回酒店後",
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
                            "料理 LO 21:30；售價出發前再對",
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
                id: "fox-goods",
                kind: "goods",
                periods: ["下午"],
                item: "狐狸村官方賣店グッズ",
                shop: { href: refs.mapsFoxVillage.href, label: "宮城蔵王キツネ村" },
                walk: "園內賣店",
                hours: "須 15:00 前離場趕末班巴士；賣店售價出發前再對",
                price: "售價出發前再對",
              },
            ]}
          />
        }
      />
      <SourceList
        links={[
          refs.foxHome,
          refs.foxCalendar,
          refs.foxAccess,
          refs.foxFacilities,
          refs.takeya,
          refs.takeyaLoopPdf,
          refs.accessLine,
          refs.shiroishiCitizenBus,
          refs.shiroishiFukuokaTimetable,
          refs.sendaiShinkansenUpWd,
          refs.yamabiko126,
          refs.yamabiko132,
          refs.yamabiko141,
          refs.yamabiko143,
          refs.shiroishiDown,
          refs.sendaiTohokuUpWd,
          refs.localSendaiShiroishi627,
          refs.shiroishiTohokuUpWd,
          refs.kkdayFoxPrivate,
          refs.hotel,
          refs.mapsHotelSendaiWalk,
          refs.mapsShiroishiZao,
          refs.mapsShiroishi,
          refs.mapsFoxVillage,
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

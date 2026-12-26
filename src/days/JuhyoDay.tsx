import { AlternativeActivity, AlternativeSlots, DaySchedule } from "../components/Alternatives";
import { MustBuy } from "../components/MustBuy";
import { DayPanel } from "../components/DayPanel";
import { ShareLinks } from "../components/ShareLinks";
import { SourceList } from "../components/SourceList";
import { TimeList } from "../components/TimeList";
import { TimelinePeriods } from "../components/Timeline";
import { days } from "../data/pages";
import { refs } from "../data/refs";
import { supportPhotos } from "../data/supportPhotos";

import {
  JuhyoDayGuide,
  JuhyoEastDirectPlan,
  JuhyoOnsenTownPlan,
  JuhyoTicketExtras,
  juhyoEastDirectMeta,
  juhyoGoodsItems,
  juhyoMainAfternoonItems,
  juhyoMainMorningItems,
  juhyoOnsenTownMeta,
} from "./JuhyoPlan";

const day = days[3];

export function JuhyoDay() {
  return (
    <DayPanel day={day}>
      <JuhyoDayGuide />
      <DaySchedule
        alternatives={
          <AlternativeSlots
            mainTabLabels={{ 早上: "好天：22番＋Z90" }}
            mainTabDetails={{ 早上: "蔵王ロープウェイ山麓駅、樹氷高原駅、地蔵山頂駅" }}
            mainTabImages={{ 早上: supportPhotos.juhyo }}
            mainExtras={{ 早上: <JuhyoTicketExtras /> }}
            supplements={
              [
                {
                  label: "早上",
                  children: (
                    <>
                      <AlternativeActivity kind="trip" {...juhyoEastDirectMeta}>
                        <JuhyoEastDirectPlan />
                      </AlternativeActivity>
                      <AlternativeActivity kind="trip" {...juhyoOnsenTownMeta}>
                        <JuhyoOnsenTownPlan />
                      </AlternativeActivity>
                    </>
                  ),
                },
              ]
            }
          />
        }
        timeline={
          <TimelinePeriods
            periods={
              [
                { label: "早上", items: juhyoMainMorningItems },
                { label: "下午", continueMainFrom: "早上", items: juhyoMainAfternoonItems },
              {
                label: "晚上",
                items: [
                  {
                    title: "たんや善治郎 仙台駅前本店吃牛舌",
                    description: "約 18:40 回酒店後",
                    detail: (
                      <>
                        <TimeList
                          times={[
                            "營業 11:00–23:00，料理 LO 22:30",
                            "酒店西口徒歩約 5–8 分（估算，含 5F）",
                            "樹冰異日較疲，選近路；味太助 LO 20:30 這天較緊",
                          ]}
                        />
                        <ShareLinks links={[{ href: refs.zenjiroReview.href, label: refs.zenjiroReview.title }]} />
                      </>
                    ),
                    link: { href: refs.mapsHotelZenjiro.href, label: "Google 地圖：酒店步行至善治郎駅前本店" },
                  },
                ],
              },
              ]
            }
          />
        }
        mustBuy={<MustBuy items={juhyoGoodsItems} />}
      />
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
          refs.mapsHotelEast76,
          refs.mapsZaoBusTerminal,
          refs.mapsZaoRopeway,
          refs.mapsZaoWalk,
          refs.zao36Shop,
          refs.zenjiroShops,
          refs.zenjiroReview,
          refs.mapsHotelZenjiro,
          refs.zaoOnsenAbout,
          refs.zaoOnsenGourmet,
          refs.chottoFeelTheZao,
          refs.yamagataBusFare2024,
          refs.mapsTakayuDori,
          refs.mapsKawaraya,
          refs.mapsChotto,
          refs.mapsTakayuParlor,
          refs.mapsShirakaba,
          refs.kawarayaOfficial,
          refs.shirakabaOfficial,
          refs.zaoInfoCenter,
        ]}
      />
    </DayPanel>
  );
}

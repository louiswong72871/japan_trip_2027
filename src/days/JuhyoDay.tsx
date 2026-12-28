import { AlternativeActivity, AlternativeSlots, DaySchedule } from "../components/Alternatives";
import { MustBuy } from "../components/MustBuy";
import { DayPanel } from "../components/DayPanel";
import { ShareLinks } from "../components/ShareLinks";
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
      <DaySchedule
        alternatives={
          <AlternativeSlots
            reminders={[{ label: "早上", children: <JuhyoDayGuide /> }]}
            mainTabLabels={{ 早上: "好天・上山看樹冰" }}
            mainTabDetails={{ 早上: "05:45 出門・西口 22 番轉 Z90" }}
            mainTabImages={{ 早上: supportPhotos.juhyo }}
            mainExtras={{ 早上: <JuhyoTicketExtras /> }}
            supplements={
              [
                {
                  label: "早上",
                  children: (
                    <>
                      <AlternativeActivity kind="trip" {...juhyoOnsenTownMeta}>
                        <JuhyoOnsenTownPlan />
                      </AlternativeActivity>
                      <AlternativeActivity kind="trip" {...juhyoEastDirectMeta}>
                        <JuhyoEastDirectPlan />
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
                    highlight: true,
                    guideTime: "約 18:40 出發",
                    title: "たんや善治郎 仙台駅前本店吃牛舌",
                    foodName: "牛舌",
                    description: "回酒店後約 18:40 出發，按回程調整",
                    detail: (
                      <>
                        <TimeList
                          times={[
                            "營業 11:00–23:00，料理 LO 22:30",
                            "仙台駅西口步行約 2 分",
                            "味太助備選，最後點餐 20:30",
                          ]}
                        />
                        <ShareLinks links={[{ href: refs.zenjiroReview.href, label: refs.zenjiroReview.title }]} />
                      </>
                    ),
                    link: { href: refs.mapsHotelZenjiro.href, label: "Google 地圖：酒店步行至善治郎駅前本店" },
                  },
                  { title: "回到酒店", description: "善治郎經仙台駅西口步行約 5 分，另加上落樓時間" },
                ],
              },
              ]
            }
          />
        }
        mustBuy={<MustBuy items={juhyoGoodsItems} />}
      />
    </DayPanel>
  );
}

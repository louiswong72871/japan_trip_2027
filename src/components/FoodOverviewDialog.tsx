import { CopyName } from "./CopyName";
import { FoodGloss } from "./FoodGloss";
import { FoodPhotoSlot } from "./ContentPhoto";
import { ModalDialog } from "./ModalDialog";
import { foodOverviewGroups, type FoodOverviewItem } from "../data/foodOverview";

type JumpProps = { onJumpDay: (id: FoodOverviewItem["dayId"]) => void };

function FoodOverviewRow({ item, onJumpDay }: JumpProps & { item: FoodOverviewItem }) {
  const overviewExtra = (
    <>
      {item.mustEat ? (
        <span className="food-overview-line">
          <span className="food-overview-key">必吃</span>
          <span className="food-overview-must"><CopyName name={item.mustEat} /><FoodGloss name={item.mustEat} /></span>
        </span>
      ) : null}
      <span className="food-overview-days">
        {item.days.map(day => (
          <button key={day.dayId} type="button" onClick={() => onJumpDay(day.dayId)}>
            {day.date}{day.alternative && "（備選）"}
          </button>
        ))}
      </span>
    </>
  );
  return (
    <li className="food-overview-row">
      <div className="food-overview-link" data-has-photo={!!item.image} data-food-overview-id={item.id} data-day={item.dayId}>
        <span className="food-overview-main content-photo-row">
          <span className="food-overview-copy content-photo-copy min-w-0">
            <span className="food-overview-shop"><CopyName name={item.shop} /></span>
            <span className="food-overview-line">
              <span className="food-overview-key">地點</span>
              <span className="food-overview-location">{item.location}</span>
            </span>
          </span>
          <FoodPhotoSlot image={item.image} placeholder={item.shop} />
        </span>
        <span className="food-overview-below photo-below-full">{overviewExtra}</span>
      </div>
    </li>
  );
}

export function FoodOverviewList({ onJumpDay }: JumpProps) {
  return (
    <div className="flex flex-col gap-6">
      {foodOverviewGroups.map((group) => (
        <section key={group.id} aria-labelledby={`food-overview-${group.id}`} data-food-overview-group={group.id}>
          <h3 id={`food-overview-${group.id}`} className="ticket-section-title">
            {group.label}
          </h3>
          <ul className="food-overview-list mt-2">
            {group.items.map((item) => (
              <FoodOverviewRow key={item.id} item={item} onJumpDay={onJumpDay} />
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

export function FoodOverviewDialog({
  open,
  onClose,
  onJumpDay,
}: JumpProps & {
  open: boolean;
  onClose: () => void;
}) {
  return (
    <ModalDialog open={open} title="食物總覽" onClose={onClose} maxWidth="36rem">
      <FoodOverviewList onJumpDay={id => { onClose(); onJumpDay(id); }} />
    </ModalDialog>
  );
}

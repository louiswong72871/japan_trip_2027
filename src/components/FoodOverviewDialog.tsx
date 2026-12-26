import { FoodPhotoSlot } from "./ContentPhoto";
import { ModalDialog } from "./ModalDialog";
import { foodOverviewGroups, type FoodOverviewItem } from "../data/foodOverview";
import type { DayId } from "../data/pages";

function dayText(item: FoodOverviewItem) {
  return item.days
    .map((day) => (day.alternative ? `${day.date}（備選）` : day.date))
    .join("、");
}

function FoodOverviewRow({
  item,
  onJump,
}: {
  item: FoodOverviewItem;
  onJump: (id: DayId) => void;
}) {
  const target = item.days.find((day) => day.dayId === item.dayId);
  const overviewExtra = (
    <>
      {item.mustEat ? (
        <span className="food-overview-line">
          <span className="food-overview-key">必吃</span>
          <span className="food-overview-must">{item.mustEat}</span>
        </span>
      ) : null}
      <span className="food-overview-days">{dayText(item)}</span>
    </>
  );
  return (
    <li className="food-overview-row">
      <a
        href={`#${item.dayId}`}
        className="food-overview-link"
        data-food-overview-id={item.id}
        data-day={item.dayId}
        aria-label={`${item.shop}，${target?.date ?? ""}行程`}
        onClick={(event) => {
          if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
            return;
          }
          event.preventDefault();
          onJump(item.dayId);
        }}
      >
        <span className="food-overview-main content-photo-row">
          <span className="food-overview-copy content-photo-copy min-w-0">
            <span className="food-overview-shop">{item.shop}</span>
            <span className="food-overview-line">
              <span className="food-overview-key">地點</span>
              <span className="food-overview-location">{item.location}</span>
            </span>
          </span>
          <FoodPhotoSlot image={item.image} placeholder={item.shop} />
        </span>
        <span className="food-overview-below photo-below-full">{overviewExtra}</span>
      </a>
    </li>
  );
}

export function FoodOverviewList({ onJump }: { onJump: (id: DayId) => void }) {
  return (
    <div className="flex flex-col gap-6">
      {foodOverviewGroups.map((group) => (
        <section key={group.id} aria-labelledby={`food-overview-${group.id}`} data-food-overview-group={group.id}>
          <h3 id={`food-overview-${group.id}`} className="ticket-section-title">
            {group.label}
          </h3>
          <ul className="food-overview-list mt-2">
            {group.items.map((item) => (
              <FoodOverviewRow key={item.id} item={item} onJump={onJump} />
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
}: {
  open: boolean;
  onClose: () => void;
  onJumpDay: (id: DayId) => void;
}) {
  const jump = (id: DayId) => {
    onJumpDay(id);
    onClose();
  };

  return (
    <ModalDialog open={open} title="食物總覽" onClose={onClose} maxWidth="36rem">
      <FoodOverviewList onJump={jump} />
    </ModalDialog>
  );
}

import { useState, type KeyboardEvent } from "react";
import type { MustPayAmount, MustPayItem } from "../data/dayMustPay";
import {
  dayMoneyView,
  tripMoneyTotal,
  tripMoneyViews,
  type DayMoneyView,
  type UserMoneyRecord,
} from "../data/moneyRecords";
import { days, type DayId } from "../data/pages";
import { useDay } from "../hooks/useDay";
import { useMoneyRecord } from "../hooks/useMoneyRecord";
import { useSelectedOptions } from "../hooks/useSelectedOptions";
import { Button } from "./Button";
import { IconClose } from "./icons";
import { MoneyAmount, moneyLabel } from "./Money";
import { ModalDialog } from "./ModalDialog";
import { TextLink } from "./TextLink";
import { markStations } from "./Station";

export function AmountView({
  amount,
  showHkd = true,
}: {
  amount: MustPayAmount;
  showHkd?: boolean;
}) {
  if (amount.kind === "tba") {
    return <span className="day-must-pay-tba">未知</span>;
  }
  if (amount.kind === "range") {
    return (
      <MoneyAmount
        range={{ min: amount.min, max: amount.max }}
        approx={amount.approx !== false}
        showHkd={showHkd}
      />
    );
  }
  return <MoneyAmount yen={amount.value} approx={amount.approx} showHkd={showHkd} />;
}

function TotalAmount({
  amount,
  hasTba = false,
}: {
  amount: MustPayAmount | null;
  hasTba?: boolean;
}) {
  if (!amount || amount.kind === "tba") {
    return <span className="day-must-pay-tba">未知</span>;
  }
  if (hasTba) {
    if (amount.kind === "yen") {
      return <AmountView amount={{ ...amount, approx: true }} showHkd={false} />;
    }
    if (amount.kind === "range") {
      return <AmountView amount={{ ...amount, approx: true }} showHkd={false} />;
    }
  }
  return <AmountView amount={amount} showHkd={false} />;
}

export function MustPayFee({ item }: { item: MustPayItem }) {
  return (
    <p className="timeline-must-pay">
      <span className="day-must-pay-purpose">
        {item.href ? <TextLink href={item.href}>{markStations(item.purpose)}</TextLink> : markStations(item.purpose)}
      </span>
      <span className="day-must-pay-value">
        <AmountView amount={item.amount} />
        {item.note ? (
          <span className="day-must-pay-note">（{moneyLabel(item.note)}）</span>
        ) : null}
      </span>
    </p>
  );
}

function moneyRecordNote(item: MustPayItem): string | undefined {
  if (!item.note) {
    return undefined;
  }
  // Cash payment is marked left of the name; do not also trail （現場現金）.
  if (item.cash && /現金/.test(item.note)) {
    return undefined;
  }
  return item.note;
}

function MoneyItemRow({
  item,
  onRemove,
  removeLabel,
}: {
  item: MustPayItem;
  onRemove?: () => void;
  removeLabel?: string;
}) {
  const note = moneyRecordNote(item);
  return (
    <li>
      <span className="day-must-pay-purpose">
        {item.cash ? <span className="day-must-pay-cash">現金</span> : null}
        {item.href ? <TextLink href={item.href}>{markStations(item.purpose)}</TextLink> : markStations(item.purpose)}
      </span>
      <span className="day-must-pay-value">
        <span className="day-must-pay-amount-block">
          <AmountView amount={item.amount} showHkd={false} />
          {note ? (
            <span className="day-must-pay-note">（{moneyLabel(note)}）</span>
          ) : null}
        </span>
        {onRemove && removeLabel ? (
          <button
            type="button"
            className="todo-remove"
            aria-label={`刪除「${removeLabel}」`}
            onClick={onRemove}
          >
            <IconClose width={16} height={16} />
          </button>
        ) : null}
      </span>
    </li>
  );
}

export function MustPayList({
  items,
  userRecords = [],
  emptyText = "這條路線沒有已列必付",
  onRemove,
}: {
  items: MustPayItem[];
  userRecords?: UserMoneyRecord[];
  emptyText?: string;
  onRemove?: (id: string) => void;
}) {
  if (items.length === 0 && userRecords.length === 0) {
    return <p className="money-record-empty">{emptyText}</p>;
  }
  return (
    <ul className="day-must-pay-list">
      {items.map((item) => (
        <MoneyItemRow key={`planned:${item.purpose}`} item={item} />
      ))}
      {userRecords.map((record) => (
        <MoneyItemRow
          key={record.id}
          item={{ purpose: record.purpose, amount: { kind: "yen", value: record.yen } }}
          onRemove={onRemove ? () => onRemove(record.id) : undefined}
          removeLabel={record.purpose}
        />
      ))}
    </ul>
  );
}

function MoneyRow({
  label,
  amount,
  hasTba = false,
}: {
  label: string;
  amount: MustPayAmount | null;
  hasTba?: boolean;
}) {
  return (
    <p className="money-record-row">
      <span className="day-must-pay-purpose">{markStations(label)}</span>
      <span className="day-must-pay-value">
        <TotalAmount amount={amount} hasTba={hasTba} />
      </span>
    </p>
  );
}

function dayLabel(dayId: DayId): string {
  return days.find((day) => day.id === dayId)?.label ?? dayId;
}

function planHint(view: DayMoneyView): string | null {
  if (view.plan && (view.dayId === "ginzan" || view.dayId === "juhyo")) {
    return view.plan.label;
  }
  return null;
}

function DayMoneyAddForm({ dayId }: { dayId: DayId }) {
  const { addRecord } = useMoneyRecord();
  const [purpose, setPurpose] = useState("");
  const [yen, setYen] = useState("");

  const submit = () => {
    if (addRecord(dayId, purpose, yen)) {
      setPurpose("");
      setYen("");
    }
  };

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") {
      event.preventDefault();
      submit();
    }
  };

  return (
    <div className="day-money-add">
      <input
        type="text"
        value={purpose}
        onChange={(event) => setPurpose(event.target.value)}
        onKeyDown={onKeyDown}
        placeholder="用途"
        aria-label="用途"
        className="nb-input day-money-purpose-input min-w-0 flex-1 text-base"
      />
      <input
        type="text"
        inputMode="numeric"
        value={yen}
        onChange={(event) => setYen(event.target.value)}
        onKeyDown={onKeyDown}
        placeholder="日圓金額"
        aria-label="日圓金額"
        className="nb-input day-money-yen-input text-base"
      />
      <Button variant="primary" onClick={submit}>
        新增
      </Button>
    </div>
  );
}

export function DayMoneySection() {
  const day = useDay();
  const options = useSelectedOptions();
  const record = useMoneyRecord();
  const view = dayMoneyView(day.id, options, record.records);
  return (
    <section className="day-money" aria-labelledby={`money-${day.id}`}>
      <button
        type="button"
        className="day-must-pay-trigger"
        aria-haspopup="dialog"
        aria-expanded={record.open && record.focusDay === day.id}
        onClick={() => record.openDay(day.id)}
      >
        <span id={`money-${day.id}`} className="day-must-pay-trigger-label">
          當日必付
        </span>
        <span className="day-must-pay-value">
          {view.isEmpty ? null : <TotalAmount amount={view.total} hasTba={view.hasTba} />}
        </span>
      </button>
    </section>
  );
}

export function DayMenuMoneyButton({ onOpen }: { onOpen?: () => void } = {}) {
  const record = useMoneyRecord();
  return (
    <button
      type="button"
      className="day-menu-money-btn"
      aria-haspopup="dialog"
      aria-expanded={record.open}
      aria-pressed={record.open}
      onClick={() => {
        onOpen?.();
        record.openTrip();
      }}
    >
      <span className="day-menu-money-label">費用紀錄</span>
    </button>
  );
}

function DayTotalHead({ view }: { view: DayMoneyView }) {
  const hint = planHint(view);
  return (
    <div className="money-record-day-head">
      <span className="money-record-day-name">
        {dayLabel(view.dayId)}
        {hint ? <span className="money-record-day-plan">{hint}</span> : null}
      </span>
      <span className="day-must-pay-value">
        {view.isEmpty ? (
          <span className="day-must-pay-tba">沒有已列項</span>
        ) : (
          <TotalAmount amount={view.total} hasTba={view.hasTba} />
        )}
      </span>
    </div>
  );
}

export function MoneyRecordView({
  focusDay,
  onJumpDay,
}: {
  focusDay: DayId | null;
  onJumpDay?: (id: DayId) => void;
}) {
  const options = useSelectedOptions();
  const record = useMoneyRecord();

  if (focusDay) {
    const view = dayMoneyView(focusDay, options, record.records);
    return (
      <div className="money-record-day" data-money-day={view.dayId}>
        <DayTotalHead view={view} />
        <div className="money-record-day-body">
          <MustPayList
            items={view.plannedItems}
            userRecords={view.userRecords}
            emptyText="這天還沒有費用紀錄"
            onRemove={record.removeRecord}
          />
          <DayMoneyAddForm dayId={focusDay} />
        </div>
      </div>
    );
  }

  const views = tripMoneyViews(options, record.records);
  const trip = tripMoneyTotal(views);
  return (
    <>
      <MoneyRow label="全程" amount={trip.total} hasTba={trip.hasTba} />
      <ul className="money-record-days">
        {views.map((view) => (
          <li key={view.dayId} className="money-record-day" data-money-day={view.dayId}>
            <DayTotalHead view={view} />
            <div className="money-record-day-body">
              <MustPayList
                items={view.plannedItems}
                userRecords={view.userRecords}
                emptyText="這天還沒有費用紀錄"
                onRemove={record.removeRecord}
              />
              {onJumpDay ? (
                <button
                  type="button"
                  className="ticket-day-jump money-record-jump"
                  onClick={() => {
                    onJumpDay(view.dayId);
                    record.close();
                  }}
                >
                  前往該日
                </button>
              ) : null}
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}

export function MoneyRecordDialog({
  onJumpDay,
}: {
  onJumpDay?: (id: DayId) => void;
}) {
  const record = useMoneyRecord();
  const title = record.focusDay
    ? `${dayLabel(record.focusDay)} · 當日必付 · 每人（大人）`
    : "費用紀錄 · 每人（大人）";

  return (
    <ModalDialog open={record.open} title={title} onClose={record.close} maxWidth="36rem">
      <MoneyRecordView focusDay={record.focusDay} onJumpDay={onJumpDay} />
    </ModalDialog>
  );
}

import { TextLink } from "./TextLink";
import {
  dayMustPay,
  type MustPayAmount,
  type MustPayItem,
  type MustPayPlan,
} from "../data/dayMustPay";
import type { DayId } from "../data/pages";
import { MoneyAmount, moneyLabel } from "./Money";

function addAmounts(
  left: MustPayAmount | null,
  item: MustPayAmount,
): MustPayAmount | null {
  if (item.kind === "tba") {
    return left;
  }
  if (left == null) {
    return item;
  }
  if (left.kind === "tba") {
    return item;
  }
  if (left.kind === "yen" && item.kind === "yen") {
    return {
      kind: "yen",
      value: left.value + item.value,
      approx: Boolean(left.approx || item.approx),
    };
  }
  const min =
    (left.kind === "range" ? left.min : left.value) +
    (item.kind === "range" ? item.min : item.value);
  const max =
    (left.kind === "range" ? left.max : left.value) +
    (item.kind === "range" ? item.max : item.value);
  const approx =
    (left.kind === "yen" && left.approx) || (item.kind === "yen" && item.approx);
  if (min === max) {
    return { kind: "yen", value: min, approx };
  }
  return { kind: "range", min, max };
}

function planTotal(items: MustPayItem[]): MustPayAmount | null {
  return items.reduce<MustPayAmount | null>(
    (sum, item) => addAmounts(sum, item.amount),
    null,
  );
}

function AmountView({ amount }: { amount: MustPayAmount }) {
  if (amount.kind === "tba") {
    return <span className="day-must-pay-tba">出發前再對</span>;
  }
  if (amount.kind === "range") {
    return <MoneyAmount range={{ min: amount.min, max: amount.max }} />;
  }
  return <MoneyAmount yen={amount.value} approx={amount.approx} />;
}

function PlanBlock({ plan, heading }: { plan: MustPayPlan; heading?: string }) {
  const total = planTotal(plan.items);
  const hasTba = plan.items.some((item) => item.amount.kind === "tba");
  return (
    <div className="day-must-pay-plan">
      {heading ? <h4 className="day-must-pay-plan-title">{heading}</h4> : null}
      <ul className="day-must-pay-list">
        {plan.items.map((item) => (
          <li key={item.purpose}>
            <span className="day-must-pay-purpose">
              {item.href ? <TextLink href={item.href}>{item.purpose}</TextLink> : item.purpose}
            </span>
            <span className="day-must-pay-value">
              <AmountView amount={item.amount} />
              {item.note ? (
                <span className="day-must-pay-note">（{moneyLabel(item.note)}）</span>
              ) : null}
            </span>
          </li>
        ))}
      </ul>
      {total && total.kind !== "tba" ? (
        <p className="day-must-pay-total">
          已知合計（每人）
          {hasTba ? "，不含未核實項" : null}：
          <AmountView amount={total} />
        </p>
      ) : (
        <p className="day-must-pay-total">已知合計：出發前再對</p>
      )}
    </div>
  );
}

export function DayMustPay({
  dayId,
  planId,
}: {
  dayId: DayId;
  planId?: string;
}) {
  const entry = dayMustPay[dayId];
  if (!entry) {
    return null;
  }
  const plans = planId
    ? entry.plans.filter((plan) => plan.id === planId)
    : entry.plans;
  if (plans.length === 0) {
    return null;
  }
  const showPlanLabels = plans.length > 1 || Boolean(planId);
  return (
    <section className="day-must-pay nb-card" aria-label="當日必付 · 每人（大人）">
      <h3 className="day-must-pay-title">當日必付 · 每人（大人）</h3>
      {plans.map((plan) => (
        <PlanBlock
          key={plan.id}
          plan={plan}
          heading={showPlanLabels ? plan.label : undefined}
        />
      ))}
    </section>
  );
}

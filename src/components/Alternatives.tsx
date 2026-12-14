import {
  Children,
  createContext,
  Fragment,
  isValidElement,
  useCallback,
  useContext,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactElement,
  type ReactNode,
} from "react";
import { useDay } from "../hooks/useDay";
import type { TimelinePhoto } from "./ContentPhoto";
import { useSelectedOptions } from "../hooks/useSelectedOptions";
import type { AlternativeSlotLabel as SlotLabel } from "../data/selectedOptions";
import { MustBuy, PeriodFoods, foodsForPeriod, type FoodDedupeStop, type MustBuyEntry } from "./MustBuy";
import { TabPanelMotion } from "./TabPanelMotion";
import { isGoogleMapsUrl, MapIconLink, TextLink } from "./TextLink";
import { markStations, markStationsIn } from "./Station";

export type AlternativeSlotLabel = SlotLabel;

export type AlternativeKind = "trip" | "restaurant";

export type VisitMode = "self" | "tour";

export type VisitModeBranch = {
  id: string;
  children: ReactNode;
};

export type VisitModePeriodContent = {
  label: AlternativeSlotLabel;
  remarks?: ReactNode;
  self: VisitModeBranch;
  tour: VisitModeBranch;
};

export type VisitModeGroup = {
  attractionId: string;
  /** Main-line mode used when nothing is saved for this attraction. */
  defaultMode: VisitMode;
  periods: VisitModePeriodContent[];
};

export function resolveVisitSelection(args: {
  savedId: string | null;
  selfId: string;
  tourId: string;
  defaultMode: VisitMode;
}): { mode: VisitMode; id: string } {
  if (args.savedId === args.selfId) {
    return { mode: "self", id: args.selfId };
  }
  if (args.savedId === args.tourId) {
    return { mode: "tour", id: args.tourId };
  }
  if (args.defaultMode === "self") {
    return { mode: "self", id: args.selfId };
  }
  return { mode: "tour", id: args.tourId };
}

export type PeriodBlock = {
  label: AlternativeSlotLabel;
  children: ReactNode;
};

type AlternativeSlotsProps = {
  visitModes?: VisitModeGroup[];
  reminders?: PeriodBlock[];
  supplements?: PeriodBlock[];
  mainTabLabels?: Partial<Record<AlternativeSlotLabel, string>>;
  mainTabDetails?: Partial<Record<AlternativeSlotLabel, string>>;
  mainTabImages?: Partial<Record<AlternativeSlotLabel, TimelinePhoto>>;
  mainExtras?: Partial<Record<AlternativeSlotLabel, ReactNode>>;
};

function elementType(node: ReactNode): unknown {
  return isValidElement(node) ? node.type : null;
}

function elementProps<T>(node: ReactNode): T | null {
  if (!isValidElement(node)) {
    return null;
  }
  return node.props as T;
}

function getMustBuyItems(node: ReactNode): MustBuyEntry[] {
  if (elementType(node) !== MustBuy) {
    return [];
  }
  return elementProps<{ items?: MustBuyEntry[] }>(node)?.items ?? [];
}

function getAlternativePlan(node: ReactNode): AlternativeSlotsProps {
  if (elementType(node) !== AlternativeSlots) {
    return {};
  }
  return elementProps<AlternativeSlotsProps>(node) ?? {};
}

export type PeriodAddonValue = {
  visitModes: VisitModeGroup[];
  reminders: PeriodBlock[];
  supplements: PeriodBlock[];
  foods: MustBuyEntry[];
  mainTabLabels: Partial<Record<AlternativeSlotLabel, string>>;
  mainTabDetails: Partial<Record<AlternativeSlotLabel, string>>;
  mainTabImages: Partial<Record<AlternativeSlotLabel, TimelinePhoto>>;
  mainExtras: Partial<Record<AlternativeSlotLabel, ReactNode>>;
};

const PeriodAddonContext = createContext<PeriodAddonValue | null>(null);

export function usePeriodAddon() {
  return useContext(PeriodAddonContext);
}

export function visitModeForPeriod(
  groups: VisitModeGroup[],
  label: AlternativeSlotLabel,
): {
  attractionId: string;
  defaultMode: VisitMode;
  period: VisitModePeriodContent;
  isFirstPeriod: boolean;
} | null {
  for (const group of groups) {
    const period = group.periods.find((item) => item.label === label);
    if (period) {
      return {
        attractionId: group.attractionId,
        defaultMode: group.defaultMode,
        period,
        isFirstPeriod: group.periods[0]?.label === label,
      };
    }
  }
  return null;
}

export function blocksForPeriod(
  blocks: PeriodBlock[],
  label: AlternativeSlotLabel,
): PeriodBlock[] {
  return blocks.filter((block) => block.label === label);
}

export function periodHasContent(args: {
  itemCount: number;
  addon: PeriodAddonValue | null;
  label: AlternativeSlotLabel;
  dayStops?: FoodDedupeStop[];
}): boolean {
  if (args.itemCount > 0) {
    return true;
  }
  const addon = args.addon;
  if (!addon) {
    return false;
  }
  return (
    visitModeForPeriod(addon.visitModes, args.label) != null ||
    blocksForPeriod(addon.reminders, args.label).length > 0 ||
    blocksForPeriod(addon.supplements, args.label).length > 0 ||
    foodsForPeriod(addon.foods, args.label, args.dayStops ?? []).length > 0 ||
    addon.mainExtras[args.label] != null
  );
}

export function DaySchedule({
  timeline,
  alternatives,
  mustBuy,
}: {
  timeline: ReactNode;
  alternatives?: ReactNode;
  alternativesLabel?: string;
  mustBuy?: ReactNode;
}) {
  const plan = getAlternativePlan(alternatives);
  const addon: PeriodAddonValue = {
    visitModes: plan.visitModes ?? [],
    reminders: plan.reminders ?? [],
    supplements: plan.supplements ?? [],
    foods: getMustBuyItems(mustBuy),
    mainTabLabels: plan.mainTabLabels ?? {},
    mainTabDetails: plan.mainTabDetails ?? {},
    mainExtras: plan.mainExtras ?? {},
    mainTabImages: plan.mainTabImages ?? {},
  };

  return (
    <PeriodAddonContext.Provider value={addon}>
      {timeline}
    </PeriodAddonContext.Provider>
  );
}

const AlternativeSlotContext = createContext<AlternativeSlotLabel | null>(null);

export function useAlternativeSlot() {
  return useContext(AlternativeSlotContext);
}

const VisitAttractionContext = createContext<string | null>(null);

const AlternativeChoiceContext = createContext(false);

export function useAlternativeChoice() {
  return useContext(AlternativeChoiceContext);
}

type AlternativeSelectValue = {
  selected: boolean;
  toggle: () => void;
  titleId: string;
  showChoice: boolean;
  registerTimeline: (info: { hasTransport: boolean }) => () => void;
};

const AlternativeSelectContext = createContext<AlternativeSelectValue | null>(null);

export function useAlternativeSelect() {
  return useContext(AlternativeSelectContext);
}

export function AlternativeSlots({
  visitModes,
  reminders,
  supplements,
  mainTabLabels,
  mainTabDetails,
  mainTabImages,
  mainExtras,
}: AlternativeSlotsProps) {
  void visitModes;
  void reminders;
  void supplements;
  void mainTabLabels;
  void mainTabDetails;
  void mainTabImages;
  void mainExtras;
  return null;
}

const OptionIndexContext = createContext<number | null>(null);

function flattenSlotChildren(children: ReactNode): ReactNode[] {
  const result: ReactNode[] = [];
  const visit = (node: ReactNode) => {
    Children.forEach(node, (child) => {
      if (child == null || typeof child === "boolean") {
        return;
      }
      if (isValidElement(child) && child.type === Fragment) {
        visit((child.props as { children?: ReactNode }).children);
        return;
      }
      result.push(child);
    });
  };
  visit(children);
  return result;
}

export type AlternativeActivityProps = {
  id: string;
  title: string;
  tabLabel?: string;
  tabDetail?: string;
  tabImage?: TimelinePhoto;
  slot?: AlternativeSlotLabel;
  kind: AlternativeKind;
  link?: { href: string; label: string };
  /** Hide this trip chip when one of these sibling option ids is selected. */
  hideWhenSelected?: string[];
  children: ReactNode;
};

function isAlternativeActivityNode(
  node: ReactNode,
): node is ReactElement<AlternativeActivityProps> {
  return isValidElement(node) && node.type === AlternativeActivity;
}

function isRestaurantActivityNode(
  node: ReactNode,
): node is ReactElement<AlternativeActivityProps> {
  return isAlternativeActivityNode(node) && node.props.kind === "restaurant";
}

export function periodTripActivities(
  supplements: PeriodBlock[],
  label: AlternativeSlotLabel,
): ReactElement<AlternativeActivityProps>[] {
  const result: ReactElement<AlternativeActivityProps>[] = [];
  for (const block of blocksForPeriod(supplements, label)) {
    for (const node of flattenSlotChildren(block.children)) {
      if (isAlternativeActivityNode(node) && node.props.kind === "trip") {
        result.push(node);
      }
    }
  }
  return result;
}

export function periodTripTabState(args: {
  supplements: PeriodBlock[];
  label: AlternativeSlotLabel;
  savedId: string | null;
}): {
  activities: ReactElement<AlternativeActivityProps>[];
  selectedId: string | null;
  selectedActivity: ReactElement<AlternativeActivityProps> | null;
} {
  const allActivities = periodTripActivities(args.supplements, args.label);
  const selectedActivity =
    args.savedId == null
      ? null
      : (allActivities.find((item) => item.props.id === args.savedId) ?? null);
  const activities = allActivities.filter((item) => {
    const hideWhen = item.props.hideWhenSelected;
    if (!hideWhen?.length || !args.savedId) {
      return true;
    }
    return !hideWhen.includes(args.savedId);
  });
  return {
    activities,
    selectedId: selectedActivity ? selectedActivity.props.id : null,
    selectedActivity,
  };
}

function partitionSlotChildren(children: ReactNode): {
  leading: ReactNode[];
  options: ReactNode[];
} {
  const leading: ReactNode[] = [];
  const options: ReactNode[] = [];
  let seenOption = false;
  for (const node of flattenSlotChildren(children)) {
    if (isAlternativeActivityNode(node)) {
      seenOption = true;
      options.push(node);
      continue;
    }
    if (seenOption) {
      options.push(node);
    } else {
      leading.push(node);
    }
  }
  return { leading, options };
}

function groupSlotOptions(options: ReactNode[]): { kind: AlternativeKind; nodes: ReactNode[] }[] {
  const groups: { kind: AlternativeKind; nodes: ReactNode[] }[] = [];
  for (const node of options) {
    const kind: AlternativeKind = isRestaurantActivityNode(node) ? "restaurant" : "trip";
    const last = groups.at(-1);
    if (last && last.kind === kind) {
      last.nodes.push(node);
    } else {
      groups.push({ kind, nodes: [node] });
    }
  }
  return groups;
}

function SlotOptions({ children }: { children: ReactNode }) {
  const { leading, options } = partitionSlotChildren(children);
  const groups = groupSlotOptions(options);
  return (
    <div className="space-y-5">
      {leading.length > 0 ? <div className="space-y-3">{leading}</div> : null}
      {groups.map((group, index) => (
        <div
          key={`${group.kind}-${index}`}
          className={group.kind === "restaurant" ? "restaurant-options-grid" : "trip-options-stack"}
        >
          {group.nodes}
        </div>
      ))}
    </div>
  );
}

const VISIT_TABS = [
  { mode: "self" as const, label: "自行前往" },
  { mode: "tour" as const, label: "報團前往" },
] as const;

export function VisitModePair({
  attractionId,
  defaultMode,
  period,
  remarks,
  self,
  tour,
  showTabs = true,
}: {
  attractionId: string;
  defaultMode: VisitMode;
  period: AlternativeSlotLabel;
  remarks?: ReactNode;
  self: VisitModeBranch;
  tour: VisitModeBranch;
  showTabs?: boolean;
}) {
  const day = useDay();
  const options = useSelectedOptions();
  const tablistId = useId();
  const resolved = resolveVisitSelection({
    savedId: options.selectedVisitId({ dayId: day.id, attractionId }),
    selfId: self.id,
    tourId: tour.id,
    defaultMode,
  });
  const selectedBranch = resolved.mode === "self" ? self : tour;
  const panelId = `${tablistId}-panel`;

  const selectMode = useCallback(
    (mode: VisitMode) => {
      options.selectVisit({
        id: mode === "self" ? self.id : tour.id,
        dayId: day.id,
        attractionId,
      });
    },
    [attractionId, day.id, options, self.id, tour.id],
  );

  const onTabListKeyDown = useCallback(
    (event: KeyboardEvent<HTMLDivElement>) => {
      const order: VisitMode[] = ["self", "tour"];
      const index = order.indexOf(resolved.mode);
      if (event.key === "ArrowRight" || event.key === "ArrowDown") {
        event.preventDefault();
        selectMode(order[(index + 1) % order.length] ?? "self");
        return;
      }
      if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
        event.preventDefault();
        selectMode(order[(index + order.length - 1) % order.length] ?? "self");
        return;
      }
      if (event.key === "Home") {
        event.preventDefault();
        selectMode("self");
        return;
      }
      if (event.key === "End") {
        event.preventDefault();
        selectMode("tour");
      }
    },
    [resolved.mode, selectMode],
  );

  const panel = (
    <AlternativeSlotContext.Provider value={period}>
      <TabPanelMotion
        activeKey={resolved.mode}
        className="visit-mode-panel"
        role={showTabs ? "tabpanel" : undefined}
        id={showTabs ? panelId : undefined}
        aria-labelledby={showTabs ? `${tablistId}-${resolved.mode}` : undefined}
        data-visit-mode={resolved.mode}
        data-visit-id={selectedBranch.id}
      >
        {selectedBranch.children}
      </TabPanelMotion>
    </AlternativeSlotContext.Provider>
  );

  if (!showTabs) {
    return (
      <section className="visit-mode-pair" aria-label={resolved.mode === "self" ? "自行前往" : "報團前往"}>
        {remarks ? <div className="mb-5 space-y-3">{remarks}</div> : null}
        {panel}
      </section>
    );
  }

  return (
    <section className="visit-mode-pair" aria-label="自行前往或報團前往">
      {remarks ? <div className="mb-5 space-y-3">{remarks}</div> : null}
      <div
        className="visit-mode-tabs"
        role="tablist"
        aria-label="自行前往或報團前往"
        onKeyDown={onTabListKeyDown}
      >
        {VISIT_TABS.map((tab) => {
          const selected = resolved.mode === tab.mode;
          const tabId = `${tablistId}-${tab.mode}`;
          return (
            <button
              key={tab.mode}
              type="button"
              role="tab"
              id={tabId}
              className="visit-mode-tab"
              aria-selected={selected}
              aria-controls={panelId}
              tabIndex={selected ? 0 : -1}
              data-selected={selected ? "true" : "false"}
              data-visit-mode={tab.mode}
              onClick={() => selectMode(tab.mode)}
            >
              {selected ? (
                <span className="visit-mode-tab-tick" aria-hidden="true">
                  ✓
                </span>
              ) : null}
              {tab.label}
            </button>
          );
        })}
      </div>
      {panel}
    </section>
  );
}

const MAIN_TRIP_TAB = "__main__";

export function PeriodTripTabs({
  activities,
  label,
  mainLabel = "主線",
  mainDetail,
  mainImage,
}: {
  activities: ReactElement<AlternativeActivityProps>[];
  label: AlternativeSlotLabel;
  mainLabel?: string;
  mainDetail?: string;
  mainImage?: TimelinePhoto;
}) {
  const day = useDay();
  const options = useSelectedOptions();
  const tablistId = useId();
  const savedId = options.selectedId(day.id, label);
  // Unknown or deleted saved ids (e.g. a removed 1/17 Harry tab) fall back to 主線.
  const selectedId =
    savedId && activities.some((item) => item.props.id === savedId) ? savedId : MAIN_TRIP_TAB;
  const panelId = `${tablistId}-panel`;
  const tabs = [
    { id: MAIN_TRIP_TAB, name: mainLabel, detail: mainDetail ?? "", image: mainImage },
    ...activities.map((item) => ({
      id: item.props.id,
      name: item.props.tabLabel ?? item.props.title,
      detail: item.props.tabDetail ?? "",
      image: item.props.tabImage,
    })),
  ];

  const selectTab = useCallback(
    (id: string) => {
      if (id === MAIN_TRIP_TAB) {
        options.clearSlot(day.id, label);
        return;
      }
      options.select(id, day.id, label);
    },
    [day.id, label, options],
  );

  const onTabListKeyDown = useCallback(
    (event: KeyboardEvent<HTMLDivElement>) => {
      const order = tabs.map((tab) => tab.id);
      const index = order.indexOf(selectedId);
      const current = index < 0 ? 0 : index;
      if (event.key === "ArrowRight" || event.key === "ArrowDown") {
        event.preventDefault();
        selectTab(order[(current + 1) % order.length] ?? MAIN_TRIP_TAB);
        return;
      }
      if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
        event.preventDefault();
        selectTab(order[(current + order.length - 1) % order.length] ?? MAIN_TRIP_TAB);
        return;
      }
      if (event.key === "Home") {
        event.preventDefault();
        selectTab(order[0] ?? MAIN_TRIP_TAB);
        return;
      }
      if (event.key === "End") {
        event.preventDefault();
        selectTab(order[order.length - 1] ?? MAIN_TRIP_TAB);
      }
    },
    [selectTab, selectedId, tabs],
  );

  const scrollerRef = useRef<HTMLDivElement>(null);
  const [overflow, setOverflow] = useState<"none" | "start" | "end" | "both">("none");

  useLayoutEffect(() => {
    const el = scrollerRef.current;
    if (!el) {
      return;
    }
    const sync = () => {
      const can = el.scrollWidth > el.clientWidth + 1;
      const atStart = el.scrollLeft <= 1;
      const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 1;
      setOverflow(!can ? "none" : atStart ? "end" : atEnd ? "start" : "both");
    };
    sync();
    el.addEventListener("scroll", sync, { passive: true });
    const observer = new ResizeObserver(sync);
    observer.observe(el);
    for (const child of el.children) {
      observer.observe(child);
    }
    const selected = el.querySelector<HTMLElement>('[aria-selected="true"]');
    selected?.scrollIntoView({ inline: "nearest", block: "nearest" });
    return () => {
      el.removeEventListener("scroll", sync);
      observer.disconnect();
    };
  }, [tabs.length, selectedId]);

  if (activities.length === 0) {
    return null;
  }

  return (
    <div className="period-trip-tabs-wrap" data-overflow={overflow}>
      <div
        ref={scrollerRef}
        className="period-trip-tabs"
        role="tablist"
        aria-label="主線或備選活動"
        onKeyDown={onTabListKeyDown}
      >
        {tabs.map((tab) => {
          const selected = selectedId === tab.id;
          const tabId = `${tablistId}-${tab.id}`;
          const accessible = [selected ? "已選" : null, tab.name, tab.detail]
            .filter(Boolean)
            .join("，");
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              id={tabId}
              className="period-trip-tab"
              aria-label={accessible}
              aria-selected={selected}
              aria-controls={panelId}
              tabIndex={selected ? 0 : -1}
              data-selected={selected ? "true" : "false"}
              data-trip-tab={tab.id}
              onClick={() => selectTab(tab.id)}
            >
              <span className="period-trip-tab-top">
                {selected ? (
                  <span className="period-trip-tab-tick" aria-hidden="true">
                    ✓
                  </span>
                ) : null}
                <span className="period-trip-tab-name">{markStations(tab.name)}</span>
              </span>
              {tab.detail ? <span className="period-trip-tab-detail">{markStations(tab.detail)}</span> : null}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function PeriodReminders({
  label,
}: {
  label: AlternativeSlotLabel;
}) {
  const addon = usePeriodAddon();
  const blocks = addon ? blocksForPeriod(addon.reminders, label) : [];
  if (blocks.length === 0) {
    return null;
  }
  return (
    <section className="period-reminders" aria-label={`${label}交通與條件提醒`}>
      <h4 className="period-addon-heading">交通／條件提醒</h4>
      <AlternativeSlotContext.Provider value={label}>
        <AlternativeChoiceContext.Provider value={false}>
          <div className="space-y-5">
            {blocks.map((block, index) => (
              <div key={`${label}-reminder-${index}`}>{markStationsIn(block.children)}</div>
            ))}
          </div>
        </AlternativeChoiceContext.Provider>
      </AlternativeSlotContext.Provider>
    </section>
  );
}

function withoutTripActivities(children: ReactNode): ReactNode[] {
  return flattenSlotChildren(children).filter(
    (node) => !(isAlternativeActivityNode(node) && node.props.kind === "trip"),
  );
}

export function PeriodSupplements({
  label,
  excludeTripActivities = false,
}: {
  label: AlternativeSlotLabel;
  excludeTripActivities?: boolean;
}) {
  const addon = usePeriodAddon();
  const source = addon ? blocksForPeriod(addon.supplements, label) : [];
  const blocks = source
    .map((block) => ({
      ...block,
      children: excludeTripActivities ? withoutTripActivities(block.children) : flattenSlotChildren(block.children),
    }))
    .filter((block) => flattenSlotChildren(block.children).length > 0);
  const hasActivity = blocks.some((block) =>
    flattenSlotChildren(block.children).some(isAlternativeActivityNode),
  );
  if (blocks.length === 0) {
    return null;
  }
  return (
    <section className="period-supplements" aria-label={`${label}補充`}>
      <h4 className="period-addon-heading">補充</h4>
      <AlternativeSlotContext.Provider value={label}>
        <AlternativeChoiceContext.Provider value={hasActivity}>
          <div className="space-y-5">
            {blocks.map((block, index) => (
              <SlotOptions key={`${label}-supplement-${index}`}>{markStationsIn(block.children)}</SlotOptions>
            ))}
          </div>
        </AlternativeChoiceContext.Provider>
      </AlternativeSlotContext.Provider>
    </section>
  );
}

export function PeriodAddonSections({
  label,
  dayStops = [],
  mainPanel = null,
}: {
  label: AlternativeSlotLabel;
  dayStops?: FoodDedupeStop[];
  mainPanel?: ReactNode;
}) {
  const day = useDay();
  const options = useSelectedOptions();
  const addon = usePeriodAddon();
  const visit = addon ? visitModeForPeriod(addon.visitModes, label) : null;
  const trip = periodTripTabState({
    supplements: addon?.supplements ?? [],
    label,
    savedId: options.selectedId(day.id, label),
  });
  const tripTakes = trip.selectedActivity != null;
  const tripOrMain = tripTakes || (!visit && mainPanel != null);
  const panelKey = tripTakes ? (trip.selectedId ?? "trip") : "__main__";
  return (
    <>
      {tripOrMain ? (
        <AlternativeSlotContext.Provider value={label}>
          <AlternativeChoiceContext.Provider value={false}>
            <TabPanelMotion
              activeKey={panelKey}
              className={tripTakes ? "period-trip-panel trip-options-stack" : "period-trip-panel"}
              role={trip.activities.length > 0 ? "tabpanel" : undefined}
              data-trip-tab={tripTakes ? trip.selectedId ?? undefined : trip.activities.length > 0 ? MAIN_TRIP_TAB : undefined}
            >
              {tripTakes ? trip.selectedActivity : mainPanel}
            </TabPanelMotion>
          </AlternativeChoiceContext.Provider>
        </AlternativeSlotContext.Provider>
      ) : null}
      {visit && !tripTakes ? (
        <VisitModePair
          attractionId={visit.attractionId}
          defaultMode={visit.defaultMode}
          period={label}
          remarks={visit.period.remarks}
          self={visit.period.self}
          tour={visit.period.tour}
          showTabs={visit.isFirstPeriod}
        />
      ) : null}
      <PeriodReminders label={label} />
      <PeriodFoods period={label} items={addon?.foods ?? []} dayStops={dayStops} />
      <PeriodSupplements label={label} excludeTripActivities={trip.activities.length > 0} />
    </>
  );
}

export function AlternativeActivity({
  id,
  title,
  tabLabel: _tabLabel,
  tabDetail: _tabDetail,
  tabImage: _tabImage,
  slot: slotProp,
  kind,
  link,
  hideWhenSelected: _hideWhenSelected,
  children,
}: AlternativeActivityProps) {
  const titleId = useId();
  const labelId = useId();
  const day = useDay();
  const slotFromContext = useAlternativeSlot();
  const attractionId = useContext(VisitAttractionContext);
  const options = useSelectedOptions();
  const isChoiceSlot = useAlternativeChoice();
  const optionIndex = useContext(OptionIndexContext);
  const registerTimeline = useCallback((_info: { hasTransport: boolean }) => {
    return () => {};
  }, []);
  const slot = slotProp ?? slotFromContext;
  const selected = attractionId
    ? options.isVisitSelected({ id, dayId: day.id, attractionId })
    : slot
      ? options.isSelected(id, day.id, slot)
      : false;
  const showChoice = isChoiceSlot || optionIndex != null;
  const showTitleCheckbox = showChoice;
  const toggleSelected = useCallback(() => {
    if (attractionId) {
      options.toggleVisit({ id, dayId: day.id, attractionId });
      return;
    }
    if (!slot) {
      return;
    }
    options.toggle(id, day.id, slot);
  }, [attractionId, options, id, day.id, slot]);

  const selectValue = useMemo<AlternativeSelectValue>(
    () => ({
      selected,
      toggle: toggleSelected,
      titleId,
      showChoice,
      registerTimeline,
    }),
    [selected, toggleSelected, titleId, showChoice, registerTimeline],
  );

  if (!slot && !attractionId) {
    throw new Error("AlternativeActivity requires a slot prop or AlternativeSlots context");
  }

  const stopCardToggle = (event: { stopPropagation: () => void }) => {
    event.stopPropagation();
  };

  const selectedState = showChoice ? (selected ? "true" : "false") : "static";
  const cardClass =
    kind === "restaurant" ? "restaurant-option-card alt-option-card space-y-3" : "alt-option-card space-y-3";

  return (
    <AlternativeSelectContext.Provider value={selectValue}>
      <article className={cardClass} data-kind={kind} data-selected={selectedState}>
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0 flex-1">
            <div className="item-title-row">
              <h4 id={titleId} className="alt-activity-title min-w-0">
                {markStations(title)}
              </h4>
              {link && isGoogleMapsUrl(link.href) ? (
                <MapIconLink href={link.href} label={link.label} />
              ) : link ? (
                <TextLink href={link.href}>{markStations(link.label)}</TextLink>
              ) : null}
            </div>
          </div>
          {showTitleCheckbox ? (
            <label
              className="option-select-hit flex shrink-0 cursor-pointer items-center gap-2 text-sm font-bold"
              onClick={stopCardToggle}
              onPointerDown={stopCardToggle}
            >
              <input
                type="checkbox"
                checked={selected}
                onChange={toggleSelected}
                onClick={stopCardToggle}
                aria-labelledby={`${titleId} ${labelId}`}
              />
              <span id={labelId}>選用</span>
            </label>
          ) : null}
        </div>
        {markStationsIn(children)}
      </article>
    </AlternativeSelectContext.Provider>
  );
}

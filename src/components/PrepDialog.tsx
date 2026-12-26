import { Fragment, useState, type KeyboardEvent } from "react";
import { prepGroups, prepQtyText } from "../data/prep";
import { useBringItems } from "../hooks/useBringItems";
import { usePrep } from "../hooks/usePrep";
import { Button } from "./Button";
import { IconClose } from "./icons";
import { ModalDialog } from "./ModalDialog";
import { TextLink } from "./TextLink";

function BringAddForm({ onAdd }: { onAdd: (label: string) => boolean }) {
  const [draft, setDraft] = useState("");

  const submit = () => {
    if (onAdd(draft)) {
      setDraft("");
    }
  };

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") {
      event.preventDefault();
      submit();
    }
  };

  return (
    <div className="day-money-add prep-bring-add">
      <input
        type="text"
        value={draft}
        onChange={(event) => setDraft(event.target.value)}
        onKeyDown={onKeyDown}
        placeholder="要帶的東西"
        aria-label="要帶的東西"
        maxLength={100}
        className="nb-input day-money-purpose-input min-w-0 flex-1 text-base"
      />
      <Button variant="primary" onClick={submit}>
        新增
      </Button>
    </div>
  );
}

const clothingOrder: { label: string; ordered?: boolean; lines: string[] }[] = [
  {
    label: "上身",
    ordered: true,
    lines: ["高領發熱衣", "毛衣或厚帽 T", "輕羽絨", "防風防水外套"],
  },
  {
    label: "下身",
    ordered: true,
    lines: [
      "發熱褲",
      "樹冰、狐狸村、銀山晚上：外面加防風內刷毛褲",
      "東京、室內：可改穿長褲",
    ],
  },
  {
    label: "腳",
    lines: ["厚毛襪或羊毛襪，外面防水防滑雪靴；結冰路面再套防滑雪爪"],
  },
  {
    label: "頭和手",
    lines: ["防水保暖帽、面罩、防水手套；樹冰雪地加墨鏡"],
  },
];

export function PrepChecklist({
  isChecked,
  toggle,
}: {
  isChecked: (id: string) => boolean;
  toggle: (id: string) => void;
}) {
  const bring = useBringItems();

  return (
    <div className="flex flex-col gap-6">
      {prepGroups.map((group) => (
        <Fragment key={group.id}>
        <section aria-labelledby={`prep-${group.id}`}>
          <h3 id={`prep-${group.id}`} className="prep-section-title">
            {group.title}
          </h3>
          <ul className="record-check-list prep-section-list">
            {group.items.map((item) => {
              const done = isChecked(item.id);
              const qtyText = prepQtyText(item);
              const tone = done ? "text-ink/65" : "text-ink";
              return (
                <li key={item.id}>
                  <label
                    className="record-check-item record-check-item-prep"
                    data-status={done ? "confirmed" : "pending"}
                    data-prep-id={item.id}
                  >
                    <input
                      type="checkbox"
                      checked={done}
                      onChange={() => toggle(item.id)}
                      aria-label={
                        qtyText ? `要帶${item.label} ${qtyText}` : `要帶${item.label}`
                      }
                      className="size-4 shrink-0 cursor-pointer accent-fg"
                    />
                    <span className={`record-check-item-prep-label text-sm font-medium ${tone}`}>
                      {item.label}
                    </span>
                    {qtyText ? (
                      <span className={`record-check-item-prep-qty ${tone}`} aria-hidden="true">
                        {qtyText}
                      </span>
                    ) : null}
                  </label>
                </li>
              );
            })}
          </ul>
        </section>
        {group.id === "footwear" ? (
          <section aria-labelledby="prep-clothing-order" data-prep-section="clothing-order">
            <h3 id="prep-clothing-order" className="prep-section-title">
              穿着次序
            </h3>
            <ul className="record-check-list prep-section-list prep-coupon-list">
              {clothingOrder.map((part) => (
                <li key={part.label}>
                  <div className="record-check-item record-check-item-prep prep-coupon-item">
                    <span className="prep-coupon-text">
                      <span className="prep-order-part">{part.label}</span>
                      {part.ordered ? (
                        <ol className="prep-order-steps">
                          {part.lines.map((line) => (
                            <li key={line}>{line}</li>
                          ))}
                        </ol>
                      ) : (
                        part.lines.map((line) => (
                          <span key={line} className="prep-order-line">{line}</span>
                        ))
                      )}
                    </span>
                  </div>
                </li>
              ))}
              <li>
                <div className="record-check-item record-check-item-prep prep-coupon-item">
                  <span className="prep-coupon-text">
                    <span className="prep-order-part">樹冰褲子：要穿兩層</span>
                    <span className="prep-order-line">內層發熱褲，外層防風內刷毛褲，不要穿兩條普通長褲</span>
                    <span className="prep-order-line">清單裡發熱褲 2 條是輪換，不是同時穿兩條發熱褲</span>
                  </span>
                </div>
              </li>
            </ul>
          </section>
        ) : null}
        </Fragment>
      ))}

      <section aria-labelledby="prep-coupons">
        <h3 id="prep-coupons" className="prep-section-title">
          優惠券
        </h3>
        <ul className="record-check-list prep-section-list prep-coupon-list">
          <li>
            <div className="record-check-item record-check-item-prep prep-coupon-item">
              <span className="prep-coupon-text">
                <TextLink href="https://livejapan.com/public/operation/coupon/donki/ja.html">唐吉訶德優惠券</TextLink>
                <span className="prep-coupon-note">含稅滿 11,000 日圓最多減 5%，滿 33,000 日圓最多減 7%；出示網頁條碼，截圖無效</span>
              </span>
            </div>
          </li>
          <li>
            <div className="record-check-item record-check-item-prep prep-coupon-item">
              <span className="prep-coupon-text">
                <TextLink href="https://livejapan.com/public/operation/coupon/biccamera/ja.html">Bic Camera 優惠券</TextLink>
                <span className="prep-coupon-note">退稅之外再減 3–7%；有效至 2027-04-30</span>
              </span>
            </div>
          </li>
          <li>
            <div className="record-check-item record-check-item-prep prep-coupon-item">
              <span className="prep-coupon-text">
                <TextLink href="https://duty-free-japan.jp/narita/jp/content/7999-10.html">成田 JAPAN DUTY FREE 5% 券</TextLink>
                <span className="prep-coupon-note">有效至 2027-03-31；第 2 航廈本館店和衛星樓店都在安檢後</span>
              </span>
            </div>
          </li>
        </ul>
      </section>


      <section aria-labelledby="prep-lockers">
        <h3 id="prep-lockers" className="prep-section-title">
          寄物櫃
        </h3>
        <ul className="record-check-list prep-section-list prep-coupon-list">
          <li>
            <div className="record-check-item record-check-item-prep prep-coupon-item">
              <span className="prep-coupon-text">
                <TextLink href="https://www.jrbutsuryu.jregroup.ne.jp/business/baggage.html">仙台駅 BAGGAGE STORAGE+</TextLink>
                <span className="prep-coupon-note">3樓指定席券売機橫 · 9:30–19:00 · L≤160cm ¥1,000／LL&gt;160cm ¥2,000 · 19:00前取回</span>
              </span>
            </div>
          </li>
          <li>
            <div className="record-check-item record-check-item-prep prep-coupon-item">
              <span className="prep-coupon-text">
                <TextLink href="https://pocket.pulseapp.jp/lockers/sendai/">仙台駅西口 LW 櫃</TextLink>
                <span className="prep-coupon-note">西口1樓1-5番入口附近 · 始發至末班</span>
              </span>
            </div>
          </li>
          <li>
            <div className="record-check-item record-check-item-prep prep-coupon-item">
              <span className="prep-coupon-text">
                <TextLink href="https://mitsui-shopping-park.com/mop/sendai/info/others_info.html">三井アウトレットパーク 仙台港</TextLink>
                <span className="prep-coupon-note">サウスモール2F「クリア」橫 LL · サウスモール1F「アントレビーダ」橫只有 SS、S</span>
              </span>
            </div>
          </li>
          <li>
            <div className="record-check-item record-check-item-prep prep-coupon-item">
              <span className="prep-coupon-text">
                <TextLink href="https://www.sagawa-exp.co.jp/hands-freetravel/servicecenter/asakusa.html">佐川 浅草雷門SC</TextLink>
                <span className="prep-coupon-note">花川戸1-7-4 · 平日9:00–19:00 · ¥800／個・日 · 可寄大型行李</span>
              </span>
            </div>
          </li>

        </ul>
      </section>

      <section aria-labelledby="prep-custom">
        <h3 id="prep-custom" className="prep-section-title">
          自己新增
        </h3>
        {bring.items.length > 0 ? (
          <ul className="record-check-list prep-section-list">
            {bring.items.map((item) => {
              const done = isChecked(item.id);
              const tone = done ? "text-ink/65" : "text-ink";
              return (
                <li key={item.id}>
                  <div
                    className="record-check-item record-check-item-prep record-check-item-prep-custom"
                    data-status={done ? "confirmed" : "pending"}
                    data-prep-id={item.id}
                  >
                    <label className="record-check-item-prep-custom-label">
                      <input
                        type="checkbox"
                        checked={done}
                        onChange={() => toggle(item.id)}
                        aria-label={`要帶${item.label}`}
                        className="size-4 shrink-0 cursor-pointer accent-fg"
                      />
                      <span className={`record-check-item-prep-label text-sm font-medium ${tone}`}>
                        {item.label}
                      </span>
                    </label>
                    <button
                      type="button"
                      className="todo-remove"
                      aria-label={`刪除「${item.label}」`}
                      onClick={() => bring.removeItem(item.id)}
                    >
                      <IconClose width={16} height={16} />
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        ) : null}
        <BringAddForm onAdd={bring.addItem} />
      </section>
    </div>
  );
}

export function PrepDialog({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const { isChecked, toggle, clearChecked } = usePrep();
  return (
    <ModalDialog
      open={open}
      title="出發準備"
      onClose={onClose}
      maxWidth="36rem"
      headerActions={
        <button
          type="button"
          className="prep-clear-ticks"
          onClick={clearChecked}
        >
          重設
        </button>
      }
    >
      <PrepChecklist isChecked={isChecked} toggle={toggle} />
    </ModalDialog>
  );
}

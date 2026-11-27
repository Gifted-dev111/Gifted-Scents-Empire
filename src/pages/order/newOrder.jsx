import React, { useMemo, useState } from "react";
import {
  FiAlertCircle,
  FiCheck,
  FiMinus,
  FiPlus,
  FiSearch,
  FiTrash2,
} from "react-icons/fi";

const perfumes = [
  { id: "GE-014", name: "Oud Satin Mood", size: "100ml EDP", family: "Woody", sku: "#GE-014", price: 85000, stock: 35 },
  { id: "GE-021", name: "Baccarat Rouge 540", size: "50ml EDP", family: "Sweet", sku: "#GE-021", price: 120000, stock: 28 },
  { id: "GE-007", name: "Sauvage Elixir", size: "100ml EDP", family: "Fresh", sku: "#GE-007", price: 95000, stock: 12 },
  { id: "GE-003", name: "Dior Sauvage", size: "100ml EDP", family: "Fresh", sku: "#GE-003", price: 78000, stock: 8 },
  { id: "GE-004", name: "Dior Sauvage", size: "6ml Oil", family: "Fresh", sku: "#GE-004", price: 12000, stock: 5 },
  { id: "GE-015", name: "Oud Satin Mood", size: "6ml Oil", family: "Woody", sku: "#GE-015", price: 14000, stock: 4 },
  { id: "GE-022", name: "Baccarat Rouge 540", size: "6ml Oil", family: "Sweet", sku: "#GE-022", price: 18000, stock: 3 },
  { id: "GE-030", name: "Chanel No. 5", size: "50ml EDP", family: "Floral", sku: "#GE-030", price: 110000, stock: 2 },
  { id: "GE-031", name: "J'adore", size: "100ml EDP", family: "Floral", sku: "#GE-031", price: 98000, stock: 1 },
  { id: "GE-050", name: "Black Opium", size: "50ml EDP", family: "Sweet", sku: "#GE-050", price: 105000, stock: 2 },
  { id: "GE-040", name: "Aventus", size: "50ml EDP", family: "Woody", sku: "#GE-040", price: 130000, stock: 0 },
  { id: "GE-041", name: "Silver Mountain Water", size: "100ml EDP", family: "Fresh", sku: "#GE-041", price: 92000, stock: 0 },
];

const deliveryZones = [
  { name: "Lagos Mainland", fee: 3000 },
  { name: "Lagos Island", fee: 5000 },
  { name: "Abuja", fee: 8000 },
  { name: "Other States", fee: 12000 },
];

const TOTAL_STOCK = 100;
const WALLET_BALANCE = 2480000;

const formatNaira = (value) => `₦${value.toLocaleString("en-NG")}`;

const familyStyles = {
  Woody: "bg-[rgba(180,130,90,0.16)] text-[#8B5E34]",
  Floral: "bg-[rgba(236,72,153,0.12)] text-[#DB2777]",
  Fresh: "bg-[rgba(16,185,129,0.14)] text-[#059669]",
  Sweet: "bg-[rgba(139,92,246,0.14)] text-[#7C3AED]",
};

const getStock = (stock) => {
  if (stock === 0) {
    return {
      label: "Out of stock",
      text: "text-[#DC2626]",
      dot: "bg-[#DC2626]",
      wrap: "bg-[rgba(220,38,38,0.1)]",
    };
  }
  if (stock <= 5) {
    return {
      label: `${stock} left`,
      text: "text-[#B45309]",
      dot: "bg-[#D4AF37]",
      wrap: "bg-[rgba(212,175,55,0.12)]",
    };
  }
  return {
    label: `${stock} in stock`,
    text: "text-[#059669]",
    dot: "bg-[#10B981]",
    wrap: "bg-[rgba(16,185,129,0.12)]",
  };
};

const fieldClass =
  "h-[42px] w-full rounded-[10px] border border-[#E5E7EB] bg-[#FFFFFF] px-[12px] text-[13px] text-[#1A1F2C] outline-none placeholder:text-[#9CA3AF] focus:border-[#D4AF37]";
const labelClass =
  "mb-[7px] block text-[11px] font-[700] uppercase tracking-[0.08em] text-[#6B7280]";

const StockBadge = ({ stock }) => {
  const tone = getStock(stock);
  return (
    <span
      className={`inline-flex items-center gap-[6px] rounded-full px-[8px] py-[4px] text-[10px] font-[700] ${tone.wrap} ${tone.text}`}
    >
      <span className={`h-[6px] w-[6px] rounded-full ${tone.dot}`}></span>
      {tone.label}
    </span>
  );
};

const AddButton = ({ perfume, quantity, onAdd }) => {
  const disabled = perfume.stock === 0 || quantity >= perfume.stock;
  return (
    <button
      type="button"
      onClick={() => onAdd(perfume.id)}
      disabled={disabled}
      className={`inline-flex h-[32px] items-center gap-[5px] rounded-[8px] px-[11px] text-[11px] font-[700] transition ${
        disabled
          ? "cursor-not-allowed bg-[#F3F4F6] text-[#9CA3AF]"
          : "bg-[#D4AF37] text-[#1A1F2C] hover:bg-[#C59B27]"
      }`}
    >
      <FiPlus size={13} />
      {quantity > 0 ? `Add (${quantity})` : "Add"}
    </button>
  );
};

const SystemSettings = () => {
  const [view, setView] = useState("cards");
  const [search, setSearch] = useState("");
  const [quantities, setQuantities] = useState({});
  const [customer, setCustomer] = useState({
    name: "",
    phone: "",
    zone: deliveryZones[0].name,
    note: "",
  });
  const [confirmation, setConfirmation] = useState(null);

  const filteredPerfumes = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return perfumes;
    return perfumes.filter((perfume) =>
      [perfume.name, perfume.size, perfume.family, perfume.sku]
        .join(" ")
        .toLowerCase()
        .includes(term)
    );
  }, [search]);

  const selectedItems = useMemo(
    () =>
      perfumes
        .filter((perfume) => (quantities[perfume.id] || 0) > 0)
        .map((perfume) => ({
          ...perfume,
          quantity: quantities[perfume.id],
          lineTotal: perfume.price * quantities[perfume.id],
        })),
    [quantities]
  );

  const totalBottles = selectedItems.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = selectedItems.reduce((sum, item) => sum + item.lineTotal, 0);
  const deliveryFee =
    deliveryZones.find((zone) => zone.name === customer.zone)?.fee || 0;
  const grandTotal = subtotal + deliveryFee;
  const remainingStock = TOTAL_STOCK - totalBottles;
  const balanceAfter = WALLET_BALANCE - grandTotal;

  const insufficientStock = selectedItems.some(
    (item) => item.quantity > item.stock
  );
  const insufficientFunds = grandTotal > WALLET_BALANCE;
  const canConfirm =
    totalBottles > 0 &&
    customer.name.trim() !== "" &&
    customer.phone.trim() !== "" &&
    !insufficientStock &&
    !insufficientFunds;

  const updateQuantity = (id, amount) => {
    const perfume = perfumes.find((item) => item.id === id);
    setConfirmation(null);
    setQuantities((previous) => {
      const next = (previous[id] || 0) + amount;
      const updated = { ...previous };
      if (next <= 0) {
        delete updated[id];
      } else {
        updated[id] = Math.min(next, perfume.stock);
      }
      return updated;
    });
  };

  const removeItem = (id) => {
    setConfirmation(null);
    setQuantities((previous) => {
      const updated = { ...previous };
      delete updated[id];
      return updated;
    });
  };

  const handleCustomerChange = (event) => {
    const { name, value } = event.target;
    setConfirmation(null);
    setCustomer((previous) => ({ ...previous, [name]: value }));
  };

  const handleConfirm = () => {
    if (!canConfirm) return;
    setConfirmation({
      bottles: totalBottles,
      total: grandTotal,
      customer: customer.name.trim(),
    });
    setQuantities({});
    setCustomer({ name: "", phone: "", zone: deliveryZones[0].name, note: "" });
  };

  return (
    <div className="flex w-full flex-col gap-[20px] font-sans">
      <div className="flex flex-wrap items-end justify-between gap-[12px]">
        <div>
          <h1 className="text-[24px] font-[700] leading-tight text-[#1A1F2C]">
            New Order
          </h1>
          <p className="mt-[4px] text-[12px] text-[#6B7280]">
            Build an order from stock, then confirm against your wallet.
          </p>
        </div>
        <div className="flex items-center gap-[6px] rounded-[10px] border border-[#E5E7EB] bg-[#FFFFFF] p-[4px]">
          <button
            type="button"
            onClick={() => setView("cards")}
            className={`rounded-[7px] px-[14px] py-[7px] text-[11px] font-[700] transition ${
              view === "cards"
                ? "bg-[#D4AF37] text-[#1A1F2C]"
                : "text-[#6B7280] hover:bg-[#F3F4F6]"
            }`}
          >
            Cards
          </button>
          <button
            type="button"
            onClick={() => setView("rows")}
            className={`rounded-[7px] px-[14px] py-[7px] text-[11px] font-[700] transition ${
              view === "rows"
                ? "bg-[#D4AF37] text-[#1A1F2C]"
                : "text-[#6B7280] hover:bg-[#F3F4F6]"
            }`}
          >
            Compact Rows
          </button>
        </div>
      </div>

      {confirmation && (
        <div className="flex items-center gap-[12px] rounded-[14px] border border-[rgba(16,185,129,0.4)] bg-[rgba(16,185,129,0.1)] p-[16px]">
          <span className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-full bg-[#10B981] text-[#FFFFFF]">
            <FiCheck size={18} />
          </span>
          <div>
            <p className="text-[13px] font-[700] text-[#065F46]">
              Order confirmed for {confirmation.customer}
            </p>
            <p className="mt-[2px] text-[11px] text-[#047857]">
              {confirmation.bottles} bottles · {formatNaira(confirmation.total)}
            </p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-[minmax(0,1fr)_360px] gap-[20px] max-[1100px]:grid-cols-1">
        {/* LEFT COLUMN */}
        <div className="flex flex-col gap-[20px]">
          <section className="rounded-[14px] border border-[#E5E7EB] bg-[#FFFFFF] p-[24px] shadow-[0_8px_24px_rgba(26,31,44,0.06)]">
            <div className="mb-[16px] flex flex-wrap items-center justify-between gap-[12px]">
              <div>
                <h2 className="text-[17px] font-[700] text-[#1A1F2C]">
                  Select Perfumes
                </h2>
                <p className="mt-[3px] text-[11px] text-[#6B7280]">
                  {filteredPerfumes.length} of {perfumes.length} scents
                </p>
              </div>
              <div className="relative w-[240px] max-[520px]:w-full">
                <FiSearch
                  size={15}
                  className="pointer-events-none absolute left-[12px] top-1/2 -translate-y-1/2 text-[#9CA3AF]"
                />
                <input
                  type="text"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search name, size, SKU..."
                  aria-label="Search perfumes"
                  className={`${fieldClass} pl-[34px]`}
                />
              </div>
            </div>

            {view === "cards" ? (
              <div className="grid grid-cols-[repeat(3,minmax(0,1fr))] gap-[12px] max-[900px]:grid-cols-2 max-[560px]:grid-cols-1">
                {filteredPerfumes.map((perfume) => {
                  const quantity = quantities[perfume.id] || 0;
                  const soldOut = perfume.stock === 0;
                  return (
                    <div
                      key={perfume.id}
                      className={`flex flex-col rounded-[12px] border p-[14px] transition ${
                        soldOut
                          ? "border-[#E5E7EB] bg-[#F9FAFB] opacity-70"
                          : quantity > 0
                          ? "border-[#D4AF37] bg-[#FFFBEB]"
                          : "border-[#E5E7EB] bg-[#FFFFFF] hover:border-[rgba(212,175,55,0.6)]"
                      }`}
                    >
                      <div className="flex flex-wrap items-center gap-[7px]">
                        <span className="text-[14px] font-[700] leading-tight text-[#1A1F2C]">
                          {perfume.name}
                        </span>
                        <span className="rounded-[5px] bg-[#F3F4F6] px-[7px] py-[3px] text-[10px] font-[600] text-[#6B7280]">
                          {perfume.size}
                        </span>
                      </div>
                      <div className="mt-[9px] flex flex-wrap items-center gap-[8px]">
                        <span
                          className={`rounded-full px-[8px] py-[3px] text-[10px] font-[700] ${familyStyles[perfume.family]}`}
                        >
                          {perfume.family}
                        </span>
                        <span className="text-[11px] text-[#9CA3AF]">
                          {perfume.sku}
                        </span>
                      </div>
                      <div className="mt-auto flex items-center justify-between gap-[8px] border-t border-[#F3F4F6] pt-[11px] max-[560px]:mt-[12px]">
                        <span className="text-[14px] font-[700] text-[#1A1F2C]">
                          {formatNaira(perfume.price)}
                        </span>
                        <div className="flex flex-col items-end gap-[6px]">
                          <StockBadge stock={perfume.stock} />
                          <AddButton
                            perfume={perfume}
                            quantity={quantity}
                            onAdd={(id) => updateQuantity(id, 1)}
                          />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="overflow-x-auto rounded-[10px] border border-[#E5E7EB]">
                <table className="w-full min-w-[560px] border-collapse text-left">
                  <thead>
                    <tr className="bg-[#F9FAFB]">
                      {["Name", "Size", "Stock", "Price", ""].map((heading) => (
                        <th
                          key={heading}
                          className="border-b border-[#E5E7EB] px-[12px] py-[10px] text-[10px] font-[700] uppercase tracking-[0.08em] text-[#9CA3AF]"
                        >
                          {heading}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {filteredPerfumes.map((perfume) => {
                      const quantity = quantities[perfume.id] || 0;
                      return (
                        <tr
                          key={perfume.id}
                          className={`border-b border-[#F3F4F6] last:border-b-0 ${
                            perfume.stock === 0 ? "bg-[#F9FAFB] opacity-70" : ""
                          }`}
                        >
                          <td className="px-[12px] py-[10px]">
                            <div className="text-[13px] font-[700] text-[#1A1F2C]">
                              {perfume.name}
                            </div>
                            <div className="mt-[2px] text-[10px] text-[#9CA3AF]">
                              {perfume.family} · {perfume.sku}
                            </div>
                          </td>
                          <td className="px-[12px] py-[10px] text-[12px] text-[#6B7280]">
                            {perfume.size}
                          </td>
                          <td className="px-[12px] py-[10px]">
                            <StockBadge stock={perfume.stock} />
                          </td>
                          <td className="px-[12px] py-[10px] text-[12px] font-[700] text-[#1A1F2C]">
                            {formatNaira(perfume.price)}
                          </td>
                          <td className="px-[12px] py-[10px] text-right">
                            <AddButton
                              perfume={perfume}
                              quantity={quantity}
                              onAdd={(id) => updateQuantity(id, 1)}
                            />
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}

            {filteredPerfumes.length === 0 && (
              <p className="py-[24px] text-center text-[12px] text-[#9CA3AF]">
                No perfumes match “{search}”.
              </p>
            )}
          </section>

          <section className="rounded-[14px] border border-[#E5E7EB] bg-[#FFFFFF] p-[24px] shadow-[0_8px_24px_rgba(26,31,44,0.06)]">
            <h2 className="text-[17px] font-[700] text-[#1A1F2C]">
              Customer &amp; Delivery
            </h2>
            <p className="mt-[3px] text-[11px] text-[#6B7280]">
              Where should this order go, and who should we contact?
            </p>
            <div className="mt-[18px] grid grid-cols-[1fr_1fr] gap-[16px] max-[640px]:grid-cols-1">
              <div>
                <label className={labelClass} htmlFor="customerName">
                  Customer Name
                </label>
                <input
                  id="customerName"
                  name="name"
                  value={customer.name}
                  onChange={handleCustomerChange}
                  placeholder="e.g. Ada Okafor"
                  className={fieldClass}
                />
              </div>
              <div>
                <label className={labelClass} htmlFor="customerPhone">
                  Phone / WhatsApp
                </label>
                <input
                  id="customerPhone"
                  name="phone"
                  value={customer.phone}
                  onChange={handleCustomerChange}
                  placeholder="+234 800 000 0000"
                  className={fieldClass}
                />
              </div>
              <div>
                <label className={labelClass} htmlFor="deliveryZone">
                  Delivery Zone
                </label>
                <select
                  id="deliveryZone"
                  name="zone"
                  value={customer.zone}
                  onChange={handleCustomerChange}
                  className={fieldClass}
                >
                  {deliveryZones.map((zone) => (
                    <option key={zone.name} value={zone.name}>
                      {zone.name} — {formatNaira(zone.fee)}
                    </option>
                  ))}
                </select>
              </div>
              <div className="max-[640px]:col-span-1">
                <label className={labelClass} htmlFor="orderNote">
                  Order Note <span className="font-[400] normal-case">(optional)</span>
                </label>
                <input
                  id="orderNote"
                  name="note"
                  value={customer.note}
                  onChange={handleCustomerChange}
                  placeholder="Delivery instructions, preferences..."
                  className={fieldClass}
                />
              </div>
            </div>
          </section>
        </div>

        {/* RIGHT COLUMN — STICKY TRAY */}
        <aside className="flex flex-col gap-[20px] lg:sticky lg:top-[16px] lg:self-start">
          <section className="rounded-[14px] border border-[#E5E7EB] bg-[#FFFFFF] p-[20px] shadow-[0_8px_24px_rgba(26,31,44,0.06)]">
            <div className="mb-[12px] flex items-center justify-between">
              <h2 className="text-[17px] font-[700] text-[#1A1F2C]">
                Order Tray
              </h2>
              <span className="rounded-full bg-[rgba(212,175,55,0.16)] px-[10px] py-[4px] text-[10px] font-[700] text-[#8A6D15]">
                {totalBottles} {totalBottles === 1 ? "bottle" : "bottles"}
              </span>
            </div>

            {selectedItems.length === 0 ? (
              <div className="rounded-[10px] border border-dashed border-[#E5E7EB] bg-[#F9FAFB] px-[14px] py-[28px] text-center">
                <p className="text-[12px] font-[600] text-[#6B7280]">
                  Your tray is empty
                </p>
                <p className="mt-[4px] text-[11px] text-[#9CA3AF]">
                  Use + Add on any perfume to start an order.
                </p>
              </div>
            ) : (
              <div className="flex flex-col">
                {selectedItems.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center gap-[8px] border-b border-[#F3F4F6] py-[12px] last:border-b-0"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[12px] font-[700] text-[#1A1F2C]">
                        {item.name}
                      </p>
                      <p className="mt-[2px] text-[10px] text-[#9CA3AF]">
                        {item.size} · {formatNaira(item.price)} each
                      </p>
                    </div>
                    <div className="flex shrink-0 items-center gap-[3px] rounded-[8px] border border-[#E5E7EB] p-[2px]">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.id, -1)}
                        aria-label={`Decrease ${item.name}`}
                        className="flex h-[22px] w-[22px] items-center justify-center rounded-[6px] text-[#6B7280] hover:bg-[#F3F4F6]"
                      >
                        <FiMinus size={12} />
                      </button>
                      <span className="w-[18px] text-center text-[11px] font-[700] text-[#1A1F2C]">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.id, 1)}
                        disabled={item.quantity >= item.stock}
                        aria-label={`Increase ${item.name}`}
                        className="flex h-[22px] w-[22px] items-center justify-center rounded-[6px] text-[#6B7280] hover:bg-[#F3F4F6] disabled:cursor-not-allowed disabled:text-[#D1D5DB]"
                      >
                        <FiPlus size={12} />
                      </button>
                    </div>
                    <span className="w-[76px] shrink-0 text-right text-[11px] font-[700] text-[#1A1F2C]">
                      {formatNaira(item.lineTotal)}
                    </span>
                    <button
                      type="button"
                      onClick={() => removeItem(item.id)}
                      aria-label={`Remove ${item.name}`}
                      className="shrink-0 text-[#9CA3AF] transition hover:text-[#DC2626]"
                    >
                      <FiTrash2 size={14} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </section>

          <section className="rounded-[14px] border border-[#E5E7EB] bg-[#FFFFFF] p-[20px] shadow-[0_8px_24px_rgba(26,31,44,0.06)]">
            <h2 className="text-[15px] font-[700] text-[#1A1F2C]">
              Impact Preview
            </h2>
            <div className="mt-[14px] grid grid-cols-2 gap-[10px]">
              <div className="rounded-[10px] bg-[#F9FAFB] p-[12px]">
                <p className="text-[10px] uppercase tracking-[0.06em] text-[#9CA3AF]">
                  Bottles ordered
                </p>
                <p className="mt-[4px] text-[22px] font-[700] leading-none text-[#D4AF37]">
                  {totalBottles}
                </p>
              </div>
              <div className="rounded-[10px] bg-[#F9FAFB] p-[12px]">
                <p className="text-[10px] uppercase tracking-[0.06em] text-[#9CA3AF]">
                  Perfumes Left after
                </p>
                <p
                  className={`mt-[4px] text-[22px] font-[700] leading-none ${
                    remainingStock < 0 ? "text-[#DC2626]" : "text-[#1A1F2C]"
                  }`}
                >
                  {remainingStock}
                </p>
              </div>
            </div>
            <div className="mt-[12px] h-[7px] w-full overflow-hidden rounded-full bg-[#F3F4F6]">
              <div
                className={`h-[7px] rounded-full transition-all ${
                  remainingStock < 0 ? "bg-[#DC2626]" : "bg-[#D4AF37]"
                }`}
                style={{ width: `${Math.min(Math.max(totalBottles, 0), TOTAL_STOCK)}%` }}
              ></div>
            </div>
            <p className="mt-[7px] text-[10px] text-[#9CA3AF]">
              {totalBottles} of {TOTAL_STOCK} bottles in stock committed to this order.
            </p>
          </section>

          <section className="rounded-[14px] border border-[rgba(212,175,55,0.28)] bg-[#1A1F2C] p-[20px] text-[#FFFFFF] shadow-[0_10px_28px_rgba(26,31,44,0.3)]">
            <div className="mb-[14px] flex items-center justify-between">
              <h2 className="text-[15px] font-[700]">Wallet &amp; Total</h2>
              <span className="text-[10px] text-[#9CA3AF]">Review before confirming</span>
            </div>
            <div className="flex flex-col gap-[10px] text-[12px]">
              <div className="flex items-center justify-between">
                <span className="text-[#9CA3AF]">Subtotal</span>
                <span className="font-[600]">{formatNaira(subtotal)}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#9CA3AF]">
                  Delivery Fee{" "}
                  <span className="text-[10px]">({customer.zone})</span>
                </span>
                <span className="font-[600]">{formatNaira(deliveryFee)}</span>
              </div>
              <div className="mt-[4px] flex items-center justify-between border-t border-[rgba(212,175,55,0.2)] pt-[12px]">
                <span className="font-[700] text-[#D4AF37]">Grand Total</span>
                <span className="text-[20px] font-[700] text-[#D4AF37]">
                  {formatNaira(grandTotal)}
                </span>
              </div>
            </div>
            <div className="mt-[16px] rounded-[10px] bg-[rgba(255,255,255,0.06)] p-[12px]">
              <div className="flex items-center justify-between text-[11px]">
                <span className="text-[#9CA3AF]">Wallet Balance</span>
                <span className="font-[700]">{formatNaira(WALLET_BALANCE)}</span>
              </div>
              <div className="mt-[7px] flex items-center justify-between text-[11px]">
                <span className="text-[#9CA3AF]">Balance after order</span>
                <span
                  className={`font-[700] ${
                    insufficientFunds ? "text-[#F87171]" : "text-[#6EE7B7]"
                  }`}
                >
                  {formatNaira(balanceAfter)}
                </span>
              </div>
              <div
                className={`mt-[10px] flex items-center gap-[6px] text-[10px] font-[600] ${
                  insufficientFunds ? "text-[#FCA5A5]" : "text-[#6EE7B7]"
                }`}
              >
                {insufficientFunds ? (
                  <FiAlertCircle size={13} />
                ) : (
                  <FiCheck size={13} />
                )}
                {insufficientFunds
                  ? "Insufficient wallet balance for this order"
                  : "Wallet balance is sufficient"}
              </div>
            </div>
            <button
              type="button"
              onClick={handleConfirm}
              disabled={!canConfirm}
              className={`mt-[16px] h-[42px] w-full rounded-[10px] text-[12px] font-[700] transition ${
                canConfirm
                  ? "bg-[#D4AF37] text-[#1A1F2C] hover:bg-[#C59B27]"
                  : "cursor-not-allowed bg-[rgba(255,255,255,0.1)] text-[#6B7280]"
              }`}
            >
              Confirm Order
            </button>
            {!canConfirm && (
              <p className="mt-[8px] text-center text-[10px] text-[#9CA3AF]">
                {totalBottles === 0
                  ? "Add at least one perfume to continue"
                  : insufficientFunds
                  ? "Reduce the order or fund your wallet"
                  : "Add a customer name and phone to continue"}
              </p>
            )}
          </section>
        </aside>
      </div>
    </div>
  );
};

export default SystemSettings;

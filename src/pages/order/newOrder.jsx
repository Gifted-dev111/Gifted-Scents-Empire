import React, { useMemo, useState } from "react";
import { FiPlus, FiSearch } from "react-icons/fi";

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

const formatNaira = (value) => `₦${value.toLocaleString("en-NG")}`;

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

const NewOrder = () => {
  const [search, setSearch] = useState("");
  const [quantities, setQuantities] = useState({});
  const [customer, setCustomer] = useState({
    name: "",
    phone: "",
    zone: deliveryZones[0].name,
    note: "",
  });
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

  const updateQuantity = (id, amount) => {
    const perfume = perfumes.find((item) => item.id === id);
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

  const handleCustomerChange = (event) => {
    const { name, value } = event.target;
    setCustomer((previous) => ({ ...previous, [name]: value }));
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
      </div>

      <div className="flex flex-col gap-[20px]">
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
                  placeholder="Search name, size..."
                  aria-label="Search perfumes"
                  className={`${fieldClass} pl-[34px]`}
                />
              </div>
            </div>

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
      </div>
    </div>
  );
};

export default NewOrder;

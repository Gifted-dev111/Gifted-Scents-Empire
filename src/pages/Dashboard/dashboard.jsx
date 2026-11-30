import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const initialActivities = [
  {
    type: "order",
    tone: "emerald",
    title: "Order #GE-1042",
    detail: "15x Dior Sauvage added to queue",
    time: "2m ago",
  },
  {
    type: "stock",
    tone: "emerald",
    title: "Stock received #GE-1039",
    detail: "40x Oud Satin Mood added to inventory",
    time: "18m ago",
  },
  {
    type: "faulty",
    tone: "coral",
    title: "Faulty batch #GE-BT-07",
    detail: "3x Baccarat Rouge flagged for review",
    time: "1h ago",
  },
  {
    type: "order",
    tone: "amber",
    title: "Order #GE-1041",
    detail: "8x Sauvage Elixir awaiting payment",
    time: "3h ago",
  },
  {
    type: "stock",
    tone: "amber",
    title: "Restock pending #GE-1038",
    detail: "Sauvage Elixir below stock threshold",
    time: "5h ago",
  },
];

const filters = ["All", "Orders", "Stock", "Faulty"];
const filterTypes = { Orders: "order", Stock: "stock", Faulty: "faulty" };
const faultTypes = [
  "Leaking bottle",
  "Broken atomizer",
  "Wrong fragrance",
  "Damaged packaging",
  "Other",
];

const emptyForm = {
  batchId: "",
  perfume: "",
  quantity: "1",
  fault: faultTypes[0],
  notes: "",
};

const toneStyles = {
  emerald: {
    dot: "bg-[#10B981] shadow-[0_0_0_4px_rgba(16,185,129,0.16)]",
    wrap: "bg-[rgba(16,185,129,0.12)]",
  },
  amber: {
    dot: "bg-[#D4AF37] shadow-[0_0_0_4px_rgba(212,175,55,0.16)]",
    wrap: "bg-[rgba(212,175,55,0.12)]",
  },
  coral: {
    dot: "bg-[#F87171] shadow-[0_0_0_4px_rgba(248,113,113,0.16)]",
    wrap: "bg-[rgba(248,113,113,0.12)]",
  },
};

const stockBreakdown = [
  {
    name: "Oud Satin Mood",
    qty: 35,
    width: "w-[35%]",
    color: "bg-[#D4AF37]",
    low: false,
  },
  {
    name: "Baccarat Rouge",
    qty: 28,
    width: "w-[28%]",
    color: "bg-[#D4AF37]",
    low: false,
  },
  {
    name: "Sauvage Elixir",
    qty: 12,
    width: "w-[12%]",
    color: "bg-[#F87171]",
    low: true,
  },
  {
    name: "Other fragrances",
    qty: 25,
    width: "w-[25%]",
    color: "bg-[#D4AF37]",
    low: false,
  },
];

const StatShell = ({ children }) => (
  <div className="relative flex min-h-[200px] flex-col justify-between overflow-hidden rounded-[14px] border border-[rgba(212,175,55,0.28)] bg-[#1A1F2C] px-[24px] py-[24px] text-[#FFFFFF] shadow-[0_10px_28px_rgba(26,31,44,0.3)]">
    {children}
  </div>
);

const StatLabel = ({ children }) => (
  <div className="mb-[10px] text-[12px] uppercase tracking-[0.5px] text-[#D4AF37]">
    {children}
  </div>
);

const fieldClass =
  "h-[42px] w-full rounded-[10px] border border-[#E5E7EB] bg-[#FFFFFF] px-[12px] text-[13px] text-[#1A1F2C] outline-none focus:border-[#D4AF37]";
const labelClass =
  "mb-[7px] block text-[11px] font-[700] uppercase tracking-[0.08em] text-[#6B7280]";

const Dashboard = () => {
  const navigate = useNavigate();
  const [filter, setFilter] = useState("All");
  const [isModalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [activityLog, setActivityLog] = useState(initialActivities);

  useEffect(() => {
    if (!isModalOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === "Escape") setModalOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isModalOpen]);

  const visibleActivities =
    filter === "All"
      ? activityLog
      : activityLog.filter((item) => item.type === filterTypes[filter]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((previous) => ({ ...previous, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!form.batchId.trim() || !form.perfume.trim()) return;

    const detail = `${form.quantity}x ${form.perfume.trim()} — ${form.fault}${
      form.notes.trim() ? ` (${form.notes.trim()})` : ""
    }`;

    setActivityLog((previous) => [
      {
        type: "faulty",
        tone: "coral",
        title: `Fault logged ${form.batchId.trim()}`,
        detail,
        time: "Just now",
      },
      ...previous,
    ]);
    setForm(emptyForm);
    setModalOpen(false);
    setFilter("All");
  };

  return (
    <div className="flex w-full flex-col gap-[20px] font-sans">
      {/* Branded top bar */}
      <div className="flex items-center justify-between gap-[20px] rounded-[14px] border border-[#E5E7EB] bg-[#FFFFFF] px-[24px] py-[16px] shadow-[0_8px_24px_rgba(26,31,44,0.06)] max-[900px]:flex-col max-[900px]:items-stretch">
        <div>
          <h1 className="text-[22px] font-[700] leading-tight text-[#1A1F2C]">
            Welcome back, Gifted Scents Empire
          </h1>
          <p className="mt-[4px] text-[12px] text-[#6B7280]">
            Your fragrance inventory at a glance.
          </p>
        </div>
        <div className="flex items-center gap-[12px] max-[640px]:flex-col max-[640px]:items-stretch">
          <input
            type="text"
            placeholder="Search Order ID..."
            aria-label="Search Order ID"
            className="h-[40px] w-[280px] rounded-[10px] border border-[#E5E7EB] bg-[#FFFFFF] px-[14px] text-[12px] text-[#1A1F2C] outline-none placeholder:text-[#9CA3AF] focus:border-[#D4AF37] max-[640px]:w-full"
          />
        <button
          type="button"
          onClick={() => navigate("/order/new")}
          className="h-[40px] shrink-0 rounded-[10px] bg-[#D4AF37] px-[18px] text-[12px] font-[700] text-[#1A1F2C] transition hover:bg-[#C59B27]"
        >
          + New Order
        </button>
        </div>
      </div>

      {/* Top stat cards */}
      <div className="rounded-[18px] border border-[#E5E7EB] bg-[#FFFFFF] p-[32px] shadow-[0_12px_32px_rgba(26,31,44,0.1)]">
        <div className="grid grid-cols-[repeat(4,minmax(0,1fr))] gap-[16px] max-[1100px]:grid-cols-2 max-[640px]:grid-cols-1">
          <StatShell>
            <div>
              <StatLabel>Perfumes Ordered</StatLabel>
              <div className="text-[36px] font-[700] leading-none">45</div>
              <span className="mt-[12px] inline-flex rounded-full bg-[rgba(16,185,129,0.2)] px-[10px] py-[5px] text-[11px] font-[600] text-[#6EE7B7]">
                +12% this week
              </span>
            </div>
            <div className="border-t border-[rgba(212,175,55,0.2)] pt-[12px] text-[11px] text-[#9CA3AF]">
              Est. Value:{" "}
              <span className="font-[700] text-[#FFFFFF]">₦1,125,000</span>
            </div>
          </StatShell>

          <StatShell>
            <div>
              <StatLabel>Perfumes Left</StatLabel>
              <div className="text-[36px] font-[700] leading-none">100</div>
              <div className="mt-[14px]">
                <div className="mb-[6px] flex items-center justify-between text-[10px] text-[#9CA3AF]">
                  <span>Stock capacity</span>
                  <span>64%</span>
                </div>
                <div className="h-[8px] w-full rounded-full bg-[rgba(255,255,255,0.18)]">
                  <div className="h-[8px] w-[64%] rounded-full bg-[#D4AF37]"></div>
                </div>
                <div className="mt-[6px] text-[10px] text-[#9CA3AF]">
                  100 / 155 in stock
                </div>
              </div>
            </div>
          </StatShell>

          <StatShell>
            <div>
              <StatLabel>Faulty Perfumes</StatLabel>
              <div className="text-[36px] font-[700] leading-none">10</div>
              <span className="mt-[12px] inline-flex items-center gap-[6px] rounded-full bg-[rgba(220,38,38,0.2)] px-[10px] py-[5px] text-[11px] font-[600] text-[#FCA5A5]">
                <span className="h-[6px] w-[6px] rounded-full bg-[#F87171]"></span>
                6.4% defect rate
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-[14px]">
              <button
                type="button"
                onClick={() => setModalOpen(true)}
                className="rounded-full border border-[rgba(212,175,55,0.5)] px-[10px] py-[5px] text-[10px] font-[700] text-[#D4AF37] transition hover:bg-[rgba(212,175,55,0.12)]"
              >
                + Log Issue
              </button>
            </div>
          </StatShell>

          <StatShell>
            <div>
              <StatLabel>Available Balance</StatLabel>
              <div className="text-[30px] font-[700] leading-none">
                ₦2,480,000
              </div>
              <div className="mt-[12px] text-[11px] text-[#9CA3AF]">
                Wallet ready for new orders
              </div>
            </div>
            <button
              type="button"
              onClick={() => navigate("/wallet")}
              className="w-fit rounded-[8px] bg-[#D4AF37] px-[14px] py-[9px] text-[11px] font-[700] text-[#1A1F2C] transition hover:bg-[#C59B27]"
            >
              + Fund Wallet
            </button>
          </StatShell>
        </div>
      </div>

      {/* Stock breakdown */}
      <div className="rounded-[18px] border border-[#E5E7EB] bg-[#FFFFFF] p-[28px] shadow-[0_12px_32px_rgba(26,31,44,0.1)]">
        <h2 className="text-[20px] font-[700] text-[#1A1F2C]">
          Stock Breakdown
        </h2>
        <p className="mb-[20px] mt-[6px] text-[12px] text-[#6B7280]">
          Top fragrances from the 100 left in stock
        </p>
        <div className="flex flex-col gap-[16px]">
          {stockBreakdown.map((perfume) => (
            <div key={perfume.name}>
              <div className="mb-[7px] flex items-center justify-between gap-[10px]">
                <span className="text-[13px] font-[600] text-[#1A1F2C]">
                  {perfume.name}
                </span>
                <span className="flex items-center gap-[8px]">
                  {perfume.low && (
                    <span className="rounded-full bg-[rgba(248,113,113,0.12)] px-[8px] py-[3px] text-[10px] font-[700] text-[#DC2626]">
                      Low Stock
                    </span>
                  )}
                  <span className="text-[12px] font-[700] text-[#1A1F2C]">
                    {perfume.qty}
                  </span>
                </span>
              </div>
              <div className="h-[8px] w-full rounded-full bg-[#F3F4F6]">
                <div
                  className={`h-[8px] rounded-full ${perfume.width} ${perfume.color}`}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Actionable activity log */}
      <div className="rounded-[18px] border border-[#E5E7EB] bg-[#FFFFFF] p-[28px] shadow-[0_12px_32px_rgba(26,31,44,0.1)]">
        <div className="mb-[16px] flex flex-wrap items-center justify-between gap-[12px]">
          <h2 className="text-[20px] font-[700] text-[#1A1F2C]">Activity</h2>
          <div className="flex items-center gap-[6px]">
            {filters.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setFilter(item)}
                className={`rounded-full px-[12px] py-[6px] text-[11px] font-[700] transition ${
                  filter === item
                    ? "bg-[#D4AF37] text-[#1A1F2C]"
                    : "bg-[#F3F4F6] text-[#6B7280] hover:bg-[#E5E7EB]"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col">
          {visibleActivities.map((activity, i) => {
            const tone = toneStyles[activity.tone];
            return (
              <div
                key={`${activity.title}-${i}`}
                className={`flex items-center gap-[14px] py-[14px] ${
                  i !== visibleActivities.length - 1
                    ? "border-b border-[#E5E7EB]"
                    : ""
                }`}
              >
                <div
                  className={`flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-full ${tone.wrap}`}
                >
                  <span
                    className={`h-[10px] w-[10px] rounded-full ${tone.dot}`}
                  ></span>
                </div>
                <div className="flex flex-col">
                  <span className="text-[14px] font-[600] text-[#1A1F2C]">
                    {activity.title}
                  </span>
                  <span className="text-[11px] text-[#6B7280]">
                    {activity.detail}
                  </span>
                </div>
                <span className="ml-auto text-[11px] text-[#9CA3AF]">
                  {activity.time}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Fault logging modal */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[rgba(15,23,42,0.7)] p-[20px] backdrop-blur-[4px]"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setModalOpen(false);
          }}
        >
          <div className="w-full max-w-[520px] rounded-[18px] border border-[#E5E7EB] bg-[#FFFFFF] p-[28px] shadow-[0_24px_60px_rgba(0,0,0,0.3)]">
            <div className="mb-[20px] flex items-start justify-between gap-[16px]">
              <div>
                <h2 className="text-[22px] font-[700] text-[#1A1F2C]">
                  Log Faulty Perfume
                </h2>
                <p className="mt-[4px] text-[12px] text-[#6B7280]">
                  Record the issue and the fault so it can be reviewed.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close modal"
                className="flex h-[30px] w-[30px] shrink-0 items-center justify-center rounded-full bg-[#F3F4F6] text-[16px] font-[700] text-[#6B7280] hover:bg-[#E5E7EB]"
              >
                ×
              </button>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-[16px]">
              <div className="grid grid-cols-[1fr_1fr] gap-[14px] max-[520px]:grid-cols-1">
                <div>
                  <label className={labelClass} htmlFor="batchId">
                    Batch / Order ID
                  </label>
                  <input
                    id="batchId"
                    name="batchId"
                    value={form.batchId}
                    onChange={handleChange}
                    placeholder="GE-BT-08"
                    required
                    className={fieldClass}
                  />
                </div>
                <div>
                  <label className={labelClass} htmlFor="perfume">
                    Perfume name
                  </label>
                  <input
                    id="perfume"
                    name="perfume"
                    value={form.perfume}
                    onChange={handleChange}
                    placeholder="Dior Sauvage"
                    required
                    className={fieldClass}
                  />
                </div>
              </div>

              <div className="grid grid-cols-[1fr_1fr] gap-[14px] max-[520px]:grid-cols-1">
                <div>
                  <label className={labelClass} htmlFor="quantity">
                    Units affected
                  </label>
                  <input
                    id="quantity"
                    name="quantity"
                    type="number"
                    min="1"
                    value={form.quantity}
                    onChange={handleChange}
                    className={fieldClass}
                  />
                </div>
                <div>
                  <label className={labelClass} htmlFor="fault">
                    Fault
                  </label>
                  <select
                    id="fault"
                    name="fault"
                    value={form.fault}
                    onChange={handleChange}
                    className={fieldClass}
                  >
                    {faultTypes.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className={labelClass} htmlFor="notes">
                  Fault details
                </label>
                <textarea
                  id="notes"
                  name="notes"
                  value={form.notes}
                  onChange={handleChange}
                  rows="3"
                  placeholder="Describe what happened..."
                  className="w-full rounded-[10px] border border-[#E5E7EB] bg-[#FFFFFF] px-[12px] py-[10px] text-[13px] text-[#1A1F2C] outline-none focus:border-[#D4AF37]"
                />
              </div>

              <div className="mt-[4px] flex items-center justify-end gap-[10px]">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-[10px] border border-[#E5E7EB] px-[16px] py-[10px] text-[12px] font-[700] text-[#6B7280] hover:bg-[#F3F4F6]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-[10px] bg-[#D4AF37] px-[18px] py-[10px] text-[12px] font-[700] text-[#1A1F2C] transition hover:bg-[#C59B27]"
                >
                  Log Issue
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;

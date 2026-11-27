import React, { useEffect, useMemo, useState } from "react";
import {
  FiAlertTriangle,
  FiCheck,
  FiCheckCircle,
  FiChevronDown,
  FiClock,
  FiPackage,
  FiSearch,
  FiX,
} from "react-icons/fi";

const STATUSES = [
  "Pending",
  "Packed / In Transit",
  "Delivered",
  "Faulty / Returned",
  "Cancelled",
];

const TABS = ["All Orders", ...STATUSES];

const statusStyles = {
  Pending: "bg-[rgba(212,175,55,0.16)] text-[#8A6D15]",
  "Packed / In Transit": "bg-[rgba(59,130,246,0.14)] text-[#1D4ED8]",
  Delivered: "bg-[rgba(16,185,129,0.14)] text-[#047857]",
  "Faulty / Returned": "bg-[rgba(248,113,113,0.16)] text-[#B91C1C]",
  Cancelled: "bg-[#F3F4F6] text-[#6B7280]",
};

const paymentStyles = {
  Paid: "bg-[rgba(16,185,129,0.14)] text-[#047857]",
  "Awaiting Payment": "bg-[rgba(212,175,55,0.16)] text-[#8A6D15]",
  Refunded: "bg-[rgba(139,92,246,0.14)] text-[#6D28D9]",
};

const orderTemplates = [
  {
    customer: "Ada Okafor",
    phone: "+234 803 111 4420",
    zone: "Lagos Mainland",
    items: [
      { name: "Oud Satin Mood", size: "100ml EDP", price: 85000, quantity: 2 },
      { name: "Dior Sauvage", size: "50ml EDP", price: 52000, quantity: 1 },
    ],
    status: "Pending",
    payment: "Paid",
    note: "Gift wrapping, please. Deliver after 5pm.",
  },
  {
    customer: "Chidi Nwosu",
    phone: "+234 806 224 8891",
    zone: "Lagos Island",
    items: [{ name: "Baccarat Rouge 540", size: "50ml EDP", price: 120000, quantity: 2 }],
    status: "Packed / In Transit",
    payment: "Paid",
    note: "Rider should call on arrival.",
  },
  {
    customer: "Bola Adeyemi",
    phone: "+234 809 775 1203",
    zone: "Abuja",
    items: [
      { name: "Sauvage Elixir", size: "100ml EDP", price: 95000, quantity: 1 },
      { name: "Oud Satin Mood", size: "6ml Oil", price: 14000, quantity: 3 },
    ],
    status: "Delivered",
    payment: "Paid",
    note: "Left with security at the gate.",
  },
  {
    customer: "Zainab Musa",
    phone: "+234 802 556 7714",
    zone: "Lagos Mainland",
    items: [{ name: "Dior Sauvage", size: "100ml EDP", price: 78000, quantity: 1 }],
    status: "Faulty / Returned",
    payment: "Refunded",
    note: "Customer reported a leaky atomizer on arrival.",
  },
  {
    customer: "Emeka Obi",
    phone: "+234 807 338 9012",
    zone: "Other States",
    items: [{ name: "Black Opium", size: "50ml EDP", price: 105000, quantity: 2 }],
    status: "Pending",
    payment: "Awaiting Payment",
    note: "Customer requested bank transfer confirmation.",
  },
  {
    customer: "Funmi Lawal",
    phone: "+234 805 119 6678",
    zone: "Lagos Island",
    items: [
      { name: "Chanel No. 5", size: "50ml EDP", price: 110000, quantity: 1 },
      { name: "J'adore", size: "100ml EDP", price: 98000, quantity: 1 },
    ],
    status: "Packed / In Transit",
    payment: "Paid",
    note: "Handle with care — glass bottle.",
  },
  {
    customer: "Tunde Bakare",
    phone: "+234 808 442 3390",
    zone: "Lagos Mainland",
    items: [{ name: "Oud Satin Mood", size: "100ml EDP", price: 85000, quantity: 3 }],
    status: "Delivered",
    payment: "Paid",
    note: "Standard delivery.",
  },
  {
    customer: "Ngozi Eze",
    phone: "+234 803 990 2215",
    zone: "Abuja",
    items: [{ name: "Baccarat Rouge 540", size: "6ml Oil", price: 18000, quantity: 4 }],
    status: "Cancelled",
    payment: "Refunded",
    note: "Customer changed mind before dispatch.",
  },
  {
    customer: "Kemi Adebayo",
    phone: "+234 806 771 4402",
    zone: "Lagos Island",
    items: [{ name: "Sauvage Elixir", size: "100ml EDP", price: 95000, quantity: 1 }],
    status: "Faulty / Returned",
    payment: "Refunded",
    note: "Wrong scent delivered — customer wants an exchange.",
  },
  {
    customer: "Segun Ojo",
    phone: "+234 809 228 5531",
    zone: "Other States",
    items: [
      { name: "Dior Sauvage", size: "6ml Oil", price: 12000, quantity: 6 },
      { name: "Aventus", size: "50ml EDP", price: 130000, quantity: 1 },
    ],
    status: "Pending",
    payment: "Paid",
    note: "Confirm stock on Aventus before packing.",
  },
  {
    customer: "Aisha Bello",
    phone: "+234 802 881 0093",
    zone: "Lagos Mainland",
    items: [{ name: "Black Opium", size: "50ml EDP", price: 105000, quantity: 1 }],
    status: "Delivered",
    payment: "Paid",
    note: "Gift note: Happy birthday!",
  },
  {
    customer: "Mike Okoro",
    phone: "+234 807 663 1128",
    zone: "Lagos Island",
    items: [{ name: "Silver Mountain Water", size: "100ml EDP", price: 92000, quantity: 1 }],
    status: "Cancelled",
    payment: "Awaiting Payment",
    note: "Order cancelled — item out of stock.",
  },
  {
    customer: "Nneka Umeh",
    phone: "+234 805 447 2290",
    zone: "Abuja",
    items: [{ name: "J'adore", size: "100ml EDP", price: 98000, quantity: 2 }],
    status: "Packed / In Transit",
    payment: "Paid",
    note: "Dispatch via courier, not rider.",
  },
  {
    customer: "Femi Ashaolu",
    phone: "+234 808 115 7784",
    zone: "Lagos Mainland",
    items: [{ name: "Oud Satin Mood", size: "6ml Oil", price: 14000, quantity: 5 }],
    status: "Delivered",
    payment: "Paid",
    note: "Standard delivery.",
  },
  {
    customer: "Halima Yusuf",
    phone: "+234 803 334 6651",
    zone: "Other States",
    items: [{ name: "Baccarat Rouge 540", size: "50ml EDP", price: 120000, quantity: 1 }],
    status: "Pending",
    payment: "Awaiting Payment",
    note: "Awaiting wallet funding.",
  },
];

const formatOrderDate = (index) => {
  const day = 26 - (index % 6);
  const hour = 8 + (index % 7);
  const minute = String((30 + index * 7) % 60).padStart(2, "0");
  return `Nov ${day}, ${hour > 12 ? hour - 12 : hour}:${minute} ${hour >= 12 ? "PM" : "AM"}`;
};

const buildOrders = () =>
  Array.from({ length: 15 }, (_, index) => {
    const template = orderTemplates[index % orderTemplates.length];
    const subtotal = template.items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
    const deliveryFee = template.zone === "Other States" ? 12000 : 5000;
    return {
      id: `#GE-${1042 - index}`,
      date: formatOrderDate(index),
      ...template,
      subtotal,
      deliveryFee,
      total: subtotal + deliveryFee,
      note: index < orderTemplates.length ? template.note : "Standard delivery.",
    };
  });

const StatusBadge = ({ status }) => (
  <span
    className={`inline-flex rounded-full px-[9px] py-[4px] text-[10px] font-[700] ${statusStyles[status]}`}
  >
    {status}
  </span>
);

const PaymentBadge = ({ payment }) => (
  <span
    className={`inline-flex rounded-full px-[9px] py-[4px] text-[10px] font-[700] ${paymentStyles[payment]}`}
  >
    {payment}
  </span>
);

const PulseCard = ({ label, value, caption, tone, icon }) => (
  <div className="flex items-center gap-[14px] rounded-[14px] border border-[#E5E7EB] bg-[#FFFFFF] p-[18px] shadow-[0_8px_24px_rgba(26,31,44,0.06)]">
    <div
      className={`flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-[10px] ${tone}`}
    >
      {icon}
    </div>
    <div className="min-w-0">
      <p className="truncate text-[10px] font-[700] uppercase tracking-[0.06em] text-[#9CA3AF]">
        {label}
      </p>
      <p className="mt-[3px] text-[24px] font-[700] leading-none text-[#1A1F2C]">
        {value}
      </p>
      <p className="mt-[5px] truncate text-[10px] text-[#9CA3AF]">{caption}</p>
    </div>
  </div>
);

const OrderDrawer = ({ order, onClose, onStatusChange, onPaymentChange }) => {
  const [faultNote, setFaultNote] = useState("");

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  if (!order) return null;

  const handleFlag = () => {
    onStatusChange(order.id, "Faulty / Returned", faultNote);
    setFaultNote("");
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[rgba(15,23,42,0.6)] backdrop-blur-[3px]"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="flex h-full w-full max-w-[520px] flex-col bg-[#F9FAFB] shadow-[-16px_0_48px_rgba(0,0,0,0.2)]">
        <div className="flex items-start justify-between gap-[12px] border-b border-[#E5E7EB] bg-[#FFFFFF] px-[24px] py-[20px]">
          <div>
            <p className="text-[10px] font-[700] uppercase tracking-[0.08em] text-[#9CA3AF]">
              Order details
            </p>
            <h2 className="mt-[4px] text-[22px] font-[700] text-[#1A1F2C]">
              {order.id}
            </h2>
            <p className="mt-[3px] text-[11px] text-[#6B7280]">{order.date}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close order drawer"
            className="flex h-[32px] w-[32px] items-center justify-center rounded-full bg-[#F3F4F6] text-[#6B7280] hover:bg-[#E5E7EB]"
          >
            <FiX size={17} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-[24px] py-[20px]">
          <div className="flex flex-wrap items-center gap-[8px]">
            <StatusBadge status={order.status} />
            <PaymentBadge payment={order.payment} />
          </div>

          <section className="mt-[20px] rounded-[12px] border border-[#E5E7EB] bg-[#FFFFFF] p-[16px]">
            <h3 className="text-[13px] font-[700] text-[#1A1F2C]">
              Customer &amp; Delivery
            </h3>
            <div className="mt-[12px] flex flex-col gap-[8px] text-[12px]">
              <div className="flex justify-between gap-[10px]">
                <span className="text-[#9CA3AF]">Customer</span>
                <span className="font-[600] text-[#1A1F2C]">{order.customer}</span>
              </div>
              <div className="flex justify-between gap-[10px]">
                <span className="text-[#9CA3AF]">Phone / WhatsApp</span>
                <span className="font-[600] text-[#1A1F2C]">{order.phone}</span>
              </div>
              <div className="flex justify-between gap-[10px]">
                <span className="text-[#9CA3AF]">Delivery zone</span>
                <span className="font-[600] text-[#1A1F2C]">{order.zone}</span>
              </div>
            </div>
            <div className="mt-[12px] rounded-[8px] bg-[#F9FAFB] p-[10px]">
              <p className="text-[10px] font-[700] uppercase tracking-[0.06em] text-[#9CA3AF]">
                Delivery / customer notes
              </p>
              <p className="mt-[4px] text-[11px] text-[#4B5563]">{order.note}</p>
            </div>
          </section>

          <section className="mt-[16px] rounded-[12px] border border-[#E5E7EB] bg-[#FFFFFF] p-[16px]">
            <h3 className="text-[13px] font-[700] text-[#1A1F2C]">
              Itemized Breakdown
            </h3>
            <div className="mt-[12px] overflow-x-auto rounded-[8px] border border-[#E5E7EB]">
              <table className="w-full min-w-[400px] border-collapse text-left">
                <thead>
                  <tr className="bg-[#F9FAFB]">
                    {["Scent", "Size", "Unit price", "Qty", "Line total"].map(
                      (heading) => (
                        <th
                          key={heading}
                          className="border-b border-[#E5E7EB] px-[10px] py-[9px] text-[9px] font-[700] uppercase tracking-[0.06em] text-[#9CA3AF]"
                        >
                          {heading}
                        </th>
                      )
                    )}
                  </tr>
                </thead>
                <tbody>
                  {order.items.map((item, index) => (
                    <tr key={`${item.name}-${index}`} className="border-b border-[#F3F4F6] last:border-b-0">
                      <td className="px-[10px] py-[9px] text-[11px] font-[600] text-[#1A1F2C]">
                        {item.name}
                      </td>
                      <td className="px-[10px] py-[9px] text-[10px] text-[#6B7280]">
                        {item.size}
                      </td>
                      <td className="px-[10px] py-[9px] text-[10px] text-[#6B7280]">
                        ₦{item.price.toLocaleString("en-NG")}
                      </td>
                      <td className="px-[10px] py-[9px] text-[11px] font-[700] text-[#1A1F2C]">
                        {item.quantity}
                      </td>
                      <td className="px-[10px] py-[9px] text-[11px] font-[700] text-[#1A1F2C]">
                        ₦{(item.price * item.quantity).toLocaleString("en-NG")}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-[12px] flex flex-col gap-[7px] text-[11px]">
              <div className="flex justify-between">
                <span className="text-[#9CA3AF]">Subtotal</span>
                <span className="font-[600] text-[#1A1F2C]">
                  ₦{order.subtotal.toLocaleString("en-NG")}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#9CA3AF]">Delivery</span>
                <span className="font-[600] text-[#1A1F2C]">
                  ₦{order.deliveryFee.toLocaleString("en-NG")}
                </span>
              </div>
              <div className="flex justify-between border-t border-[#E5E7EB] pt-[8px] text-[13px] font-[700] text-[#1A1F2C]">
                <span>Grand Total</span>
                <span className="text-[#D4AF37]">
                  ₦{order.total.toLocaleString("en-NG")}
                </span>
              </div>
            </div>
          </section>

          <section className="mt-[16px] rounded-[12px] border border-[rgba(212,175,55,0.28)] bg-[#1A1F2C] p-[16px] text-[#FFFFFF]">
            <h3 className="text-[13px] font-[700]">Fulfillment &amp; Fault Controls</h3>
            <div className="mt-[12px] grid grid-cols-2 gap-[8px]">
              <button
                type="button"
                onClick={() => onStatusChange(order.id, "Packed / In Transit")}
                className="flex items-center justify-center gap-[6px] rounded-[8px] bg-[rgba(59,130,246,0.18)] px-[10px] py-[9px] text-[11px] font-[700] text-[#93C5FD] hover:bg-[rgba(59,130,246,0.28)]"
              >
                <FiPackage size={13} /> Mark Packed
              </button>
              <button
                type="button"
                onClick={() => onStatusChange(order.id, "Delivered")}
                className="flex items-center justify-center gap-[6px] rounded-[8px] bg-[rgba(16,185,129,0.18)] px-[10px] py-[9px] text-[11px] font-[700] text-[#6EE7B7] hover:bg-[rgba(16,185,129,0.28)]"
              >
                <FiCheckCircle size={13} /> Mark Delivered
              </button>
            </div>
            <div className="mt-[14px]">
              <label
                className="mb-[6px] block text-[10px] font-[700] uppercase tracking-[0.06em] text-[#9CA3AF]"
                htmlFor="faultNote"
              >
                Fault / damage note
              </label>
              <textarea
                id="faultNote"
                rows="2"
                value={faultNote}
                onChange={(event) => setFaultNote(event.target.value)}
                placeholder="Leaky atomizer, broken bottle, wrong scent..."
                className="w-full rounded-[8px] border border-[rgba(255,255,255,0.16)] bg-[rgba(255,255,255,0.06)] px-[10px] py-[8px] text-[11px] text-[#FFFFFF] outline-none placeholder:text-[#6B7280] focus:border-[#D4AF37]"
              />
              <button
                type="button"
                onClick={handleFlag}
                className="mt-[8px] flex w-full items-center justify-center gap-[6px] rounded-[8px] bg-[rgba(248,113,113,0.18)] px-[10px] py-[9px] text-[11px] font-[700] text-[#FCA5A5] hover:bg-[rgba(248,113,113,0.28)]"
              >
                <FiAlertTriangle size={13} /> Flag Faulty / Returned
              </button>
            </div>
            <button
              type="button"
              onClick={() => onPaymentChange(order.id, "Refunded")}
              className="mt-[8px] flex w-full items-center justify-center gap-[6px] rounded-[8px] border border-[rgba(212,175,55,0.4)] px-[10px] py-[9px] text-[11px] font-[700] text-[#D4AF37] hover:bg-[rgba(212,175,55,0.1)]"
            >
              Refund / Wallet Adjustment
            </button>
          </section>
        </div>
      </div>
    </div>
  );
};

const SystemSettings = () => {
  const [orders, setOrders] = useState(buildOrders);
  const [activeTab, setActiveTab] = useState("All Orders");
  const [search, setSearch] = useState("");
  const [paymentFilter, setPaymentFilter] = useState("All");
  const [selectedId, setSelectedId] = useState(null);
  const [toast, setToast] = useState("");

  const counts = useMemo(
    () => ({
      total: orders.length,
      processing: orders.filter(
        (order) =>
          order.status === "Pending" || order.status === "Packed / In Transit"
      ).length,
      delivered: orders.filter((order) => order.status === "Delivered").length,
      faulty: orders.filter((order) => order.status === "Faulty / Returned").length,
    }),
    [orders]
  );

  const visibleOrders = useMemo(() => {
    const term = search.trim().toLowerCase();
    return orders.filter((order) => {
      const tabMatch =
        activeTab === "All Orders" || order.status === activeTab;
      const paymentMatch =
        paymentFilter === "All" || order.payment === paymentFilter;
      const searchMatch =
        !term ||
        [order.id, order.customer, ...order.items.map((item) => item.name)]
          .join(" ")
          .toLowerCase()
          .includes(term);
      return tabMatch && paymentMatch && searchMatch;
    });
  }, [orders, activeTab, paymentFilter, search]);

  const selectedOrder = orders.find((order) => order.id === selectedId) || null;

  const showToast = (message) => {
    setToast(message);
  };

  useEffect(() => {
    if (!toast) return undefined;
    const timer = window.setTimeout(() => setToast(""), 3000);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const handleStatusChange = (id, status, note) => {
    setOrders((previous) =>
      previous.map((order) =>
        order.id === id
          ? {
              ...order,
              status,
              note: note ? `${order.note} — Fault: ${note}` : order.note,
            }
          : order
      )
    );
    showToast(`${id} moved to ${status}`);
  };

  const handlePaymentChange = (id, payment) => {
    setOrders((previous) =>
      previous.map((order) => (order.id === id ? { ...order, payment } : order))
    );
    showToast(`${id} payment set to ${payment}`);
  };

  return (
    <div className="flex w-full flex-col gap-[20px] font-sans">
      <div>
        <h1 className="text-[24px] font-[700] leading-tight text-[#1A1F2C]">
          Customer Orders
        </h1>
        <p className="mt-[4px] text-[12px] text-[#6B7280]">
          Track fulfillment, payments, and returns from one place.
        </p>
      </div>

      <div className="grid grid-cols-[repeat(4,minmax(0,1fr))] gap-[14px] max-[1100px]:grid-cols-2 max-[640px]:grid-cols-1">
        <PulseCard
          label="Total Orders"
          value={counts.total}
          caption="All orders on record"
          tone="bg-[rgba(212,175,55,0.16)] text-[#D4AF37]"
          icon={<FiPackage size={19} />}
        />
        <PulseCard
          label="Pending / Processing"
          value={counts.processing}
          caption="Awaiting pack or rider"
          tone="bg-[rgba(245,158,11,0.14)] text-[#B45309]"
          icon={<FiClock size={19} />}
        />
        <PulseCard
          label="Delivered / Completed"
          value={counts.delivered}
          caption="Successfully fulfilled"
          tone="bg-[rgba(16,185,129,0.14)] text-[#059669]"
          icon={<FiCheckCircle size={19} />}
        />
        <PulseCard
          label="Faulty / Returns Flagged"
          value={counts.faulty}
          caption="Leaks, breakage, wrong scent"
          tone="bg-[rgba(248,113,113,0.14)] text-[#DC2626]"
          icon={<FiAlertTriangle size={19} />}
        />
      </div>

      <section className="rounded-[14px] border border-[#E5E7EB] bg-[#FFFFFF] p-[20px] shadow-[0_8px_24px_rgba(26,31,44,0.06)]">
        <div className="flex flex-wrap items-center justify-between gap-[12px]">
          <div className="flex flex-wrap items-center gap-[6px]">
            {TABS.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`rounded-full px-[12px] py-[6px] text-[11px] font-[700] transition ${
                  activeTab === tab
                    ? "bg-[#D4AF37] text-[#1A1F2C]"
                    : "bg-[#F3F4F6] text-[#6B7280] hover:bg-[#E5E7EB]"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-[10px]">
            <div className="relative w-[260px] max-[640px]:w-full">
              <FiSearch
                size={15}
                className="pointer-events-none absolute left-[12px] top-1/2 -translate-y-1/2 text-[#9CA3AF]"
              />
              <input
                type="text"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Order ID, customer, perfume..."
                aria-label="Search orders"
                className="h-[38px] w-full rounded-[9px] border border-[#E5E7EB] bg-[#FFFFFF] pl-[34px] pr-[12px] text-[12px] text-[#1A1F2C] outline-none placeholder:text-[#9CA3AF] focus:border-[#D4AF37]"
              />
            </div>
            <div className="relative">
              <select
                value={paymentFilter}
                onChange={(event) => setPaymentFilter(event.target.value)}
                aria-label="Filter by payment status"
                className="h-[38px] appearance-none rounded-[9px] border border-[#E5E7EB] bg-[#FFFFFF] pl-[12px] pr-[32px] text-[12px] font-[600] text-[#1A1F2C] outline-none focus:border-[#D4AF37]"
              >
                <option value="All">All payments</option>
                <option value="Paid">Paid</option>
                <option value="Awaiting Payment">Awaiting Payment</option>
                <option value="Refunded">Refunded</option>
              </select>
              <FiChevronDown
                size={14}
                className="pointer-events-none absolute right-[10px] top-1/2 -translate-y-1/2 text-[#9CA3AF]"
              />
            </div>
          </div>
        </div>
        <p className="mt-[12px] text-[11px] text-[#9CA3AF]">
          Showing {visibleOrders.length} of {orders.length} orders
        </p>
      </section>

      <section className="overflow-x-auto rounded-[14px] border border-[#E5E7EB] bg-[#FFFFFF] shadow-[0_8px_24px_rgba(26,31,44,0.06)]">
        <table className="w-full min-w-[980px] border-collapse text-left">
          <thead>
            <tr className="bg-[#F9FAFB]">
              {[
                "Order ID & Date",
                "Customer & Zone",
                "Perfumes Ordered",
                "Total & Payment",
                "Order Status",
              ].map((heading) => (
                <th
                  key={heading}
                  className="border-b border-[#E5E7EB] px-[14px] py-[11px] text-[10px] font-[700] uppercase tracking-[0.07em] text-[#9CA3AF]"
                >
                  {heading}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {visibleOrders.map((order) => (
              <tr
                key={order.id}
                onClick={() => setSelectedId(order.id)}
                className="cursor-pointer border-b border-[#F3F4F6] transition last:border-b-0 hover:bg-[#FFFBEB]"
              >
                <td className="px-[14px] py-[13px]">
                  <p className="text-[12px] font-[700] text-[#1A1F2C]">{order.id}</p>
                  <p className="mt-[3px] text-[10px] text-[#9CA3AF]">{order.date}</p>
                </td>
                <td className="px-[14px] py-[13px]">
                  <p className="text-[12px] font-[600] text-[#1A1F2C]">
                    {order.customer}
                  </p>
                  <p className="mt-[3px] text-[10px] text-[#9CA3AF]">{order.phone}</p>
                  <p className="mt-[2px] text-[10px] text-[#6B7280]">{order.zone}</p>
                </td>
                <td className="max-w-[260px] px-[14px] py-[13px]">
                  <p className="text-[11px] leading-[1.5] text-[#4B5563]">
                    {order.items
                      .map((item) => `${item.quantity}x ${item.name} (${item.size})`)
                      .join(", ")}
                  </p>
                </td>
                <td className="px-[14px] py-[13px]">
                  <p className="text-[12px] font-[700] text-[#1A1F2C]">
                    ₦{order.total.toLocaleString("en-NG")}
                  </p>
                  <div className="mt-[5px]">
                    <PaymentBadge payment={order.payment} />
                  </div>
                </td>
                <td className="px-[14px] py-[13px]">
                  <StatusBadge status={order.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {visibleOrders.length === 0 && (
          <p className="py-[32px] text-center text-[12px] text-[#9CA3AF]">
            No orders match the current filters.
          </p>
        )}
      </section>

      {toast && (
        <div className="fixed bottom-[20px] right-[20px] z-40 flex items-center gap-[8px] rounded-[10px] bg-[#1A1F2C] px-[16px] py-[12px] text-[12px] font-[600] text-[#FFFFFF] shadow-[0_12px_32px_rgba(0,0,0,0.25)]">
          <FiCheck size={15} className="text-[#6EE7B7]" />
          {toast}
        </div>
      )}

      <OrderDrawer
        order={selectedOrder}
        onClose={() => setSelectedId(null)}
        onStatusChange={handleStatusChange}
        onPaymentChange={handlePaymentChange}
      />
    </div>
  );
};

export default SystemSettings;

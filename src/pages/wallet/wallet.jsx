import React, { useEffect, useMemo, useState } from "react";
import {
  FiArrowDownLeft,
  FiArrowUpRight,
  FiCheck,
  FiChevronDown,
  FiSearch,
  FiX,
} from "react-icons/fi";

const INITIAL_BALANCE = 2480000;
const GROSS_REVENUE = 5240000;
const TOTAL_REFUNDS = 185000;

const bankAccounts = [
  { bank: "GTBank", masked: "•••• 4821", holder: "Gifted Empire Ltd" },
  { bank: "Access Bank", masked: "•••• 7710", holder: "Gifted Empire Ltd" },
  { bank: "Zenith Bank", masked: "•••• 3392", holder: "Gifted Empire Ltd" },
];

const initialTransactions = [
  { ref: "TRX-8942", date: "Nov 26, 2026", description: "Order #GE-1042 — 2x Oud Satin Mood (100ml)", category: "Order Payout", amount: 222000, status: "Cleared" },
  { ref: "TRX-8941", date: "Nov 26, 2026", description: "Order #GE-1041 — 1x Sauvage Elixir, 3x Oud Satin Oil", category: "Order Payout", amount: 137000, status: "Pending" },
  { ref: "TRX-8938", date: "Nov 25, 2026", description: "Supplier restock — 40x Oud Satin Mood", category: "Restock", amount: -340000, status: "Cleared" },
  { ref: "TRX-8935", date: "Nov 25, 2026", description: "Refund — Faulty Atomizer (#GE-1038)", category: "Refund", amount: -78000, status: "Cleared" },
  { ref: "TRX-8930", date: "Nov 24, 2026", description: "Withdrawal to GTBank •••• 4821", category: "Withdrawal", amount: -500000, status: "Cleared" },
  { ref: "TRX-8927", date: "Nov 24, 2026", description: "Order #GE-1039 — 2x Baccarat Rouge 540 (50ml)", category: "Order Payout", amount: 245000, status: "Cleared" },
  { ref: "TRX-8922", date: "Nov 23, 2026", description: "Delivery logistics — rider batch settlement", category: "Restock", amount: -46000, status: "Cleared" },
  { ref: "TRX-8918", date: "Nov 23, 2026", description: "Order #GE-1037 — 5x Black Opium (50ml)", category: "Order Payout", amount: 531000, status: "Cleared" },
  { ref: "TRX-8914", date: "Nov 22, 2026", description: "Refund — Broken bottle (#GE-1034)", category: "Refund", amount: -105000, status: "Reversed" },
  { ref: "TRX-8909", date: "Nov 22, 2026", description: "Order #GE-1036 — 6x Dior Sauvage (6ml Oil)", category: "Order Payout", amount: 75000, status: "Cleared" },
  { ref: "TRX-8903", date: "Nov 21, 2026", description: "Supplier restock — perfume oil bundles", category: "Restock", amount: -128000, status: "Pending" },
  { ref: "TRX-8897", date: "Nov 21, 2026", description: "Order #GE-1032 — 1x Chanel No. 5, 1x J'adore", category: "Order Payout", amount: 213000, status: "Cleared" },
];

const TABS = [
  "All Transactions",
  "Customer Payments (In)",
  "Withdrawals (Out)",
  "Restock / Supplier",
  "Faulty Refunds",
];

const categoryStyles = {
  "Order Payout": "bg-[rgba(16,185,129,0.14)] text-[#047857]",
  "Top-Up": "bg-[rgba(16,185,129,0.14)] text-[#047857]",
  Withdrawal: "bg-[rgba(59,130,246,0.14)] text-[#1D4ED8]",
  Restock: "bg-[rgba(212,175,55,0.16)] text-[#8A6D15]",
  Refund: "bg-[rgba(248,113,113,0.16)] text-[#B91C1C]",
};

const statusStyles = {
  Cleared: "bg-[rgba(16,185,129,0.14)] text-[#047857]",
  Pending: "bg-[rgba(212,175,55,0.16)] text-[#8A6D15]",
  Reversed: "bg-[#F3F4F6] text-[#6B7280]",
};

const formatNaira = (value) => `₦${Math.abs(value).toLocaleString("en-NG")}`;

const WalletModal = ({ mode, balance, onClose, onSubmit }) => {
  const [amount, setAmount] = useState("");
  const [method, setMethod] = useState(
    mode === "withdraw"
      ? `${bankAccounts[0].bank} ${bankAccounts[0].masked}`
      : "Bank Transfer"
  );
  const [error, setError] = useState("");

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  const numericAmount = Number(amount);
  const projectedBalance =
    mode === "withdraw" ? balance - numericAmount : balance + numericAmount;

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!Number.isFinite(numericAmount) || numericAmount <= 0) {
      setError("Enter an amount greater than zero.");
      return;
    }
    if (mode === "withdraw" && numericAmount > balance) {
      setError("Amount exceeds your available balance.");
      return;
    }
    onSubmit({ amount: numericAmount, method });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[rgba(15,23,42,0.65)] p-[20px] backdrop-blur-[3px]"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-[460px] rounded-[16px] border border-[#E5E7EB] bg-[#FFFFFF] p-[26px] shadow-[0_24px_60px_rgba(0,0,0,0.3)]">
        <div className="mb-[20px] flex items-start justify-between gap-[12px]">
          <div>
            <h2 className="text-[20px] font-[700] text-[#1A1F2C]">
              {mode === "withdraw" ? "Withdraw Funds" : "Fund Wallet"}
            </h2>
            <p className="mt-[4px] text-[11px] text-[#6B7280]">
              {mode === "withdraw"
                ? "Move funds from your wallet to a settlement account."
                : "Add funds to your available wallet balance."}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="flex h-[30px] w-[30px] shrink-0 items-center justify-center rounded-full bg-[#F3F4F6] text-[#6B7280] hover:bg-[#E5E7EB]"
          >
            <FiX size={16} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-[16px]">
          <div>
            <label
              className="mb-[7px] block text-[11px] font-[700] uppercase tracking-[0.08em] text-[#6B7280]"
              htmlFor="amount"
            >
              Amount (₦)
            </label>
            <input
              id="amount"
              type="number"
              min="1"
              value={amount}
              onChange={(event) => {
                setAmount(event.target.value);
                setError("");
              }}
              placeholder="e.g. 150000"
              className="h-[44px] w-full rounded-[10px] border border-[#E5E7EB] bg-[#FFFFFF] px-[12px] text-[14px] font-[600] text-[#1A1F2C] outline-none placeholder:text-[#9CA3AF] focus:border-[#D4AF37]"
            />
          </div>

          <div>
            <label
              className="mb-[7px] block text-[11px] font-[700] uppercase tracking-[0.08em] text-[#6B7280]"
              htmlFor="method"
            >
              {mode === "withdraw" ? "Payout account" : "Funding method"}
            </label>
            <div className="relative">
              <select
                id="method"
                value={method}
                onChange={(event) => setMethod(event.target.value)}
                className="h-[44px] w-full appearance-none rounded-[10px] border border-[#E5E7EB] bg-[#FFFFFF] px-[12px] pr-[34px] text-[13px] text-[#1A1F2C] outline-none focus:border-[#D4AF37]"
              >
                {mode === "withdraw"
                  ? bankAccounts.map((item) => (
                      <option
                        key={item.bank}
                        value={`${item.bank} ${item.masked}`}
                      >
                        {item.bank} {item.masked} — {item.holder}
                      </option>
                    ))
                  : ["Bank Transfer", "Card"].map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
              </select>
              <FiChevronDown
                size={15}
                className="pointer-events-none absolute right-[12px] top-1/2 -translate-y-1/2 text-[#9CA3AF]"
              />
            </div>
          </div>

          {!error && Number(amount) > 0 && (
            <div className="flex items-center justify-between rounded-[10px] bg-[#F9FAFB] px-[12px] py-[11px] text-[11px]">
              <span className="text-[#6B7280]">Balance after</span>
              <span
                className={`text-[13px] font-[700] ${
                  projectedBalance < 0 ? "text-[#DC2626]" : "text-[#1A1F2C]"
                }`}
              >
                {projectedBalance < 0 ? "−" : ""}
                {formatNaira(projectedBalance)}
              </span>
            </div>
          )}

          {error && (
            <p className="rounded-[9px] bg-[rgba(248,113,113,0.12)] px-[12px] py-[9px] text-[11px] font-[600] text-[#B91C1C]">
              {error}
            </p>
          )}

          <div className="mt-[4px] flex items-center justify-end gap-[10px]">
            <button
              type="button"
              onClick={onClose}
              className="rounded-[10px] border border-[#E5E7EB] px-[16px] py-[10px] text-[12px] font-[700] text-[#6B7280] hover:bg-[#F3F4F6]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className={`rounded-[10px] px-[18px] py-[10px] text-[12px] font-[700] text-[#1A1F2C] transition ${
                mode === "withdraw"
                  ? "bg-[#1A1F2C] text-[#FFFFFF] hover:bg-[#2A3142]"
                  : "bg-[#D4AF37] hover:bg-[#C59B27]"
              }`}
            >
              {mode === "withdraw" ? "Withdraw" : "Add Funds"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

const Wallet = () => {
  const [balance, setBalance] = useState(INITIAL_BALANCE);
  const [transactions, setTransactions] = useState(initialTransactions);
  const [activeTab, setActiveTab] = useState("All Transactions");
  const [search, setSearch] = useState("");
  const [modalMode, setModalMode] = useState(null);
  const [toast, setToast] = useState("");

  const visibleTransactions = useMemo(() => {
    const term = search.trim().toLowerCase();
    return transactions.filter((transaction) => {
      const tabMatch =
        activeTab === "All Transactions" ||
        (activeTab === "Customer Payments (In)" && transaction.amount > 0) ||
        (activeTab === "Withdrawals (Out)" &&
          transaction.category === "Withdrawal") ||
        (activeTab === "Restock / Supplier" &&
          transaction.category === "Restock") ||
        (activeTab === "Faulty Refunds" && transaction.category === "Refund");
      const searchMatch =
        !term ||
        [transaction.ref, transaction.description, transaction.category]
          .join(" ")
          .toLowerCase()
          .includes(term);
      return tabMatch && searchMatch;
    });
  }, [transactions, activeTab, search]);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = window.setTimeout(() => setToast(""), 3000);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const handleSubmit = ({ amount, method }) => {
    const isWithdrawal = modalMode === "withdraw";
    const reference = `TRX-${8950 + transactions.length}`;
    const transaction = {
      ref: reference,
      date: "Nov 26, 2026",
      description: isWithdrawal
        ? `Withdrawal to ${method}`
        : `Wallet top-up via ${method}`,
      category: isWithdrawal ? "Withdrawal" : "Top-Up",
      amount: isWithdrawal ? -amount : amount,
      status: isWithdrawal ? "Pending" : "Cleared",
    };

    setBalance((previous) =>
      isWithdrawal ? previous - amount : previous + amount
    );
    setTransactions((previous) => [transaction, ...previous]);
    setModalMode(null);
    setActiveTab("All Transactions");
    setSearch("");
    setToast(
      `${isWithdrawal ? "Withdrawal" : "Top-up"} of ${formatNaira(amount)} recorded (${reference})`
    );
  };

  return (
    <div className="flex w-full flex-col gap-[20px] font-sans">
      <div>
        <h1 className="text-[24px] font-[700] leading-tight text-[#1A1F2C]">
          Wallet
        </h1>
        <p className="mt-[4px] text-[12px] text-[#6B7280]">
          Move money in and out, and track every naira that follows an order.
        </p>
      </div>

      {/* Top financial strip */}
      <div className="grid grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] gap-[16px] max-[1000px]:grid-cols-1">
        <div className="flex flex-col justify-between rounded-[14px] border border-[rgba(212,175,55,0.28)] bg-[#1A1F2C] p-[24px] text-[#FFFFFF] shadow-[0_10px_28px_rgba(26,31,44,0.3)]">
          <div>
            <p className="text-[11px] font-[700] uppercase tracking-[0.06em] text-[#D4AF37]">
              Available Wallet Balance
            </p>
            <p className="mt-[10px] text-[34px] font-[700] leading-none">
              {formatNaira(balance)}
            </p>
            <p className="mt-[8px] text-[11px] text-[#9CA3AF]">
              Ready for withdrawal or supplier restocks.
            </p>
          </div>
          <div className="mt-[20px] flex flex-wrap gap-[10px]">
            <button
              type="button"
              onClick={() => setModalMode("withdraw")}
              className="h-[38px] rounded-[9px] border border-[rgba(212,175,55,0.5)] px-[16px] text-[11px] font-[700] text-[#D4AF37] transition hover:bg-[rgba(212,175,55,0.12)]"
            >
              Withdraw Funds
            </button>
            <button
              type="button"
              onClick={() => setModalMode("fund")}
              className="h-[38px] rounded-[9px] bg-[#D4AF37] px-[16px] text-[11px] font-[700] text-[#1A1F2C] transition hover:bg-[#C59B27]"
            >
              + Fund Wallet
            </button>
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-[14px] border border-[#E5E7EB] bg-[#FFFFFF] p-[24px] shadow-[0_8px_24px_rgba(26,31,44,0.06)]">
          <div>
            <p className="text-[10px] font-[700] uppercase tracking-[0.06em] text-[#9CA3AF]">
              Refunds
            </p>
            <div className="mt-[12px] flex flex-col gap-[8px]">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-[6px] text-[11px] text-[#6B7280]">
                  <FiArrowDownLeft size={13} className="text-[#059669]" />
                  Gross 
                </span>
                <span className="text-[15px] font-[700] text-[#059669]">
                  +{formatNaira(GROSS_REVENUE)}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-[6px] text-[11px] text-[#6B7280]">
                  <FiArrowUpRight size={13} className="text-[#DC2626]" />
                  Faulty refunds
                </span>
                <span className="text-[15px] font-[700] text-[#DC2626]">
                  −{formatNaira(TOTAL_REFUNDS)}
                </span>
              </div>
            </div>
          </div>
          <div className="mt-[16px] flex items-center justify-between border-t border-[#E5E7EB] pt-[12px] text-[11px]">
            <span className="font-[600] text-[#6B7280]">Net</span>
            <span className="text-[14px] font-[700] text-[#1A1F2C]">
              {formatNaira(GROSS_REVENUE - TOTAL_REFUNDS)}
            </span>
          </div>
        </div>
      </div>

      {/* Transaction ledger */}
      <section className="rounded-[14px] border border-[#E5E7EB] bg-[#FFFFFF] p-[20px] shadow-[0_8px_24px_rgba(26,31,44,0.06)]">
        <div className="flex flex-wrap items-center justify-between gap-[12px]">
          <div className="flex flex-wrap items-center gap-[6px]">
            {TABS.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`rounded-full px-[11px] py-[6px] text-[10px] font-[700] transition ${
                  activeTab === tab
                    ? "bg-[#D4AF37] text-[#1A1F2C]"
                    : "bg-[#F3F4F6] text-[#6B7280] hover:bg-[#E5E7EB]"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
          <div className="relative w-[250px] max-[640px]:w-full">
            <FiSearch
              size={14}
              className="pointer-events-none absolute left-[11px] top-1/2 -translate-y-1/2 text-[#9CA3AF]"
            />
            <input
              type="text"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Reference, order or description..."
              aria-label="Search transactions"
              className="h-[36px] w-full rounded-[9px] border border-[#E5E7EB] bg-[#FFFFFF] pl-[32px] pr-[11px] text-[11px] text-[#1A1F2C] outline-none placeholder:text-[#9CA3AF] focus:border-[#D4AF37]"
            />
          </div>
        </div>
        <p className="mt-[12px] text-[11px] text-[#9CA3AF]">
          Showing {visibleTransactions.length} of {transactions.length} transactions
        </p>

        <div className="mt-[12px] overflow-x-auto rounded-[10px] border border-[#E5E7EB]">
          <table className="w-full min-w-[800px] border-collapse text-left">
            <thead>
              <tr className="bg-[#F9FAFB]">
                {[
                  "Reference & Date",
                  "Description & Linked Order",
                  "Category",
                  "Amount",
                  "Status",
                ].map((heading) => (
                  <th
                    key={heading}
                    className="border-b border-[#E5E7EB] px-[13px] py-[10px] text-[10px] font-[700] uppercase tracking-[0.07em] text-[#9CA3AF]"
                  >
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {visibleTransactions.map((transaction) => (
                <tr
                  key={transaction.ref}
                  className="border-b border-[#F3F4F6] last:border-b-0 hover:bg-[#FFFBEB]"
                >
                  <td className="px-[13px] py-[12px]">
                    <p className="text-[12px] font-[700] text-[#1A1F2C]">
                      {transaction.ref}
                    </p>
                    <p className="mt-[3px] text-[10px] text-[#9CA3AF]">
                      {transaction.date}
                    </p>
                  </td>
                  <td className="max-w-[300px] px-[13px] py-[12px] text-[11px] leading-[1.5] text-[#4B5563]">
                    {transaction.description}
                  </td>
                  <td className="px-[13px] py-[12px]">
                    <span
                      className={`inline-flex rounded-full px-[9px] py-[4px] text-[10px] font-[700] ${categoryStyles[transaction.category]}`}
                    >
                      {transaction.category}
                    </span>
                  </td>
                  <td
                    className={`px-[13px] py-[12px] text-[12px] font-[700] ${
                      transaction.amount >= 0 ? "text-[#059669]" : "text-[#DC2626]"
                    }`}
                  >
                    {transaction.amount >= 0 ? "+" : "−"}
                    {formatNaira(transaction.amount)}
                  </td>
                  <td className="px-[13px] py-[12px]">
                    <span
                      className={`inline-flex rounded-full px-[9px] py-[4px] text-[10px] font-[700] ${statusStyles[transaction.status]}`}
                    >
                      {transaction.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {visibleTransactions.length === 0 && (
            <p className="py-[28px] text-center text-[12px] text-[#9CA3AF]">
              No transactions match the current filters.
            </p>
          )}
        </div>
      </section>

      {toast && (
        <div className="fixed bottom-[20px] right-[20px] z-40 flex items-center gap-[8px] rounded-[10px] bg-[#1A1F2C] px-[16px] py-[12px] text-[12px] font-[600] text-[#FFFFFF] shadow-[0_12px_32px_rgba(0,0,0,0.25)]">
          <FiCheck size={15} className="text-[#6EE7B7]" />
          {toast}
        </div>
      )}

      {modalMode && (
        <WalletModal
          mode={modalMode}
          balance={balance}
          onClose={() => setModalMode(null)}
          onSubmit={handleSubmit}
        />
      )}
    </div>
  );
};

export default Wallet;

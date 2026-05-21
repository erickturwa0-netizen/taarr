"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import {
  ArrowLeft, ArrowUpRight, Smartphone, Wallet, Check, X,
  Clock, AlertCircle, Phone, History
} from "lucide-react";

const WITHDRAWAL_METHODS = [
  { id: "mpesa", name: "M-Pesa", color: "text-green-400", bg: "bg-green-500/10", border: "border-green-500/20" },
  { id: "airtel", name: "Airtel Money", color: "text-red-400", bg: "bg-red-500/10", border: "border-red-500/20" },
  { id: "tigo", name: "Tigo Pesa", color: "text-blue-400", bg: "bg-blue-500/10", border: "border-blue-500/20" },
];

const MIN_WITHDRAWAL = 10000;

const WITHDRAWAL_HISTORY = [
  { id: 1, amount: 25000, method: "M-Pesa", phone: "0712****34", status: "approved", date: "2026-05-15" },
  { id: 2, amount: 15000, method: "Airtel Money", phone: "0689****12", status: "pending", date: "2026-05-16" },
  { id: 3, amount: 50000, method: "Tigo Pesa", phone: "0655****78", status: "rejected", date: "2026-05-14" },
];

export default function WithdrawPage() {
  const router = useRouter();
  const [selectedMethod, setSelectedMethod] = useState("mpesa");
  const [amount, setAmount] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [activeTab, setActiveTab] = useState("withdraw");

  const balance = 85000;
  const withdrawAmount = parseInt(amount) || 0;
  const isValid = withdrawAmount >= MIN_WITHDRAWAL && withdrawAmount <= balance && phoneNumber.length >= 10;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValid) return;
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setShowSuccess(true);
      setTimeout(() => {
        setShowSuccess(false);
        setAmount("");
        setPhoneNumber("");
      }, 2500);
    }, 1500);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "approved": return "text-green-400 bg-green-500/10";
      case "pending": return "text-yellow-400 bg-yellow-500/10";
      case "rejected": return "text-red-400 bg-red-500/10";
      default: return "text-gray-400";
    }
  };

  return (
    <div className="min-h-screen bg-navy-900 text-white pb-24">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-glass border-b border-white/5 backdrop-blur-xl">
        <div className="max-w-lg mx-auto px-4 py-3 flex items-center gap-3">
          <button onClick={() => router.push("/dashboard")} className="p-2 hover:bg-white/5 rounded-lg transition">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-lg font-bold">Withdraw Funds</h1>
        </div>
      </header>

      <div className="max-w-lg mx-auto px-4 py-6 space-y-6">
        {/* Balance Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-br from-navy-800 to-navy-700 rounded-2xl p-5 border border-white/10"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm text-gray-400">Withdrawable Balance</span>
            <Wallet className="w-5 h-5 text-gold-400" />
          </div>
          <p className="text-3xl font-bold text-gradient-gold">{balance.toLocaleString()} <span className="text-lg text-gray-400">TZS</span></p>
          <div className="mt-3 flex items-center gap-2 text-xs text-gray-400">
            <AlertCircle className="w-4 h-4" />
            Minimum withdrawal: {MIN_WITHDRAWAL.toLocaleString()} TZS
          </div>
        </motion.div>

        {/* Tabs */}
        <div className="flex gap-2">
          <button
            onClick={() => setActiveTab("withdraw")}
            className={`flex-1 py-2 rounded-xl text-sm font-medium transition ${
              activeTab === "withdraw" ? "bg-orange-500/20 text-orange-400 border border-orange-500/30" : "bg-white/5 text-gray-400"
            }`}
          >
            Withdraw
          </button>
          <button
            onClick={() => setActiveTab("history")}
            className={`flex-1 py-2 rounded-xl text-sm font-medium transition ${
              activeTab === "history" ? "bg-orange-500/20 text-orange-400 border border-orange-500/30" : "bg-white/5 text-gray-400"
            }`}
          >
            History
          </button>
        </div>

        {activeTab === "withdraw" ? (
          <motion.form
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            onSubmit={handleSubmit}
            className="space-y-5"
          >
            {/* Method Selection */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-3">Select Method</label>
              <div className="grid grid-cols-3 gap-3">
                {WITHDRAWAL_METHODS.map((method) => (
                  <button
                    key={method.id}
                    type="button"
                    onClick={() => setSelectedMethod(method.id)}
                    className={`p-3 rounded-xl border transition text-center ${
                      selectedMethod === method.id
                        ? `${method.bg} ${method.border} ${method.color}`
                        : "bg-white/5 border-white/10 text-gray-400"
                    }`}
                  >
                    <Smartphone className="w-6 h-6 mx-auto mb-1" />
                    <span className="text-xs font-medium">{method.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Phone Number */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Phone Number</label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                <input
                  type="tel"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, ""))}
                  className="w-full pl-10 pr-4 py-3 bg-navy-800 border border-white/10 rounded-xl focus:border-orange-500 focus:outline-none"
                  placeholder="07XX XXX XXX"
                  maxLength={12}
                  required
                />
              </div>
            </div>

            {/* Amount */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Amount (TZS)</label>
              <div className="relative">
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className={`w-full px-4 py-3 bg-navy-800 border rounded-xl focus:outline-none text-lg font-bold ${
                    withdrawAmount > 0 && (withdrawAmount < MIN_WITHDRAWAL || withdrawAmount > balance)
                      ? "border-red-500 focus:border-red-500"
                      : "border-white/10 focus:border-orange-500"
                  }`}
                  placeholder="0"
                  min={MIN_WITHDRAWAL}
                  max={balance}
                  required
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 font-medium">TZS</span>
              </div>
              {withdrawAmount > 0 && withdrawAmount < MIN_WITHDRAWAL && (
                <p className="text-xs text-red-400 mt-1">Minimum withdrawal is {MIN_WITHDRAWAL.toLocaleString()} TZS</p>
              )}
              {withdrawAmount > balance && (
                <p className="text-xs text-red-400 mt-1">Insufficient balance</p>
              )}
            </div>

            {/* Quick Amounts */}
            <div className="flex gap-2">
              {[10000, 25000, 50000, 100000].map((amt) => (
                <button
                  key={amt}
                  type="button"
                  onClick={() => setAmount(amt.toString())}
                  className="flex-1 py-2 bg-white/5 rounded-lg text-xs font-medium hover:bg-white/10 transition"
                >
                  {amt.toLocaleString()}
                </button>
              ))}
            </div>

            {/* Summary */}
            <div className="bg-glass rounded-xl p-4 border border-white/10 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Amount</span>
                <span className="font-medium">{withdrawAmount.toLocaleString()} TZS</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Fee</span>
                <span className="font-medium text-green-400">Free</span>
              </div>
              <div className="border-t border-white/10 pt-2 flex justify-between">
                <span className="font-medium">Total Receive</span>
                <span className="font-bold text-gradient-gold">{withdrawAmount.toLocaleString()} TZS</span>
              </div>
            </div>

            <button
              type="submit"
              disabled={!isValid || submitting}
              className="w-full py-4 bg-gradient-to-r from-orange-500 to-orange-600 rounded-xl font-bold text-lg glow-orange hover:scale-[1.02] transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {submitting ? (
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 1 }}
                  className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full mx-auto"
                />
              ) : (
                "Request Withdrawal"
              )}
            </button>
          </motion.form>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-3"
          >
            {WITHDRAWAL_HISTORY.map((item) => (
              <div key={item.id} className="bg-glass rounded-xl p-4 border border-white/5">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${getStatusColor(item.status)}`}>
                      <ArrowUpRight className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-medium">{item.amount.toLocaleString()} TZS</p>
                      <p className="text-xs text-gray-400">{item.method}</p>
                    </div>
                  </div>
                  <span className={`text-xs px-2 py-1 rounded-full capitalize ${getStatusColor(item.status)}`}>
                    {item.status}
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <span>{item.phone}</span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {item.date}
                  </span>
                </div>
              </div>
            ))}
          </motion.div>
        )}
      </div>

      {/* Success Modal */}
      <AnimatePresence>
        {showSuccess && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm px-4"
          >
            <motion.div
              initial={{ scale: 0.5 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.5 }}
              className="bg-gradient-to-br from-navy-800 to-navy-900 rounded-3xl p-8 border border-green-500/30 text-center max-w-sm w-full"
            >
              <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-green-500/20 flex items-center justify-center glow-green">
                <Check className="w-10 h-10 text-green-400" />
              </div>
              <h2 className="text-xl font-bold text-gradient-gold mb-2">Request Submitted!</h2>
              <p className="text-gray-400">Your withdrawal request is pending admin approval.</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom Nav */}
      <nav className="fixed bottom-0 left-0 right-0 bg-navy-800/90 backdrop-blur-xl border-t border-white/5 z-40">
        <div className="max-w-lg mx-auto flex items-center justify-around py-2">
          {[
            { id: "home", icon: Wallet, label: "Home", path: "/dashboard" },
            { id: "mining", icon: ArrowUpRight, label: "Mining", path: "/dashboard" },
            { id: "recharge", icon: Smartphone, label: "Recharge", path: "/recharge" },
            { id: "withdraw", icon: ArrowUpRight, label: "Withdraw", path: "/withdraw" },
            { id: "profile", icon: Phone, label: "Profile", path: "/profile" },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => router.push(item.path)}
              className={`flex flex-col items-center gap-1 p-2 rounded-xl ${item.id === "withdraw" ? "text-orange-400" : "text-gray-500"}`}
            >
              <item.icon className="w-5 h-5" />
              <span className="text-xs">{item.label}</span>
            </button>
          ))}
        </div>
      </nav>
    </div>
  );
}

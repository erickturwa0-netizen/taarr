"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import {
  ArrowLeft, CreditCard, Smartphone, Upload, Check, X,
  Shield, Zap, Crown, Gem, ChevronRight, Copy, Clock
} from "lucide-react";

const PACKAGES = [
  {
    id: "bronze",
    name: "Bronze",
    price: 5000,
    speed: 1000,
    color: "from-orange-700 to-amber-900",
    borderColor: "border-orange-600",
    icon: Shield,
    benefits: ["1,000 TZS/hour", "Basic Support", "Daily Claims"],
  },
  {
    id: "silver",
    name: "Silver",
    price: 10000,
    speed: 3000,
    color: "from-gray-500 to-gray-700",
    borderColor: "border-gray-400",
    icon: Zap,
    benefits: ["3,000 TZS/hour", "Priority Support", "Daily Claims", "5% Bonus"],
  },
  {
    id: "gold",
    name: "Gold",
    price: 20000,
    speed: 7000,
    color: "from-yellow-600 to-amber-700",
    borderColor: "border-yellow-500",
    icon: Crown,
    benefits: ["7,000 TZS/hour", "VIP Support", "Daily Claims", "10% Bonus", "Spin Wheel"],
  },
  {
    id: "diamond",
    name: "Diamond",
    price: 50000,
    speed: 15000,
    color: "from-cyan-600 to-blue-800",
    borderColor: "border-cyan-400",
    icon: Gem,
    benefits: ["15,000 TZS/hour", "24/7 Support", "Daily Claims", "15% Bonus", "Spin Wheel", "VIP Badge"],
  },
];

export default function RechargePage() {
  const router = useRouter();
  const [selectedPackage, setSelectedPackage] = useState<string | null>(null);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const selectedPkg = PACKAGES.find((p) => p.id === selectedPackage);

  const handlePackageSelect = (pkgId: string) => {
    setSelectedPackage(pkgId);
    setShowPaymentModal(true);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      setUploadedFile(e.target.files[0]);
    }
  };

  const handleSubmit = async () => {
    if (!uploadedFile) return;
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
      setTimeout(() => {
        setShowPaymentModal(false);
        setSubmitted(false);
        setUploadedFile(null);
        setSelectedPackage(null);
      }, 2000);
    }, 2000);
  };

  const copyNumber = () => {
    navigator.clipboard.writeText("0765425999");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-navy-900 text-white pb-24">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-glass border-b border-white/5 backdrop-blur-xl">
        <div className="max-w-lg mx-auto px-4 py-3 flex items-center gap-3">
          <button onClick={() => router.push("/dashboard")} className="p-2 hover:bg-white/5 rounded-lg transition">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-lg font-bold">Recharge & Upgrade</h1>
        </div>
      </header>

      <div className="max-w-lg mx-auto px-4 py-6 space-y-6">
        {/* Current Package */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-br from-navy-800 to-navy-700 rounded-2xl p-5 border border-white/10"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm text-gray-400">Current Package</span>
            <span className="text-xs px-2 py-1 bg-green-500/20 text-green-400 rounded-full">Active</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gray-500/20 flex items-center justify-center">
              <Zap className="w-6 h-6 text-gray-400" />
            </div>
            <div>
              <p className="font-bold text-lg">Silver Package</p>
              <p className="text-sm text-gray-400">3,000 TZS/hour mining speed</p>
            </div>
          </div>
        </motion.div>

        {/* Packages */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <h2 className="text-lg font-bold mb-4 text-gradient-gold">Upgrade Packages</h2>
          <div className="space-y-4">
            {PACKAGES.map((pkg, i) => {
              const Icon = pkg.icon;
              return (
                <motion.div
                  key={pkg.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ scale: 1.02 }}
                  onClick={() => handlePackageSelect(pkg.id)}
                  className={`relative rounded-2xl p-5 border cursor-pointer transition overflow-hidden ${pkg.borderColor} border-opacity-30 hover:border-opacity-60`}
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${pkg.color} opacity-10`} />
                  <div className="relative flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${pkg.color} bg-opacity-20 flex items-center justify-center`}>
                        <Icon className="w-7 h-7 text-white" />
                      </div>
                      <div>
                        <h3 className="font-bold text-lg">{pkg.name}</h3>
                        <p className="text-sm text-gray-400">{pkg.speed.toLocaleString()} TZS/hour</p>
                        <div className="flex gap-2 mt-2">
                          {pkg.benefits.slice(0, 2).map((b, j) => (
                            <span key={j} className="text-xs px-2 py-0.5 bg-white/10 rounded-full">{b}</span>
                          ))}
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-gradient-gold">{pkg.price.toLocaleString()}</p>
                      <p className="text-xs text-gray-400">TZS</p>
                      <ChevronRight className="w-5 h-5 text-gray-500 mt-2 ml-auto" />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Instructions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-glass rounded-2xl p-5 border border-white/10"
        >
          <h3 className="font-bold mb-3 flex items-center gap-2">
            <Clock className="w-5 h-5 text-orange-400" />
            How to Recharge
          </h3>
          <ol className="space-y-2 text-sm text-gray-400">
            <li className="flex items-start gap-2">
              <span className="w-5 h-5 rounded-full bg-orange-500/20 text-orange-400 flex items-center justify-center text-xs flex-shrink-0 mt-0.5">1</span>
              Select your desired package above
            </li>
            <li className="flex items-start gap-2">
              <span className="w-5 h-5 rounded-full bg-orange-500/20 text-orange-400 flex items-center justify-center text-xs flex-shrink-0 mt-0.5">2</span>
              Send payment via M-Pesa to 0765425999
            </li>
            <li className="flex items-start gap-2">
              <span className="w-5 h-5 rounded-full bg-orange-500/20 text-orange-400 flex items-center justify-center text-xs flex-shrink-0 mt-0.5">3</span>
              Upload payment screenshot for verification
            </li>
            <li className="flex items-start gap-2">
              <span className="w-5 h-5 rounded-full bg-orange-500/20 text-orange-400 flex items-center justify-center text-xs flex-shrink-0 mt-0.5">4</span>
              Admin will approve within 24 hours
            </li>
          </ol>
        </motion.div>
      </div>

      {/* Payment Modal */}
      <AnimatePresence>
        {showPaymentModal && selectedPkg && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/60 backdrop-blur-sm"
          >
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="bg-gradient-to-br from-navy-800 to-navy-900 w-full max-w-lg rounded-t-3xl sm:rounded-3xl border border-white/10 max-h-[90vh] overflow-y-auto"
            >
              {!submitted ? (
                <>
                  <div className="p-6 border-b border-white/5 flex items-center justify-between">
                    <div>
                      <h2 className="text-xl font-bold text-gradient-gold">Payment Details</h2>
                      <p className="text-sm text-gray-400">{selectedPkg.name} Package</p>
                    </div>
                    <button
                      onClick={() => setShowPaymentModal(false)}
                      className="p-2 hover:bg-white/5 rounded-lg"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="p-6 space-y-6">
                    {/* Amount */}
                    <div className="bg-gradient-to-br from-orange-500/10 to-orange-600/10 rounded-2xl p-5 border border-orange-500/20 text-center">
                      <p className="text-sm text-gray-400 mb-1">Amount to Pay</p>
                      <p className="text-4xl font-bold text-gradient-gold">{selectedPkg.price.toLocaleString()} TZS</p>
                    </div>

                    {/* M-Pesa Details */}
                    <div className="bg-glass rounded-xl p-4 border border-white/10">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-10 h-10 rounded-lg bg-green-500/20 flex items-center justify-center">
                          <Smartphone className="w-5 h-5 text-green-400" />
                        </div>
                        <div>
                          <p className="font-medium">M-Pesa Tanzania</p>
                          <p className="text-xs text-gray-400">Mobile Money Payment</p>
                        </div>
                      </div>

                      <div className="space-y-3">
                        <div className="flex items-center justify-between p-3 bg-navy-900/50 rounded-lg">
                          <span className="text-sm text-gray-400">Paybill Number</span>
                          <div className="flex items-center gap-2">
                            <span className="font-bold">0765425999</span>
                            <button onClick={copyNumber} className="p-1 hover:bg-white/5 rounded">
                              {copied ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4 text-gray-400" />}
                            </button>
                          </div>
                        </div>
                        <div className="flex items-center justify-between p-3 bg-navy-900/50 rounded-lg">
                          <span className="text-sm text-gray-400">Account Name</span>
                          <span className="font-bold">TANZAMINE</span>
                        </div>
                        <div className="flex items-center justify-between p-3 bg-navy-900/50 rounded-lg">
                          <span className="text-sm text-gray-400">Package</span>
                          <span className="font-bold">{selectedPkg.name}</span>
                        </div>
                      </div>
                    </div>

                    {/* Upload */}
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        Upload Payment Screenshot
                      </label>
                      <div className="relative">
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleFileUpload}
                          className="hidden"
                          id="payment-screenshot"
                        />
                        <label
                          htmlFor="payment-screenshot"
                          className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-white/20 rounded-xl cursor-pointer hover:border-orange-500/50 transition"
                        >
                          {uploadedFile ? (
                            <div className="text-center">
                              <Check className="w-8 h-8 text-green-400 mx-auto mb-2" />
                              <p className="text-sm text-green-400">{uploadedFile.name}</p>
                            </div>
                          ) : (
                            <>
                              <Upload className="w-8 h-8 text-gray-500 mb-2" />
                              <p className="text-sm text-gray-400">Click to upload screenshot</p>
                              <p className="text-xs text-gray-600">JPG, PNG up to 5MB</p>
                            </>
                          )}
                        </label>
                      </div>
                    </div>

                    <button
                      onClick={handleSubmit}
                      disabled={!uploadedFile || submitting}
                      className="w-full py-4 bg-gradient-to-r from-orange-500 to-orange-600 rounded-xl font-bold text-lg glow-orange hover:scale-[1.02] transition disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {submitting ? (
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ repeat: Infinity, duration: 1 }}
                          className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full mx-auto"
                        />
                      ) : (
                        "Submit for Verification"
                      )}
                    </button>
                  </div>
                </>
              ) : (
                <div className="p-12 text-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="w-20 h-20 mx-auto mb-4 rounded-full bg-green-500/20 flex items-center justify-center glow-green"
                  >
                    <Check className="w-10 h-10 text-green-400" />
                  </motion.div>
                  <h3 className="text-xl font-bold text-gradient-gold mb-2">Request Submitted!</h3>
                  <p className="text-gray-400">Your recharge request is pending admin approval.</p>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom Nav */}
      <nav className="fixed bottom-0 left-0 right-0 bg-navy-800/90 backdrop-blur-xl border-t border-white/5 z-40">
        <div className="max-w-lg mx-auto flex items-center justify-around py-2">
          {[
            { id: "home", icon: CreditCard, label: "Home", path: "/dashboard" },
            { id: "mining", icon: Zap, label: "Mining", path: "/dashboard" },
            { id: "recharge", icon: CreditCard, label: "Recharge", path: "/recharge" },
            { id: "withdraw", icon: ArrowLeft, label: "Withdraw", path: "/withdraw" },
            { id: "profile", icon: Shield, label: "Profile", path: "/profile" },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => router.push(item.path)}
              className={`flex flex-col items-center gap-1 p-2 rounded-xl ${item.id === "recharge" ? "text-orange-400" : "text-gray-500"}`}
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

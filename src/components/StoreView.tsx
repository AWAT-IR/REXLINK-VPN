import React, { useState } from "react";
import { VpnPlan, PurchaseOrder } from "../types";
import { Check, ShieldCheck, Zap, CreditCard, Tag, Sparkles, AlertCircle, Clock } from "lucide-react";

interface StoreViewProps {
  plans: VpnPlan[];
  selectedPlan: VpnPlan | null;
  onSelectPlan: (plan: VpnPlan) => void;
  invoices: PurchaseOrder[];
  subscriptionLevel: string;
  subscriptionExpDate: string;
  onCompletePurchase: (plan: VpnPlan, coupon?: string) => Promise<void>;
}

export const StoreView: React.FC<StoreViewProps> = ({
  plans,
  selectedPlan,
  onSelectPlan,
  invoices,
  subscriptionLevel,
  subscriptionExpDate,
  onCompletePurchase
}) => {
  const [coupon, setCoupon] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [showCheckout, setShowCheckout] = useState(false);
  const [appliedDiscount, setAppliedDiscount] = useState<number>(0);
  const [purchaseSuccess, setPurchaseSuccess] = useState(false);

  const handleApplyCoupon = () => {
    if (coupon.toUpperCase() === "VIP50") {
      setAppliedDiscount(50);
    } else if (coupon.toUpperCase() === "ARCH2026") {
      setAppliedDiscount(30);
    } else {
      alert("Invalid coupon code. Try 'VIP50' or 'ARCH2026'");
    }
  };

  const handlePay = async () => {
    if (!selectedPlan) return;
    setIsProcessing(true);
    try {
      await onCompletePurchase(selectedPlan, appliedDiscount > 0 ? coupon : undefined);
      setPurchaseSuccess(true);
      setTimeout(() => {
        setPurchaseSuccess(false);
        setShowCheckout(false);
      }, 2000);
    } catch (e) {
      alert("Payment processing error");
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="flex-1 flex flex-col p-6 lg:p-8 bg-[#0F172A] overflow-y-auto select-none">
      
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-1">
          <Sparkles className="w-5 h-5 text-cyan-400" />
          <h2 className="text-xl font-bold text-white">VIP Membership & Pass</h2>
        </div>
        <p className="text-xs text-slate-400">
          Unlock high-speed WireGuard 10 Gbps nodes, dedicated gaming routes, and military AES-256 tunnels
        </p>
      </div>

      {/* Current Active Plan Card */}
      <div className="bg-gradient-to-r from-slate-800 to-slate-900 border border-slate-700 p-6 rounded-3xl mb-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <span className="text-[10px] uppercase font-bold text-cyan-400 tracking-wider">
            Active Account License
          </span>
          <h3 className="text-lg font-bold text-white mt-0.5">{subscriptionLevel || "Unlimited Annual Plan"}</h3>
          <p className="text-xs text-slate-400 mt-1 font-mono">
            Valid until: <span className="text-cyan-300">{subscriptionExpDate || "2027-06-03"}</span> • Auto-Renewal Enabled
          </p>
        </div>
        <div className="px-4 py-2 bg-cyan-500/10 border border-cyan-500/30 rounded-xl text-xs font-mono text-cyan-400 font-bold">
          ACTIVE • UNLIMITED
        </div>
      </div>

      {/* Plan Options Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        {plans.map(plan => {
          const isSelected = selectedPlan?.id === plan.id;
          const isPopular = plan.durationMonths === 12;

          return (
            <div
              key={plan.id}
              onClick={() => {
                onSelectPlan(plan);
                setShowCheckout(true);
              }}
              className={`relative p-6 rounded-3xl border transition-all duration-200 cursor-pointer flex flex-col justify-between ${
                isPopular
                  ? "bg-slate-800/80 border-cyan-500/80 shadow-xl shadow-cyan-500/10 ring-1 ring-cyan-500/40"
                  : isSelected
                  ? "bg-slate-800/60 border-cyan-400"
                  : "bg-slate-800/30 border-slate-800 hover:border-slate-700 hover:bg-slate-800/50"
              }`}
            >
              {isPopular && (
                <div className="absolute -top-3 right-6 px-3 py-0.5 bg-cyan-500 text-slate-950 text-[10px] font-black uppercase rounded-full tracking-wider shadow-md">
                  Best Value 80% OFF
                </div>
              )}

              <div>
                <h3 className="text-base font-bold text-white mb-1">{plan.name}</h3>
                <p className="text-2xl font-bold font-mono text-cyan-400 mb-4">
                  ${plan.price.toFixed(2)}
                  <span className="text-xs text-slate-400 font-normal ml-1">
                    / {plan.durationMonths === 1 ? "mo" : `${plan.durationMonths} months`}
                  </span>
                </p>

                <ul className="space-y-2 mb-6">
                  {plan.features.map((feat, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-xs text-slate-300">
                      <Check className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                className={`w-full py-2.5 rounded-xl text-xs font-bold transition ${
                  isPopular
                    ? "bg-cyan-500 hover:bg-cyan-400 text-slate-950 shadow-lg shadow-cyan-500/20"
                    : "bg-slate-700 hover:bg-slate-600 text-white"
                }`}
              >
                Choose {plan.name}
              </button>
            </div>
          );
        })}
      </div>

      {/* Checkout Modal / Overlay if activated */}
      {showCheckout && selectedPlan && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl">
            <h3 className="text-lg font-bold text-white mb-2">Confirm Order & Checkout</h3>
            <p className="text-xs text-slate-400 mb-6">
              Plan: <span className="text-white font-semibold">{selectedPlan.name}</span> (${selectedPlan.price.toFixed(2)})
            </p>

            {/* Coupon field */}
            <div className="mb-6">
              <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-2">
                Have a coupon promo code?
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="e.g. VIP50 or ARCH2026"
                  value={coupon}
                  onChange={e => setCoupon(e.target.value)}
                  className="flex-1 px-3 py-2 bg-slate-800 border border-slate-700 rounded-xl text-xs text-white uppercase focus:outline-none focus:border-cyan-500"
                />
                <button
                  onClick={handleApplyCoupon}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-cyan-400 border border-slate-700 rounded-xl text-xs font-semibold"
                >
                  Apply
                </button>
              </div>
              {appliedDiscount > 0 && (
                <p className="text-[11px] text-emerald-400 mt-1 font-mono">
                  ✓ {appliedDiscount}% discount applied successfully!
                </p>
              )}
            </div>

            {/* Price calculation */}
            <div className="p-4 bg-slate-800/60 rounded-2xl border border-slate-700/80 mb-6 space-y-1.5 text-xs font-mono">
              <div className="flex justify-between text-slate-400">
                <span>Subtotal</span>
                <span>${selectedPlan.price.toFixed(2)}</span>
              </div>
              {appliedDiscount > 0 && (
                <div className="flex justify-between text-emerald-400">
                  <span>Discount ({appliedDiscount}%)</span>
                  <span>-${((selectedPlan.price * appliedDiscount) / 100).toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between text-white font-bold pt-2 border-t border-slate-700 text-sm">
                <span>Total Due</span>
                <span className="text-cyan-400">
                  ${(selectedPlan.price * (1 - appliedDiscount / 100)).toFixed(2)}
                </span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3">
              <button
                onClick={() => setShowCheckout(false)}
                className="flex-1 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-xs font-semibold"
              >
                Cancel
              </button>
              <button
                onClick={handlePay}
                disabled={isProcessing}
                className="flex-1 py-2.5 bg-cyan-500 hover:bg-cyan-400 text-slate-950 rounded-xl text-xs font-bold transition flex items-center justify-center gap-2"
              >
                {isProcessing ? "Authorizing..." : purchaseSuccess ? "Activated!" : "Pay Now"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Invoice History */}
      <div>
        <h3 className="text-sm font-bold text-slate-300 mb-3 flex items-center gap-2">
          <Clock className="w-4 h-4 text-slate-400" />
          Recent Invoices & Orders
        </h3>
        <div className="space-y-2">
          {invoices.map(inv => (
            <div
              key={inv.id}
              className="p-4 bg-slate-800/30 border border-slate-800 rounded-2xl flex items-center justify-between text-xs"
            >
              <div>
                <p className="font-semibold text-white">{inv.planName}</p>
                <p className="text-[10px] text-slate-500 font-mono">Invoice #{inv.invoiceNumber} • {inv.purchaseDate}</p>
              </div>
              <div className="text-right">
                <p className="font-mono text-cyan-400 font-bold">${inv.amount.toFixed(2)}</p>
                <span className="text-[9px] text-emerald-400 uppercase font-mono">{inv.status}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};

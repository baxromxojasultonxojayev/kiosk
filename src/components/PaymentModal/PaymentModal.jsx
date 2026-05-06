import { useState, useEffect } from "react";
import QRCode from "react-qr-code";
import "./style.scss";

const encodePaymeUrl = (canonicalUrl) => {
  try {
    if (!canonicalUrl) return "";
    const u = new URL(canonicalUrl);
    const merchant = u.pathname.replace(/^\//, "");
    const amount = u.searchParams.get("amount") ?? u.searchParams.get("a") ?? "";
    const orderId = u.searchParams.get("account[order_id]") ?? u.searchParams.get("ac.order_id") ?? "";
    const raw = `m=${merchant};ac.order_id=${orderId};a=${amount}`;
    const b64 = btoa(
      String.fromCharCode(...new Uint8Array(new TextEncoder().encode(raw)))
    );
    return `${u.origin}/${b64}`;
  } catch (e) {
    console.error("Payme URL encoding error:", e);
    return canonicalUrl || "";
  }
};

export default function PaymentModal({ isOpen, onClose, type }) {
  const [amount, setAmount] = useState(0);
  const [qrCode, setQrCode] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const kioskId = 4;
  const API_BASE = import.meta.env.VITE_CONTROLLER_API;

  useEffect(() => {
    if (!isOpen) {
      setAmount(0); 
      setQrCode(null);
      setIsSubmitting(false);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const config = {
    payme: {
      title: "Pay Me",
      icon: "💳",
      color: "#00BAAF",
    },
    click: {
      title: "Click",
      icon: "🔵",
      color: "#0088FF",
    },
  };

  const current = config[type] || config.payme;

  const loadClickQR = async () => {
    try {
      const res = await fetch(
        `${API_BASE}/payments/click/generate-qr?kiosk_id=${encodeURIComponent(
          String(kioskId)
        )}&amount=${amount}`
      );
      const ct = res.headers.get("content-type") || "";
      let value = "";
      if (ct.includes("application/json")) {
        const json = await res.json();
        value = json?.data || json?.value || json || "";
        setQrCode(json);
      } else {
        value = await res.text();
        setQrCode(value);
      }
      if (!res.ok) throw new Error(value || "Click QR olishda xatolik");
    } catch (err) {
      console.error(err);
    }
  };

  const handleSubmit = async () => {
    if (amount <= 0 || isSubmitting) return;
    setIsSubmitting(true);
    try {
      if (type === "payme") {
        const response = await fetch(`${API_BASE}/payments/create-invoice`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ post_id: 4, amount }),
        });
        const data = await response.json();
        if (!response.ok) throw new Error(data?.detail || "Payme error");
        setQrCode(data);
      } else {
        await loadClickQR();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const adjustAmount = (delta) => {
    setAmount((prev) => Math.max(0, prev + delta));
  };

  const qrValue = 
    typeof qrCode === "string" 
      ? qrCode 
      : type === "payme" && qrCode?.qr_url 
        ? encodePaymeUrl(qrCode.qr_url) 
        : qrCode?.qr_url || qrCode?.data || qrCode?.value || qrCode?.qr_code || "";

  return (
    <div className="payment-modal-overlay" onClick={onClose}>
      <div className="payment-modal" onClick={(e) => e.stopPropagation()}>
        <button className="payment-modal__close" onClick={onClose}>
          &times;
        </button>

        {!qrCode ? (
          <>
            <div className="payment-modal__header">
              <div className="payment-modal__icon-title">
                <span className="payment-modal__icon">{current.icon}</span>
                <h2 className="payment-modal__title">{current.title}</h2>
              </div>
            </div>

            <div className="payment-modal__amount-selector">
              <button 
                className="payment-modal__adjust-btn" 
                onClick={() => adjustAmount(-1000)}
                disabled={amount <= 0}
              >
                -
              </button>
              <div className="payment-modal__amount-display">
                <span className="payment-modal__amount-value">{amount}</span>
                <span className="payment-modal__amount-currency">so'm</span>
              </div>
              <button 
                className="payment-modal__adjust-btn payment-modal__adjust-btn--plus" 
                onClick={() => adjustAmount(1000)}
              >
                +
              </button>
            </div>

            <button 
              className="payment-modal__submit-btn" 
              onClick={handleSubmit}
              disabled={amount <= 0 || isSubmitting}
            >
              {isSubmitting ? "Ishlov berilmoqda..." : "To'lash"}
            </button>
          </>
        ) : (
          <div className="payment-modal__qr-section">
            <h2 className="payment-modal__title">To'lov uchun skanerlang</h2>
            <div className="payment-modal__qr-container">
              <div className="payment-modal__qr-wrapper">
                <QRCode
                  value={qrValue || "ERROR"}
                  size={256}
                  style={{ height: "auto", maxWidth: "100%", width: "100%" }}
                  fgColor={current.color}
                  viewBox={`0 0 256 256`}
                />
              </div>
            </div>
            <p className="payment-modal__amount-label">To'lov uchun: <strong>{amount} so'm</strong></p>
            <button className="payment-modal__back-btn" onClick={() => setQrCode(null)}>
              Orqaga
            </button>
          </div>
        )}

        <div className="payment-modal__footer">
          <div className="payment-modal__status">
            <span className="payment-modal__status-dot"></span>
            To'lov kutilmoqda...
          </div>
        </div>
      </div>
    </div>
  );
}

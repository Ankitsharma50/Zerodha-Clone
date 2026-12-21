import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "cometra_dashboard_demo_modal_seen";

export default function DemoModal() {
  const [visible, setVisible] = useState(() => {
    try {
      return sessionStorage.getItem(STORAGE_KEY) !== "true";
    } catch {
      return true;
    }
  });

  const handleAcknowledge = useCallback(() => {
    setVisible(false);
    try {
      sessionStorage.setItem(STORAGE_KEY, "true");
    } catch {
      // Ignore storage restrictions; state still closes the pop-up.
    }
  }, []);

  useEffect(() => {
    if (!visible) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e) => {
      if (e.key === "Escape") handleAcknowledge();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [visible, handleAcknowledge]);

  if (!visible) return null;

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        backgroundColor: "rgba(15, 23, 42, 0.58)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "16px",
        boxSizing: "border-box",
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="cometra-dashboard-disclaimer-title"
        style={{
          width: "100%",
          maxWidth: "460px",
          backgroundColor: "#FFFFFF",
          borderRadius: "12px",
          boxShadow: "0 20px 50px rgba(15, 23, 42, 0.25)",
          overflow: "hidden",
          boxSizing: "border-box",
        }}
      >

        <div style={{ padding: "22px 24px 20px" }}>
          <h2
            id="cometra-dashboard-disclaimer-title"
            style={{
              margin: "0 0 12px",
              fontSize: "18px",
              fontWeight: 600,
              color: "#0F172A",
            }}
          >
            Demo Terminal Disclaimer
          </h2>

          <p
            style={{
              margin: "0 0 12px",
              fontSize: "14px",
              lineHeight: 1.6,
              color: "#334155",
            }}
          >
            This trading dashboard began as a Zerodha clone built solely to test
            my web development skills and was later renamed to{" "}
            <strong style={{ color: "#E53915" }}>Cometra</strong>. Some
            elements still resemble Zerodha because not everything has been
            redesigned yet.
          </p>

          <p
            style={{
              margin: "0 0 20px",
              fontSize: "13.5px",
              lineHeight: 1.55,
              color: "#9A3412",
              backgroundColor: "#FFF4ED",
              border: "1px solid #FED7AA",
              borderRadius: "8px",
              padding: "10px 12px",
            }}
          >
            Please do not confuse this app with Zerodha or any affiliated apps.
            All funds, holdings, and orders here are simulated only.
          </p>

          <div style={{ display: "flex", justifyContent: "flex-end" }}>
            <button
              type="button"
              onClick={handleAcknowledge}
              style={{
                background: "linear-gradient(90deg, #FF7A2F, #E53915)",
                color: "#FFFFFF",
                border: "none",
                borderRadius: "6px",
                padding: "9px 20px",
                fontSize: "14px",
                fontWeight: 500,
                cursor: "pointer",
              }}
            >
              I Understand
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
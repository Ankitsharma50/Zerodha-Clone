import { useState } from "react";

const STORAGE_KEY = "cometra_frontend_demo_banner_dismissed";

export default function DemoBanner() {
  const [visible, setVisible] = useState(() => {
    try {
      return sessionStorage.getItem(STORAGE_KEY) !== "true";
    } catch {
      return true;
    }
  });

  if (!visible) return null;

  const handleDismiss = () => {
    setVisible(false);
    try {
      sessionStorage.setItem(STORAGE_KEY, "true");
    } catch {
      // Ignore storage restrictions; state still hides the banner for now.
    }
  };

  return (
    <div
      role="region"
      aria-label="Project disclaimer"
      style={{
        backgroundColor: "#EEF5FC",
        color: "#1E3A5F",
        borderBottom: "1px solid #C8DCF2",
        padding: "10px 16px",
        fontSize: "13px",
        lineHeight: "1.55",
      }}
    >
      <div
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "space-between",
          gap: "12px",
        }}
      >
        <p style={{ margin: 0, flex: 1, textAlign: "center" }}>
          <strong style={{ color: "#387ED1" }}>
            Disclaimer (Web Dev Project):
          </strong>{" "}
          This website started as a Zerodha clone built purely to practice and
          test my full-stack web development skills. I later renamed it to{" "}
          <strong>Cometra</strong>, though not every page or element has been
          updated yet, so parts of the layout, design, and text still resemble
          Zerodha. Please do not confuse this site with Zerodha or any of its
          affiliated apps. All accounts, balances, and trades are simulated
          using virtual data only — please do not enter real brokerage
          credentials.
        </p>

        <button
          type="button"
          onClick={handleDismiss}
          aria-label="Dismiss disclaimer banner"
          title="Dismiss for this session"
          style={{
            background: "transparent",
            border: "none",
            color: "#1E3A5F",
            cursor: "pointer",
            padding: "4px",
            marginTop: "1px",
            borderRadius: "4px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
            opacity: 0.75,
          }}
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M4 4L12 12M12 4L4 12"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </svg>
        </button>
      </div>
    </div>
  );
}
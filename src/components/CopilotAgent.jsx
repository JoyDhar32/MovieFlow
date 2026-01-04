import { useState } from "react";

export default function CopilotAgent() {
  const [open, setOpen] = useState(true);

  return (
    <>
      {/* Floating toggle button */}
      {!open && (
        <button style={toggleButton} onClick={() => setOpen(true)}>
          🎬
        </button>
      )}

      {/* Agent window */}
      {open && (
        <div style={container}>
          {/* Header */}
          <div style={header}>
            <span style={title}>MovieFlow – AI Assistant</span>
            <div>
              <button style={iconBtn} onClick={() => setOpen(false)}>
                ✕
              </button>
            </div>
          </div>

          {/* Iframe */}
          <iframe
            src="https://copilotstudio.microsoft.com/environments/267a23e5-b3ca-e34a-aa4d-832697240bca/bots/copilots_header_4012c/webchat?__version__=2"
            style={iframe}
            allow="microphone; clipboard-read; clipboard-write"
          />
        </div>
      )}
    </>
  );
}

/* ================== styles ================== */

const container = {
  position: "fixed",
  bottom: "20px",
  right: "20px",
  width: "25vw",
  maxWidth: "420px",
  height: "520px",
  background: "#fff",
  borderRadius: "12px",
  boxShadow: "0 12px 40px rgba(0,0,0,0.35)",
  zIndex: 9999,
  overflow: "hidden",
  display: "flex",
  flexDirection: "column",
};

const header = {
  height: "44px",
  background: "#0f4c5c",
  color: "#fff",
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  padding: "0 12px",
  fontSize: "14px",
  fontWeight: 600,
};

const title = {
  whiteSpace: "nowrap",
  overflow: "hidden",
  textOverflow: "ellipsis",
};

const iconBtn = {
  background: "transparent",
  border: "none",
  color: "#fff",
  fontSize: "18px",
  cursor: "pointer",
};

const iframe = {
  flex: 1,
  width: "100%",
  border: "none",
};

const toggleButton = {
  position: "fixed",
  bottom: "24px",
  right: "24px",
  width: "56px",
  height: "56px",
  borderRadius: "50%",
  border: "none",
  background: "#0f4c5c",
  color: "#fff",
  fontSize: "24px",
  cursor: "pointer",
  boxShadow: "0 8px 24px rgba(0,0,0,0.35)",
  zIndex: 9999,
};

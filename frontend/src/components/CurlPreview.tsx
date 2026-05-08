import { useEffect, useRef, useState } from "react";
import { buildCurl } from "../lib/curl";
import type { ApiCall } from "../lib/api";

export interface LastResponse {
  status: number;
  body: unknown;
  error?: string;
}

interface Props {
  preview: ApiCall;
  lastSent: ApiCall | null;
  lastResponse: LastResponse | null;
}

const MIN_HEIGHT = 110;
const STORAGE_KEY = "curl-pane-height";

export function CurlPreview({ preview, lastSent, lastResponse }: Props) {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [paneHeight, setPaneHeight] = useState<number>(() => {
    const saved = Number(localStorage.getItem(STORAGE_KEY));
    return Number.isFinite(saved) && saved >= MIN_HEIGHT ? saved : 240;
  });
  const heightRef = useRef(paneHeight);
  heightRef.current = paneHeight;

  function copyText(text: string, key: string) {
    navigator.clipboard.writeText(text).then(() => {
      setCopiedKey(key);
      setTimeout(() => setCopiedKey((k) => (k === key ? null : k)), 1500);
    });
  }

  const previewStr = buildCurl(preview);
  const lastSentStr = lastSent ? buildCurl(lastSent) : "(nothing sent yet)";

  let responseStr = "(no response yet)";
  let statusLabel = "";
  let statusClass = "";
  if (lastResponse) {
    statusLabel = `${lastResponse.status}`;
    statusClass =
      lastResponse.status >= 200 && lastResponse.status < 300
        ? "ok"
        : lastResponse.status >= 400
          ? "err"
          : "";
    if (lastResponse.error) {
      responseStr = lastResponse.error;
    } else if (lastResponse.body === undefined || lastResponse.body === "") {
      responseStr = "(empty body)";
    } else {
      try {
        responseStr = JSON.stringify(lastResponse.body, null, 2);
      } catch {
        responseStr = String(lastResponse.body);
      }
    }
  }

  // Drag handle: vertical resize from the top edge.
  function onDragStart(e: React.MouseEvent<HTMLDivElement>) {
    e.preventDefault();
    const startY = e.clientY;
    const startH = paneHeight;
    function onMove(ev: MouseEvent) {
      const dy = startY - ev.clientY;
      const max = Math.floor(window.innerHeight * 0.9);
      setPaneHeight(Math.max(MIN_HEIGHT, Math.min(max, startH + dy)));
    }
    function onUp() {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
      document.body.style.cursor = "";
      document.body.style.userSelect = "";
      localStorage.setItem(STORAGE_KEY, String(heightRef.current));
    }
    document.body.style.cursor = "ns-resize";
    document.body.style.userSelect = "none";
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
  }

  // Re-clamp on viewport resize so we never overflow.
  useEffect(() => {
    function onResize() {
      const cap = Math.floor(window.innerHeight * 0.9);
      setPaneHeight((h) => Math.max(MIN_HEIGHT, Math.min(cap, h)));
    }
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <div className="curl-pane" style={{ height: paneHeight }}>
      <div className="curl-handle" onMouseDown={onDragStart} title="Drag to resize" />
      <div className="curl-pane-inner">
        <div>
          <div className="curl-header">
            <span>Preview &mdash; what this button will send</span>
            <button onClick={() => copyText(previewStr, "preview")}>
              {copiedKey === "preview" ? "Copied!" : "Copy"}
            </button>
          </div>
          <div className="curl-box">{previewStr}</div>
        </div>
        <div>
          <div className="curl-header">
            <span>Last sent</span>
            <button onClick={() => lastSent && copyText(buildCurl(lastSent), "sent")} disabled={!lastSent}>
              {copiedKey === "sent" ? "Copied!" : "Copy"}
            </button>
          </div>
          <div className="curl-box">{lastSentStr}</div>
        </div>
        <div>
          <div className="curl-header">
            <span>
              Response{" "}
              {statusLabel && <span className={`status ${statusClass}`}>{statusLabel}</span>}
            </span>
            <button onClick={() => copyText(responseStr, "response")} disabled={!lastResponse}>
              {copiedKey === "response" ? "Copied!" : "Copy"}
            </button>
          </div>
          <div className="curl-box">{responseStr}</div>
        </div>
      </div>
    </div>
  );
}

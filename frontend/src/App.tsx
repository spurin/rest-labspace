import { useEffect, useRef, useState } from "react";
import { ControlPane } from "./components/ControlPane";
import { CurlPreview } from "./components/CurlPreview";
import type { LastResponse } from "./components/CurlPreview";
import { CharacterPane } from "./components/CharacterPane";
import { WelcomeModal } from "./components/WelcomeModal";
import { api, execute } from "./lib/api";
import type { ApiCall } from "./lib/api";
import type { CharacterState, InteractionType } from "./lib/types";

export function App() {
  const [state, setState] = useState<CharacterState | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [preview, setPreview] = useState<ApiCall>(api.getCharacter());
  const [lastSent, setLastSent] = useState<ApiCall | null>(null);
  const [lastResponse, setLastResponse] = useState<LastResponse | null>(null);
  const [pendingInteraction, setPendingInteraction] =
    useState<{ id: number; type: InteractionType } | null>(null);
  // Modal kept in the codebase but no longer shown by default - the Labspace
  // tutorial pane is the primary intro and the auto-popup interrupted its flow.
  // Click the floating `?` button to bring it up on demand.
  const [showWelcome, setShowWelcome] = useState<boolean>(false);
  // The side pane always starts collapsed on a fresh page load - the Labspace
  // tutorial pane is the primary teaching surface. Users can expand it via the
  // ‹/› button; the choice doesn't persist between reloads.
  const [collapsed, setCollapsed] = useState<boolean>(true);
  const [leftWidth, setLeftWidth] = useState<number>(() => {
    const saved = Number(localStorage.getItem("layout-left-width"));
    return Number.isFinite(saved) && saved > 200 ? saved : Math.max(420, Math.floor(window.innerWidth * 0.4));
  });
  const layoutRef = useRef<HTMLDivElement>(null);

  function startDivider(e: React.MouseEvent<HTMLDivElement>) {
    e.preventDefault();
    const startX = e.clientX;
    const startW = leftWidth;
    function onMove(ev: MouseEvent) {
      const dx = ev.clientX - startX;
      const layoutW = layoutRef.current?.clientWidth ?? window.innerWidth;
      const next = Math.max(280, Math.min(layoutW - 240, startW + dx));
      setLeftWidth(next);
    }
    function onUp() {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
      document.body.style.cursor = "";
      document.body.style.userSelect = "";
      localStorage.setItem("layout-left-width", String(leftWidthRef.current));
    }
    document.body.style.cursor = "ew-resize";
    document.body.style.userSelect = "none";
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
  }
  const leftWidthRef = useRef(leftWidth);
  leftWidthRef.current = leftWidth;

  useEffect(() => {
    let cancelled = false;
    // On page load: reset to defaults so each fresh visit starts clean.
    execute(api.resetCharacter())
      .then((r) => {
        if (cancelled) return;
        if (r.ok && isCharacterState(r.body)) setState(r.body);
      })
      .catch((e: Error) => {
        if (!cancelled) setError(e.message);
      });

    const poll = () => {
      execute(api.getCharacter())
        .then((r) => {
          if (cancelled) return;
          if (r.ok && isCharacterState(r.body)) setState(r.body);
        })
        .catch((e: Error) => {
          if (!cancelled) setError(e.message);
        });
    };
    const interval = setInterval(poll, 300);
    return () => {
      cancelled = true;
      clearInterval(interval);
    };
  }, []);

  async function send(call: ApiCall) {
    setError(null);
    setLastSent(call);
    try {
      const result = await execute(call);
      setLastResponse({ status: result.status, body: result.body });
      if (!result.ok) {
        setError(`${call.method} ${call.path} → ${result.status}`);
        return;
      }
      if (isCharacterState(result.body)) setState(result.body);
    } catch (e) {
      const msg = (e as Error).message;
      setError(msg);
      setLastResponse({ status: 0, body: null, error: msg });
    }
  }

  // Trigger the avatar animation when the server's lastInteraction.id changes.
  // This is the single source of truth: a button click and an external curl
  // both flow through this same path (button → POST → state change → effect;
  // curl → state change picked up by polling → effect).
  const lastInteractionId = state?.lastInteraction?.id ?? null;
  useEffect(() => {
    if (!state?.lastInteraction) return;
    setPendingInteraction({
      id: state.lastInteraction.id,
      type: state.lastInteraction.type,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lastInteractionId]);

  function toggleCollapsed() {
    setCollapsed((c) => !c);
  }

  return (
    <div className="app">
      {showWelcome && <WelcomeModal onClose={() => setShowWelcome(false)} />}
      <button className="help-btn" onClick={() => setShowWelcome(true)} title="Show intro">?</button>
      <div className={`layout${collapsed ? " collapsed" : ""}`} ref={layoutRef}>
        {!collapsed && (
          <>
            <div className="left" style={{ width: leftWidth }}>
              <button
                className="collapse-btn"
                onClick={toggleCollapsed}
                title="Hide controls (focus on character)"
              >
                ‹
              </button>
              <ControlPane state={state} onSend={send} onPreview={setPreview} error={error} />
              <CurlPreview preview={preview} lastSent={lastSent} lastResponse={lastResponse} />
            </div>
            <div className="divider" onMouseDown={startDivider} title="Drag to resize" />
          </>
        )}
        {collapsed && (
          <button
            className="expand-btn"
            onClick={toggleCollapsed}
            title="Show controls"
          >
            ›
          </button>
        )}
        <div className="right">
          <CharacterPane state={state} pendingInteraction={pendingInteraction} />
        </div>
      </div>
    </div>
  );
}

function isCharacterState(x: unknown): x is CharacterState {
  if (typeof x !== "object" || x === null) return false;
  const o = x as Record<string, unknown>;
  return "hair" in o && "accessories" in o;
}

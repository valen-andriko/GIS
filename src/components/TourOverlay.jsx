import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { useLang } from "../i18n/context";
import LanguageSwitch from "./LanguageSwitch";

// Each step points at an element marked with data-tour="..." (the map step
// points at a real kecamatan polygon). Texts: translations.js ("tour.*").
const STEPS = [
  { key: "search", target: "search" },
  { key: "map", target: "map" },
  { key: "legend", target: "legend" },
  { key: "layers", target: "layers" },
  { key: "export", target: "export" },
  { key: "help", target: "help" },
];

const INK = "#0e241a"; // deep forest green (card + overlay tint)
const LEAF = "#b9e769"; // fresh leaf green (accent)
const DIM = "rgba(7, 20, 13, 0.66)";

const PAD = 10; // space between an element and its spotlight
const GAP = 16; // space between the spotlight and the card
const EDGE = 12; // minimum distance to the screen edge
const CARD_W = 300;

const clamp = (n, min, max) => Math.max(min, Math.min(max, n));

function getTargetRect(target) {
  let r = null;
  if (target === "map") {
    // the biggest visible kecamatan that is not hidden behind the search box
    const w = window.innerWidth;
    const h = window.innerHeight;
    const sb = document
      .querySelector('[data-tour="search"]')
      ?.getBoundingClientRect();
    let best = 0;
    document
      .querySelectorAll(".leaflet-overlay-pane path.leaflet-interactive")
      .forEach((p) => {
        const b = p.getBoundingClientRect();
        const x = b.left + b.width / 2;
        const y = b.top + b.height / 2;
        const visible = x > 80 && x < w - 200 && y > 80 && y < h - 120;
        const hidden =
          sb &&
          x > sb.left - 10 &&
          x < sb.right + 10 &&
          y > sb.top - 10 &&
          y < sb.bottom + 10;
        const size = b.width * b.height;
        if (visible && !hidden && size > best) {
          best = size;
          r = b;
        }
      });
  } else {
    r =
      document
        .querySelector(`[data-tour="${target}"]`)
        ?.getBoundingClientRect() ?? null;
  }
  if (!r) return null;
  const left = Math.max(r.left, 0);
  const top = Math.max(r.top, 0);
  const right = Math.min(r.right, window.innerWidth);
  const bottom = Math.min(r.bottom, window.innerHeight);
  return { left, top, width: right - left, height: bottom - top };
}

// Decides where the card goes and which way its pointer faces
function placeCard(hole, vw, vh) {
  const cx = hole.left + hole.width / 2;
  const cy = hole.top + hole.height / 2;
  const need = CARD_W + GAP + EDGE;

  // phones: the card sticks to the top or bottom edge, away from the spotlight
  if (vw < 640) {
    const atBottom = cy < vh / 2;
    return {
      style: {
        left: EDGE,
        right: EDGE,
        ...(atBottom ? { bottom: EDGE } : { top: EDGE }),
      },
      arrow: null,
    };
  }

  const rightSpace = vw - (hole.left + hole.width);
  const belowSpace = vh - (hole.top + hole.height);
  const cyc = clamp(cy, 150, vh - 150);
  const lc = clamp(cx - CARD_W / 2, EDGE, vw - CARD_W - EDGE);

  if (rightSpace >= need) {
    return {
      style: {
        left: hole.left + hole.width + GAP,
        top: cyc,
        transform: "translateY(-50%)",
      },
      arrow: { side: "left", offset: cy - cyc },
    };
  }
  if (hole.left >= need) {
    return {
      style: {
        right: vw - hole.left + GAP,
        top: cyc,
        transform: "translateY(-50%)",
      },
      arrow: { side: "right", offset: cy - cyc },
    };
  }
  if (belowSpace >= hole.top) {
    return {
      style: { left: lc, top: hole.top + hole.height + GAP },
      arrow: { side: "top", offset: cx - lc },
    };
  }
  return {
    style: { left: lc, bottom: vh - hole.top + GAP },
    arrow: { side: "bottom", offset: cx - lc },
  };
}

function arrowStyle(arrow) {
  const base = {
    width: 12,
    height: 12,
    background: INK,
    transform: "rotate(45deg)",
  };
  const mid = `calc(50% + ${arrow.offset}px - 6px)`;
  if (arrow.side === "left") return { ...base, left: -6, top: mid };
  if (arrow.side === "right") return { ...base, right: -6, top: mid };
  if (arrow.side === "top") return { ...base, top: -6, left: arrow.offset - 6 };
  return { ...base, bottom: -6, left: arrow.offset - 6 };
}

export default function TourOverlay({ open, onOpen, onClose }) {
  const { t } = useLang();
  const [step, setStep] = useState(-1); // -1 = the welcome screen
  const [rect, setRect] = useState(null);

  const last = STEPS.length - 1;
  const advance = () => (step >= last ? onClose() : setStep(step + 1));
  const back = () => setStep(Math.max(step - 1, 0));

  // measure the element of the current step (again after the map finished moving)
  useEffect(() => {
    if (!open || step < 0) return;
    const measure = () => setRect(getTargetRect(STEPS[step].target));
    measure();
    const timer = setTimeout(measure, 450);
    window.addEventListener("resize", measure);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("resize", measure);
    };
  }, [open, step]);

  // keyboard: Enter / → next, ← back, Esc close
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "Enter" || e.key === "ArrowRight") advance();
      else if (e.key === "ArrowLeft" && step > 0) back();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const stop = (e) => e.stopPropagation();

  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const hole =
    open && step >= 0 && rect
      ? {
          top: rect.top - PAD,
          left: rect.left - PAD,
          width: rect.width + PAD * 2,
          height: rect.height + PAD * 2,
        }
      : null;
  const card = hole ? placeCard(hole, vw, vh) : null;

  return (
    <>
      <button
        onClick={() => {
          setStep(-1);
          onOpen();
        }}
        aria-label={t("tour.button")}
        title={t("tour.button")}
        className="h-9 w-9 rounded-full bg-white font-semibold shadow-md hover:bg-gray-50"
      >
        ?
      </button>

      {open &&
        createPortal(
          <div className="fixed inset-0 z-[3500]" onClick={advance}>
            <style>{"@keyframes tourFade{from{opacity:0}to{opacity:1}}"}</style>

            {step < 0 ? (
              <div
                className="flex h-full w-full cursor-pointer flex-col items-center justify-center px-6 text-center backdrop-blur-[2px]"
                style={{ background: "rgba(7, 20, 13, 0.78)" }}
              >
                <div className="absolute right-4 top-4" onClick={stop}>
                  <LanguageSwitch />
                </div>

                <p
                  className="text-[11px] font-medium uppercase tracking-[0.32em]"
                  style={{ color: LEAF }}
                >
                  GreenGIS · Kota Bandung
                </p>
                <div className="my-5 h-px w-12" style={{ background: LEAF }} />
                <h1 className="font-serif text-4xl text-[#f1f6ea] sm:text-5xl">
                  {t("tour.intro.title")}
                </h1>
                <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#bdd0b0]">
                  {t("tour.intro.text")}
                </p>
                <p className="mt-12 text-xs tracking-wide text-[#8aa37b]">
                  {t("tour.intro.hint")}
                </p>
                <button
                  onClick={(e) => {
                    stop(e);
                    onClose();
                  }}
                  className="mt-3 text-xs text-[#8aa37b] underline underline-offset-4 hover:text-[#bdd0b0]"
                >
                  {t("tour.skip")}
                </button>
              </div>
            ) : (
              <>
                {/* dark layer with a rounded hole that glides from step to step */}
                <div
                  className="pointer-events-none fixed"
                  style={
                    hole
                      ? {
                          ...hole,
                          borderRadius: 16,
                          boxShadow: `0 0 0 2px ${LEAF}, 0 0 0 9999px ${DIM}`,
                          transition: "all 450ms cubic-bezier(0.4, 0, 0.2, 1)",
                        }
                      : { inset: 0, background: DIM }
                  }
                />

                <div
                  key={step}
                  onClick={stop}
                  className="fixed rounded-[18px] p-5 text-[#e9f1e2] shadow-2xl"
                  style={{
                    background: INK,
                    border: "1px solid rgba(185, 231, 105, 0.22)",
                    animation: "tourFade 260ms ease-out",
                    ...(card
                      ? {
                          ...(vw < 640 ? {} : { width: CARD_W }),
                          ...card.style,
                        }
                      : {
                          width: CARD_W,
                          top: "50%",
                          left: "50%",
                          transform: "translate(-50%, -50%)",
                        }),
                  }}
                >
                  {card?.arrow && (
                    <span className="absolute" style={arrowStyle(card.arrow)} />
                  )}

                  <div className="flex items-center justify-between text-[11px] tracking-[0.2em]">
                    <span style={{ color: LEAF }}>
                      {String(step + 1).padStart(2, "0")} /{" "}
                      {String(STEPS.length).padStart(2, "0")}
                    </span>
                    <button
                      onClick={onClose}
                      className="tracking-normal text-[#8aa37b] hover:text-[#e9f1e2]"
                    >
                      {t("tour.skip")}
                    </button>
                  </div>

                  <div className="mt-3 flex gap-1">
                    {STEPS.map((s, i) => (
                      <span
                        key={s.key}
                        className="h-[3px] flex-1 rounded-full"
                        style={{
                          background:
                            i <= step ? LEAF : "rgba(233, 241, 226, 0.16)",
                        }}
                      />
                    ))}
                  </div>

                  <h2 className="mt-4 font-serif text-xl leading-snug">
                    {t(`tour.${STEPS[step].key}.title`)}
                  </h2>
                  <p className="mt-2 text-[13px] leading-relaxed text-[#bdd0b0]">
                    {t(`tour.${STEPS[step].key}.text`)}
                  </p>

                  <div className="mt-5 flex items-center justify-between">
                    {step > 0 ? (
                      <button
                        onClick={back}
                        className="text-sm text-[#8aa37b] hover:text-[#e9f1e2]"
                      >
                        ← {t("common.back")}
                      </button>
                    ) : (
                      <span />
                    )}
                    <button
                      onClick={advance}
                      className="rounded-full px-4 py-1.5 text-sm font-semibold hover:brightness-110"
                      style={{ background: LEAF, color: INK }}
                    >
                      {step === last ? t("tour.finish") : `${t("tour.next")} →`}
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>,
          document.body,
        )}
    </>
  );
}

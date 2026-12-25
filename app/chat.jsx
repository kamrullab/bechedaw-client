import { X, Send, RotateCcw, ArrowUpRight } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { api, money } from "./api";
function Buddy() {
  return (
    <svg className="buddy" viewBox="0 0 64 64" width="44" height="44" aria-hidden="true">
      <path d="M32 18V8" stroke="white" strokeWidth="4" />
      <circle cx="32" cy="7" r="5" fill="#ffda39" />
      <rect x="1" y="29" width="62" height="16" rx="7" fill="#ffda39" />
      <rect x="6" y="14" width="52" height="43" rx="18" fill="#b7f1db" />
      <rect x="6" y="14" width="52" height="39" rx="18" fill="white" />
      <rect x="11" y="21" width="42" height="28" rx="13" fill="#073d37" />
      <g className="buddyEyes" fill="#8affdf">
        <rect x="20" y="28" width="6" height="10" rx="3" />
        <rect x="38" y="28" width="6" height="10" rx="3" />
      </g>
      <path d="M28 40q4 5 8 0" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}
const prompts = [
  "Headphones under BDT 5,000",
  "ঢাকায় সাইকেল চাই",
  "How do I sell?",
];
export default function Chat() {
  const [open, toggle] = useState(false),
    [messages, set] = useState([]),
    [busy, wait] = useState(false);
  const input = useRef(),
    feed = useRef(),
    launcher = useRef();
  function close() {
    toggle(false);
    requestAnimationFrame(() => launcher.current?.focus());
  }
  useEffect(() => {
    const show = () => toggle(true);
    window.addEventListener("ask-bechedaw", show);
    return () => window.removeEventListener("ask-bechedaw", show);
  }, []);
  useEffect(() => {
    if (!open) return;
    const panel = input.current.closest(".assistant");
    const viewport = window.visualViewport;
    function fit() {
      panel.style.setProperty(
        "--vh",
        Math.round(viewport?.height || innerHeight) + "px",
      );
      panel.style.setProperty("--top", (viewport?.offsetTop || 0) + "px");
    }
    function outside(e) {
      if (!panel.contains(e.target) && !launcher.current?.contains(e.target))
        toggle(false);
    }
    fit();
    viewport?.addEventListener("resize", fit);
    viewport?.addEventListener("scroll", fit);
    document.addEventListener("pointerdown", outside);
    if (innerWidth > 700) input.current.focus();
    else panel.querySelector(".botHead button:last-child").focus({preventScroll:true});
    return () => {
      viewport?.removeEventListener("resize", fit);
      viewport?.removeEventListener("scroll", fit);
      document.removeEventListener("pointerdown", outside);
    };
  }, [open]);
  useEffect(() => {
    if (feed.current) feed.current.scrollTop = feed.current.scrollHeight;
  }, [messages, busy, open]);
  async function ask(value) {
    const question = value.trim();
    if (!question || busy) return;
    const history = messages
      .filter((m) => !m.error)
      .slice(-4)
      .map((m) =>
        m.question
          ? "Buyer: " + m.question
          : "Assistant: " +
            m.answer +
            " " +
            (m.matches || [])
              .map((x) => x.title + " BDT " + x.price)
              .join(", "),
      );
    input.current.value = "";
    set((old) => [...old.slice(-18), { question }]);
    const greeting = question.toLowerCase().replace(/[!?.,।👋\s]+/gu, " ").trim();
    if (/^(hi+|hello+|hey+|help|help me|start|salam|assalamu alaikum|হাই|হ্যালো|হেলো|সালাম|আসসালামু আলাইকুম|সাহায্য|👋|)$/.test(greeting)) {
      const bangla = /[অ-৿]/.test(question);
      set(old => [...old, {
        answer: bangla
          ? "হ্যালো! কীভাবে সাহায্য করতে পারি? পণ্য খুঁজতে নাম, বাজেট আর এলাকা লিখুন। কেনা, বিক্রি বা পেমেন্ট নিয়েও প্রশ্ন করতে পারেন।"
          : "Hi! How can I help? Tell me the item, budget and area, or ask about buying, selling or payments.",
        suggestions: bangla ? ["ঢাকায় সাইকেল চাই", "কীভাবে বিক্রি করব?"] : ["Headphones under BDT 5,000", "How do I buy?"],
      }]);
      return;
    }
    wait(true);
    try {
      const result = await api("assistant", { question, history });
      set((old) => [...old, result]);
    } catch {
      set((old) => [
        ...old,
        {
          error: true,
          answer: "I couldn’t reach the catalog. Please try again.",
          retry: question,
        },
      ]);
    } finally {
      wait(false);
    }
  }
  return (
    <div
      className="chatBox"
      onKeyDown={(e) => {
        if (e.key === "Escape") close();
      }}
    >
      {open && (
        <section
          className="assistant"
          role="dialog"
          aria-label="Bechedaw Assistant"
        >
          <div className="botHead">
            <Buddy />
            <div>
              <b>Bechedaw Assistant</b>
              <span>Shopping help · English / বাংলা</span>
            </div>
            <button
              disabled={busy}
              aria-label="Clear conversation"
              onClick={() => {
                set([]);
                input.current.focus();
              }}
            >
              <RotateCcw size={17} />
            </button>
            <button aria-label="Close assistant" onClick={close}>
              <X size={21} />
            </button>
          </div>
          <div ref={feed} className="botFeed" role="log" aria-live="polite">
            {!messages.length && (
              <>
                <h3>How can I help?</h3>
                <p>
                  Tell me your budget and neighborhood. I’ll search available
                  listings.
                </p>
                {prompts.map((q) => (
                  <button className="chip" key={q} onClick={() => ask(q)}>
                    {q}
                    <ArrowUpRight size={15} />
                  </button>
                ))}
              </>
            )}
            {messages.map((m, i) => (
              <div key={i} className={m.question ? "question" : "reply"}>
                {m.question || m.answer}
                {i === messages.length - 1 && m.suggestions?.map(q => (
                  <button key={q} className="chip" onClick={() => ask(q)}>{q}<ArrowUpRight size={15} /></button>
                ))}
                {m.matches?.map((x) => (
                  <a
                    className="botItem"
                    href={"/listing/" + encodeURIComponent(x.id)}
                    key={x.id}
                  >
                    {x.image && <img alt="" src={x.image} />}
                    <div>
                      <b>{x.title}</b>
                      <span>
                        {money(x.price)} · {x.condition}
                      </span>
                      <small>{x.location}</small>
                    </div>
                    <ArrowUpRight size={16} />
                  </a>
                ))}
                {m.error && (
                  <button
                    className="chip"
                    disabled={busy}
                    onClick={() => ask(m.retry)}
                  >
                    Retry
                  </button>
                )}
              </div>
            ))}
            {busy && (
              <div className="reply">
                <span className="loading loading-dots loading-sm" /> Searching
                listings
              </div>
            )}
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              ask(input.current.value);
            }}
          >
            <input
              ref={input}
              maxLength={500}
              aria-label="Message assistant"
              placeholder="Ask in English or বাংলা…"
              required
            />
            <button aria-label="Send" disabled={busy}>
              <Send size={18} />
            </button>
          </form>
        </section>
      )}
      <button
        ref={launcher}
        hidden={open}
        aria-haspopup="dialog"
        title="Ask AI"
        aria-label="Ask AI"
        className="askButton"
        aria-expanded={open}
        onClick={() => toggle(!open)}
      >
        <Buddy />

      </button>
    </div>
  );
}

import { Sparkles, X, Send, RotateCcw, ArrowUpRight } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { api, money } from "./api";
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
    launcher.current?.focus();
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
            <Sparkles color="#ffdc47" />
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
                <h3>What are you looking for?</h3>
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
        aria-label="Ask AI"
        className="askButton"
        aria-expanded={open}
        onClick={() => toggle(!open)}
      >
        <Sparkles size={19} /> Ask AI
      </button>
    </div>
  );
}

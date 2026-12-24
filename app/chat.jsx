import { MessageCircle, X } from "lucide-react";
import { useState } from "react";
import { api, money, values } from "./api";
export default function Chat() {
  let [open, set] = useState(false),
    [messages, add] = useState([]),
    [busy, wait] = useState(false);
  return (
    <div className="chatBox">
      {open && (
        <article>
          <h3>Bechedaw Assistant</h3>
          <p>Try “headphones under 5000”</p>
          {messages.map((m, i) => (
            <div key={i}>
              <p>{m.answer || m}</p>
              {m.matches?.map((x) => (
                <a
                  className="block underline mb-3"
                  key={x.id}
                  href={"/listing/" + x.id}
                >
                  {x.title} · {money(x.price)} · {x.condition} · {x.location}
                </a>
              ))}
            </div>
          ))}
          {busy && "Searching…"}
          <form
            onSubmit={async (e) => {
              let body = values(e);
              e.target.reset();
              wait(true);
              add([...messages, body.question]);
              try {
                let answer = await api("assistant", {
                  ...body,
                  history: messages.map((m) => m.answer || m),
                });
                add((a) => [...a, answer]);
              } catch {
                add((a) => [...a, "Please try again"]);
              } finally {
                wait(false);
              }
            }}
          >
            <input name="question" placeholder="Ask about products" required />
            <button disabled={busy}>Send</button>
          </form>
        </article>
      )}
      <button
        className="button"
        aria-label="Shopping assistant"
        onClick={() => set(!open)}
      >
        {open ? <X /> : <MessageCircle />}
      </button>
    </div>
  );
}

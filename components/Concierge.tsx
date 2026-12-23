import Image from "next/image";
import { site } from "@/content/site";

function Face() {
  return (
    <span className="chat__clip" aria-hidden>
      <Image className="chat__face" src="/images/avatar.webp" alt="" width={128} height={128} />
    </span>
  );
}

/**
 * Centred "Ask Usama" launcher. Opens a conversation panel where visitors tap a ready-made
 * question (there is no text box). Answers are scripted from the site (no backend): everything ends on a
 * link or a pre-filled email. Logic lives in lib/motion.ts ([data-chat]).
 */
export default function Concierge() {
  return (
    <div className="chat" data-chat data-email={site.email}>
      <div className="chat__nudge" data-chat-nudge hidden>
        <span className="chat__typing" aria-hidden>
          <i />
          <i />
          <i />
        </span>
        <p data-chat-nudge-text />
        <button type="button" className="chat__x" data-chat-dismiss aria-label="Dismiss message">
          ×
        </button>
      </div>

      <section className="chat__panel" data-chat-panel hidden role="dialog" aria-label="Chat with Usama">
        <header className="chat__head">
          <span className="chat__av">
            <Face />
            <i className="chat__dot" data-chat-dot />
          </span>
          <div>
            <b>Usama</b>
            <small data-chat-status>Online</small>
          </div>
          <button type="button" className="chat__close" data-chat-close aria-label="Close chat">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
              <path d="M2 2l10 10M12 2L2 12" />
            </svg>
          </button>
        </header>
        <div className="chat__log" data-chat-log aria-live="polite" />
        <div className="chat__chips" data-chat-chips />
        <p className="chat__note">Instant answers here. For anything else, email me.</p>
      </section>

      <button type="button" className="chat__fab" data-chat-fab aria-expanded="false" aria-label="Ask Usama a question">
        <span className="chat__av">
          <Face />
          <i className="chat__dot" data-chat-dot />
        </span>
        <span className="chat__fabtext">Ask Usama</span>
      </button>
    </div>
  );
}

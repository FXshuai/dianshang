import { useLanguage } from "@/components/LanguageProvider";
import { t } from "@/lib/i18n";

function PandaIcon() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M7.2 7.6c-.8-1.2-.8-2.5.2-3.2 1-.7 2.2-.1 2.9 1 .6 1 1 2.3 1 2.3h-4.1Z"
        fill="currentColor"
        opacity="0.9"
      />
      <path
        d="M16.8 7.6c.8-1.2.8-2.5-.2-3.2-1-.7-2.2-.1-2.9 1-.6 1-1 2.3-1 2.3h4.1Z"
        fill="currentColor"
        opacity="0.9"
      />
      <path
        d="M12 9c-4 0-6.7 2.2-6.7 5.3C5.3 18 8 20.5 12 20.5s6.7-2.5 6.7-6.2C18.7 11.2 16 9 12 9Z"
        fill="currentColor"
        opacity="0.95"
      />
      <path
        d="M8.6 13.4c.8-.7 2-.7 2.8 0 .8.7.8 1.8 0 2.5-.8.7-2 .7-2.8 0-.8-.7-.8-1.8 0-2.5Z"
        fill="#050505"
        opacity="0.9"
      />
      <path
        d="M12.6 13.4c.8-.7 2-.7 2.8 0 .8.7.8 1.8 0 2.5-.8.7-2 .7-2.8 0-.8-.7-.8-1.8 0-2.5Z"
        fill="#050505"
        opacity="0.9"
      />
    </svg>
  );
}

function ChatIcon() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M12 3.8c-4.5 0-8.2 2.9-8.2 6.6 0 2.2 1.3 4.2 3.4 5.4l-.8 3.4 3.6-2c.6.1 1.2.2 1.9.2 4.5 0 8.2-2.9 8.2-6.6S16.5 3.8 12 3.8Z"
        fill="currentColor"
        opacity="0.95"
      />
    </svg>
  );
}

function TelegramIcon() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M21.6 4.5 3.8 11.6c-.9.4-.8 1.7.2 2l4.7 1.5 1.9 5.2c.3.9 1.5 1 2 .2l2.9-4.2 4.6-17c.2-.8-.6-1.5-1.6-1.1Z"
        fill="currentColor"
        opacity="0.95"
      />
      <path
        d="M8.7 15.1 18 9.2c.5-.3 0-1.1-.6-.9l-10 4.1"
        stroke="#050505"
        strokeWidth="1.2"
        opacity="0.8"
      />
    </svg>
  );
}

export function FloatingActions() {
  const { lang } = useLanguage();

  const actions = [
    { title: lang === "zh" ? "Panda" : "Panda", icon: <PandaIcon /> },
    { title: lang === "zh" ? "聊天" : "Chat", icon: <ChatIcon /> },
    {
      title: lang === "zh" ? "Telegram" : "Telegram",
      icon: <TelegramIcon />,
    },
  ] as const;

  return (
    <div className="fixed right-3 top-24 z-40 flex flex-col gap-4">
      {actions.map((a) => (
        <button
          key={a.title}
          type="button"
          title={a.title}
          aria-label={a.title}
          className="neon-circle inline-flex h-12 w-12 items-center justify-center rounded-full border border-orange-400/35 bg-[#050505]/70 text-orange-100 shadow-[0_0_0_1px_rgba(255,138,0,0.55),0_0_26px_rgba(255,138,0,0.28)] hover:border-orange-400/70 hover:shadow-[0_0_0_1px_rgba(255,138,0,0.75),0_0_34px_rgba(255,138,0,0.40)] transition"
        >
          <span className="text-orange-200">{a.icon}</span>
        </button>
      ))}
    </div>
  );
}


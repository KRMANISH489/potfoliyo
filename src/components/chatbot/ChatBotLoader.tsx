"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

const ChatBot = dynamic(() => import("@/components/chatbot/ChatBot"), {
  ssr: false,
});

/** Load the chat widget after the first screen, so it does not compete with opening the page. */
export default function ChatBotLoader() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setReady(true), 1500);
    return () => window.clearTimeout(timer);
  }, []);

  if (!ready) return null;
  return <ChatBot />;
}

"use client";

import { useState } from "react";
import styles from "./robotAssistant.module.css";
import robotImg from "./robot.png";

type Expression =
  | "happy"
  | "neutral"
  | "thinking"
  | "surprised"
  | "waving";

type Message = {
  role: "user" | "assistant";
  content: string;
};

export default function RobotAssistant() {
  const [isVisible, setIsVisible] = useState(true);
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [expression, setExpression] = useState<Expression>("happy");
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: "Bonjour ! Comment puis-je t'aider ?",
    },
  ]);

  const sendMessage = async () => {
    if (!message.trim()) return;

    const userMessage = message.trim();
    setMessage("");
    setMessages((prev) => [
      ...prev,
      { role: "user", content: userMessage },
    ]);

    setIsTyping(true);
    setExpression("thinking");

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userMessage }),
      });

      if (!res.ok) {
        throw new Error("Erreur réseau");
      }

      const data = await res.json();
      const reply = data.reply as string;

      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: reply },
      ]);
      setExpression("happy");
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Désolé, je n'arrive pas à répondre pour le moment.",
        },
      ]);
      setExpression("surprised");
    } finally {
      setIsTyping(false);
    }
  };

  const handleRobotClick = () => {
    setIsOpen((value) => !value);
    setExpression("waving");

    setTimeout(() => {
      setExpression("happy");
    }, 900);
  };

  if (!isVisible) {
    // Bouton pour faire réapparaître Cody
    return (
      <button
        className={styles["show-cody-button"]}
        onClick={() => setIsVisible(true)}
        aria-label="Afficher l'assistant"
        title="Afficher l'assistant"
      >
        🤖
      </button>
    );
  }

  return (
    <div className={styles["robot-widget"]}>
      {isOpen && (
        <div className={styles["robot-chat"]}>
          <div className={styles["robot-chat-header"]}>
            <div>
              <strong>CodeBot</strong>
              <span>Assistant virtuel</span>
            </div>

            <button
              className={styles["close-button"]}
              onClick={() => setIsOpen(false)}
              aria-label="Fermer le chat"
            >
              ×
            </button>
          </div>

          <div className={styles["robot-chat-content"]}>
            {messages.map((msg, i) => (
              <div
                key={i}
                className={
                  msg.role === "user"
                    ? styles["robot-message-user"]
                    : styles["robot-message"]
                }
              >
                {msg.content}
              </div>
            ))}

            {isTyping && (
              <div className={styles["robot-message"]}>
                Je réfléchis...
              </div>
            )}
          </div>

          <div className={styles["robot-chat-form"]}>
            <input
              type="text"
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              onFocus={() => setExpression("neutral")}
              placeholder="Écris un message..."
              onKeyDown={(event) => {
                if (event.key === "Enter") sendMessage();
              }}
            />

            <button onClick={sendMessage} aria-label="Envoyer">
              ➤
            </button>
          </div>
        </div>
      )}

      <button
        className={`${styles["robot-character"]} ${styles[`expression-${expression}`]}`}
        onClick={handleRobotClick}
        aria-label="Ouvrir l'assistant"
      >
        <span className={styles["robot-glow"]} />

        <img
          src={robotImg.src}
          alt="Assistant robotique"
          className={styles["robot-image"]}
        />

        <span className={styles["robot-status"]} />
      </button>

      <div className={styles["robot-help-label"]}>
        Besoin d'aide ?
      </div>

      {/* Bouton pour faire disparaître Cody */}
      <button
        className={styles["hide-cody-button"]}
        onClick={() => setIsVisible(false)}
        aria-label="Masquer l'assistant"
        title="Masquer l'assistant"
      >
        ✕
      </button>
    </div>
  );
}
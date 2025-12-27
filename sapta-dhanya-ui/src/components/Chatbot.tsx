import { useState } from "react";
import { MessageCircle, X } from "lucide-react";

type Message = {
  from: "user" | "bot";
  text: string;
};

export default function ChatBot() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    { from: "bot", text: "Hi 👋 I’m DhanyaBot 🌾 How can I help you today?" },
  ]);

  const reply = (msg: string) => {
    const m = msg.toLowerCase();
    if (m.includes("hi")) return "Hello 😊 What are you looking for today?";
    if (m.includes("price")) return "💰 Prices are shown on product cards.";
    if (m.includes("delivery")) return "🚚 Delivery depends on your pincode.";
    if (m.includes("cart")) return "🛒 Add items using Add to Cart button.";
    if (m.includes("wishlist")) return "❤️ Tap heart icon to save items.";
    if (m.includes("thank you")) return "❤️ Your Welcome, Have a Good Day!.";
    return "😊 I’m here to help! Ask about products or delivery.";
  };

  const send = () => {
    if (!input.trim()) return;
    setMessages((p) => [
      ...p,
      { from: "user", text: input },
      { from: "bot", text: reply(input) },
    ]);
    setInput("");
  };

  return (
    <>
      {/* FLOATING BUTTON */}
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-6 right-6 z-[9999] bg-green-500 hover:bg-green-400 text-white p-4 rounded-full shadow-xl"
      >
        <MessageCircle />
      </button>

      {/* CHAT WINDOW */}
      {open && (
        <div className="fixed bottom-24 right-6 z-[9999] w-80 bg-white rounded-2xl shadow-2xl flex flex-col">
          <div className="bg-red-100 p-4 rounded-t-2xl flex justify-between">
            <span className="font-semibold">🌾 DhanyaBot</span>
            <X className="cursor-pointer" onClick={() => setOpen(false)} />
          </div>

          <div className="flex-1 p-3 overflow-y-auto space-y-2 text-sm">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`p-2 rounded-lg max-w-[75%] ${
                  m.from === "user"
                    ? "bg-green-500 text-white ml-auto"
                    : "bg-gray-100"
                }`}
              >
                {m.text}
              </div>
            ))}
          </div>

          <div className="p-3 flex gap-2 border-t">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type here..."
              className="flex-1 border rounded-lg px-2 py-1 outline-none"
              onKeyDown={(e) => e.key === "Enter" && send()}
            />
            <button
              onClick={send}
              className="bg-green-500 text-white px-3 rounded-lg"
            >
              Send
            </button>
          </div>
        </div>
      )}
    </>
  );
}

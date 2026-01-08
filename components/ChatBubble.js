export default function ChatBubble({ text, sender }) {
  return (
    <div
      className={`max-w-xs p-3 rounded-lg mb-2 ${
        sender === "bot"
          ? "bg-gray-400 text-black self-start"
          : "bg-blue-400 text-white self-end"
      }`}
    >
      {text}
    </div>
  );
}
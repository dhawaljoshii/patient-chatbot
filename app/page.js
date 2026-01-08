"use client";

import { useState } from "react";
import ChatBubble from "@/components/ChatBubble";
import { doctors } from "@/data/doctors";
import { recommendDoctor } from "@/utils/recommendDoctor";
import { useRouter } from "next/navigation";

export default function Chatbot() {
  const router = useRouter();

  const questions = [
    "What is your name?",
    "What is your age?",
    "What is your mobile number?",
    "What symptoms are you facing?",
  ];

  const [step, setStep] = useState(0);
  const [messages, setMessages] = useState([
    { text: questions[0], sender: "bot" },
  ]);
  const [input, setInput] = useState("");
  const [formData, setFormData] = useState({});

  const handleSend = () => {
    if (!input) return;

    const newMessages = [...messages, { text: input, sender: "user" }];
    const updatedData = { ...formData };

    if (step === 0) updatedData.name = input;
    if (step === 1) updatedData.age = input;
    if (step === 2) updatedData.mobile = input;
    if (step === 3) updatedData.symptoms = input;

    if (step < questions.length - 1) {
      newMessages.push({
        text: questions[step + 1],
        sender: "bot",
      });
      setStep(step + 1);
    } else {
      const type = recommendDoctor(input);
      newMessages.push({
        text: `Based on your symptoms, we recommend ${type}.`,
        sender: "bot",
      });

      updatedData.doctorType = type;
      router.push(`/register?type=${type}`);
    }

    setFormData(updatedData);
    setMessages(newMessages);
    setInput("");
  };

  return (
    <div className="flex flex-col h-screen p-4">
      <div className="flex-1 flex flex-col overflow-y-auto">
        {messages.map((msg, i) => (
          <ChatBubble key={i} text={msg.text} sender={msg.sender} />
        ))}
      </div>

      <div className="flex gap-2">
        <input
          className="border p-2 flex-1 rounded"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button
          onClick={handleSend}
          className="bg-blue-500 text-white px-4 rounded"
        >
          Send
        </button>
      </div>
    </div>
  );
}
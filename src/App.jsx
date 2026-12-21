import { useState } from "react";
import "./App.css";

function App() {
  const [messages, setMessages] = useState([
    { id: 1, text: "Hi! Welcome to ChatApp", sender: "bot" },
  ]);
  const [text, setText] = useState("");

  const sendMessage = () => {
    if (text.trim() === "") return;
    const newMessage = { id: Date.now(), text: text, sender: "me" };
    setMessages([...messages, newMessage]);
    setText("");
  };

  return (
    <div className="chat">
      <h2 className="title">ChatApp</h2>

      <div className="messages">
        {messages.map((m) => (
          <div key={m.id} className={m.sender === "me" ? "msg me" : "msg other"}>
            {m.text}
          </div>
        ))}
      </div>

      <div className="input-row">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          placeholder="Type a message..."
        />
        <button onClick={sendMessage}>Send</button>
      </div>
    </div>
  );
}

export default App;
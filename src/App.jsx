import { useState } from "react";
import "./App.css";

function App() {
  const [username, setUsername] = useState("");
  const [nameInput, setNameInput] = useState("");
  const [messages, setMessages] = useState([
    { id: 1, text: "Hi! Welcome to ChatApp", sender: "bot" },
  ]);
  const [text, setText] = useState("");

  const joinChat = () => {
    if (nameInput.trim() === "") return;
    setUsername(nameInput.trim());
  };

  const sendMessage = () => {
    if (text.trim() === "") return;
    const newMessage = { id: Date.now(), text: text, sender: "me" };
    setMessages([...messages, newMessage]);
    setText("");
  };

  const logout = () => {
    setUsername("");
    setNameInput("");
  };

  if (username === "") {
    return (
      <div className="login">
        <h2>Welcome to ChatApp</h2>
        <input
          value={nameInput}
          onChange={(e) => setNameInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && joinChat()}
          placeholder="Enter your name"
        />
        <button onClick={joinChat}>Join Chat</button>
      </div>
    );
  }

  return (
    <div className="chat">
      <div className="title">
        <span>ChatApp - {username}</span>
        <button className="logout" onClick={logout}>Logout</button>
      </div>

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
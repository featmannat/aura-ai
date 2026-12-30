
const chatBox = document.getElementById("chat-box");
const userInput = document.getElementById("user-input");
const sendButton = document.getElementById("send-btn");

// Add a message to the chat
function addMessage(message, sender) {
    const messageDiv = document.createElement("div");

    messageDiv.classList.add("message", sender);
    messageDiv.textContent = message;

    chatBox.appendChild(messageDiv);
    chatBox.scrollTop = chatBox.scrollHeight;
}

// Demo responses for our first prototype
function getBotResponse(message) {
    const text = message.toLowerCase();

    if (text.includes("hello") || text.includes("hi")) {
        return "Hey! 👋 How can I help you today?";
    }

    if (text.includes("name")) {
        return "I'm your personal AI chatbot! 🤖";
    }

    if (text.includes("python")) {
        return "Python is a programming language. What are you building with it?";
    }

    if (text.includes("music")) {
        return "Music production sounds exciting! 🎧 What kind of music do you enjoy?";
    }

    if (text.includes("ai")) {
        return "AI is an exciting field! Let's explore it together. 🚀";
    }

    if (text.includes("bye")) {
        return "Goodbye! See you soon! 👋";
    }

    return "That's interesting! Tell me a little more. 😊";
}

// Send message
function sendMessage() {
    const message = userInput.value.trim();

    if (message === "") return;

    addMessage(message, "user");

    userInput.value = "";

    const response = getBotResponse(message);

    setTimeout(() => {
        addMessage(response, "bot");
    }, 500);
}

// Button click
sendButton.addEventListener("click", sendMessage);

// Enter key
userInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        sendMessage();
    }
});

// Register AURA AI service worker
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js")
      .then(() => {
        console.log("AURA AI is ready!");
      })
      .catch((error) => {
        console.error("Service Worker error:", error);
      });
  });
}

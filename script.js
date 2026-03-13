const input_msg = document.getElementById('input');
const sendBtn = document.getElementById('btn-send');
const clearBtn = document.getElementById('clear-btn');
const chatboxMessages = document.querySelector('.chatbox-messages');

const messages = ["hi", "I am good", "what about you", "great", "what are you doing?", "That's awesome!", "okay", "I am learning JavaScript",];

let messageIndex = 0;

let chatHistory = JSON.parse(localStorage.getItem('chatHistory')) || [];

chatHistory.forEach(msg => {
    const div = document.createElement("div");
    div.textContent = msg.text;
    div.classList.add(msg.type);
    chatboxMessages.appendChild(div);
});

scrollToBottom();

function saveChatHistory() {
    localStorage.setItem('chatHistory', JSON.stringify(chatHistory));
}

function scrollToBottom() {
    chatboxMessages.scrollTop = chatboxMessages.scrollHeight;
}

function clearChat() {
    chatHistory = [];
    localStorage.removeItem('chatHistory');
    chatboxMessages.innerHTML = '';
    messageIndex = 0;
}

function sendMsg() {
    const messageText = input_msg.value.trim();
    if (!messageText) return;

    const div1 = document.createElement("div");
    div1.textContent = messageText;
    div1.classList.add("sent");

    input_msg.value = "";
    chatboxMessages.appendChild(div1);
    scrollToBottom();

    chatHistory.push({ text: messageText, type: 'sent' });
    saveChatHistory();

    if (messageIndex >= messages.length) {
        return;
    }

    const typingDiv = document.createElement("div");
    typingDiv.textContent = "Typing...";
    typingDiv.classList.add("received", "typing");
    chatboxMessages.appendChild(typingDiv);

    setTimeout(() => {
        const botMessage = messages[messageIndex];
        typingDiv.textContent = botMessage;
        typingDiv.classList.remove("typing");
        scrollToBottom();

        chatHistory.push({ text: botMessage, type: 'received' });
        saveChatHistory();

        messageIndex += 1;
    }, 1000);
}


sendBtn.addEventListener("click", sendMsg);
clearBtn.addEventListener("click", clearChat);

input_msg.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        sendMsg();
    }
});



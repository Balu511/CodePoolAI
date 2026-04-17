
let chats = [];
let currentChatIndex = -1;

/* ================= NEW CHAT ================= */
function newChat() {

    chats.push({
        title: "New Chat",
        messages: []
    });

    currentChatIndex = chats.length - 1;

    renderChatList();
    clearChatBox();
}

/* ================= SEND MESSAGE ================= */
async function sendMessage() {

    let input = document.getElementById("user-input");
    let message = input.value;

    if (!message.trim()) return;

    if (currentChatIndex === -1) newChat();

    let chat = chats[currentChatIndex];

    // ⭐ FIRST MESSAGE = TITLE
    if (chat.messages.length === 0) {
        chat.title = message.slice(0, 30);
        renderChatList();
    }

    addMessage(message, "user", true);
    input.value = "";

    try {
        let response = await fetch("http://localhost:8080/chat", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ message })
        });

        let data = await response.json();

        addMessage(data.reply, "bot", true);

    } catch (error) {
        addMessage("Error: Server not reachable", "bot", true);
    }
}

/* ================= RENDER SIDEBAR ================= */
function renderChatList() {

    let list = document.getElementById("chatList");
    list.innerHTML = "";

    chats.forEach((chat, index) => {

        let div = document.createElement("div");
        div.className = "chat-item";

        div.innerText = chat.title || "New Chat";

        div.onclick = () => loadChat(index);

        list.appendChild(div);
    });
}

/* ================= LOAD CHAT ================= */
function loadChat(index) {

    currentChatIndex = index;
    clearChatBox();

    chats[index].messages.forEach(msg => {
        addMessage(msg.text, msg.type, false);
    });
}

/* ================= CLEAR CHAT ================= */
function clearChatBox() {
    document.getElementById("chat-box").innerHTML = "";
}

/* ================= ADD MESSAGE ================= */
function addMessage(text, type, save = true) {

    let chatBox = document.getElementById("chat-box");

    let msg = document.createElement("div");
    msg.classList.add("message", type);

    msg.innerHTML = formatMessage(text);

    chatBox.appendChild(msg);
    chatBox.scrollTop = chatBox.scrollHeight;

    if (save && currentChatIndex !== -1) {
        chats[currentChatIndex].messages.push({
            text,
            type
        });
    }
}

/* ================= FORMAT ================= */
function formatMessage(text) {

    if (!text) return "";

    let formatted = text
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");

    formatted = convertTable(formatted);

    formatted = formatted.replace(/```([\s\S]*?)```/g,
        "<pre><code>$1</code></pre>"
    );

    formatted = formatted.replace(/\*\*(.*?)\*\*/g,
        "<b>$1</b>"
    );

    formatted = formatted.replace(/\n/g, "<br>");

    return formatted;
}

/* ================= TABLE ================= */
function convertTable(text) {

    const lines = text.split("\n");
    let result = "";
    let inTable = false;
    let headerDone = false;

    for (let line of lines) {

        if (line.includes("|") && line.split("|").length > 2) {

            let cols = line.split("|")
                .map(c => c.trim())
                .filter(c => c !== "");

            if (cols.every(c => /^-+$/.test(c))) continue;

            if (!inTable) {
                result += "<table class='chat-table'>";
                inTable = true;
                headerDone = false;
            }

            result += "<tr>";

            cols.forEach(col => {
                if (!headerDone) {
                    result += `<th>${col}</th>`;
                } else {
                    result += `<td>${col}</td>`;
                }
            });

            result += "</tr>";
            headerDone = true;

        } else {

            if (inTable) {
                result += "</table>";
                inTable = false;
            }

            result += line + "\n";
        }
    }

    if (inTable) result += "</table>";

    return result;
}
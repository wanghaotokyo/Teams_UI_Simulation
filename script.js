document.addEventListener('DOMContentLoaded', () => {
    const messageInput = document.getElementById('messageInput');
    const sendButton = document.getElementById('sendButton');
    const messageList = document.getElementById('messageList');

    let currentStep = 0; // 0: Start, 1: Waiting for input, 2: Waiting for selection

    function getCurrentTime() {
        const now = new Date();
        return now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    }

    function appendMessage(htmlContent, sender) {
        const isUser = sender === 'user';
        const messageGroup = document.createElement('div');
        messageGroup.className = `message-group ${isUser ? 'user' : 'bot'}`;

        const avatarLayout = `
            <div class="message-avatar">${isUser ? 'HW' : '<img src="watsonx.png" alt="W">'}</div>
            <div class="message-content">
                <div class="message-sender-name">
                    ${isUser ? 'Hao Wang' : 'watsonx'} 
                    <span class="message-timestamp">${getCurrentTime()}</span>
                </div>
                <div class="message-bubble">
                    ${htmlContent}
                </div>
            </div>
        `;

        messageGroup.innerHTML = avatarLayout;
        messageList.appendChild(messageGroup);
        messageList.scrollTop = messageList.scrollHeight;
    }

    // Attach to window so onclick in HTML strings can find it
    window.handleOptionClick = function (optionName) {
        if (currentStep === 2) {
            appendMessage(optionName, 'user'); // Show user selection as a message
            setTimeout(() => {
                appendMessage(`「${optionName}」が選択されました。`, 'bot');
                currentStep = 1; // Reset to loop or end here? Assuming loop for now or end.
            }, 600);
        }
    };

    function processBotLogic(userText) {
        if (currentStep === 1) {
            currentStep = 2; // Transition to waiting for selection
            setTimeout(() => {
                const buttonsHtml = `
                    検索対象の種類を選択してください。
                    <button class="chat-option-button" onclick="handleOptionClick('保全日報')">保全日報</button>
                    <button class="chat-option-button" onclick="handleOptionClick('予備品')">予備品</button>
                `;
                appendMessage(buttonsHtml, 'bot');
            }, 600);
        }
    }

    function handleSend() {
        const text = messageInput.value.trim();
        if (text) {
            appendMessage(text, 'user');
            messageInput.value = '';
            processBotLogic(text);
        }
    }

    // Initialize Chat
    setTimeout(() => {
        appendMessage('こんにちは。watsonxです。検索したい内容を教えてください 。', 'bot');
        currentStep = 1; // Ready for user input
    }, 500);

    sendButton.addEventListener('click', handleSend);

    messageInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            handleSend();
        }
    });

    messageInput.focus();
});

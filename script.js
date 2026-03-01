// script.js - AdtU FAQ Chatbot Logic

// Mock AI Knowledge Base
const faqDatabase = [
    {
        keywords: ['admissions', 'apply', 'enroll', 'process', 'procedure', 'eligibility'],
        response: "AdtU conducts admissions for UG, PG, diploma, and PhD courses. Applying requires a minimum of 45% aggregate in Class 12 (5% relaxation for SC/ST). You can apply directly on our official website: adtu.in"
    },
    {
        keywords: ['library', 'books', 'study', 'hours', 'hndb'],
        response: "The HariNarayan Dutta Baruah (HNDB) Central Library is located in the K Block. Spanning three floors, it contains over 20,000 volumes and is completely computerized! Operating hours are 9:00 AM to 8:00 PM on working days."
    },
    {
        keywords: ['hostel', 'dorm', 'accommodation', 'room', 'stay', 'living', 'facilities'],
        response: "AdtU provides separate well-equipped hostel facilities for both boys and girls! Rooms range from single to five-bedded and include AC/non-AC options with high-speed Wi-Fi, 24/7 security, medical facilities, and washing machines."
    },
    {
        keywords: ['fees', 'tuition', 'pay', 'cost', 'fee', 'structure'],
        response: "Fee structure varies! UG courses generally range from ₹1 Lakh to ₹12.9 Lakhs for the total duration (e.g., B.Tech CSE is around ₹5.9L-₹6.9L). PG courses range from ₹2.6L to ₹6.4L. Contact the Admissions office for exact program details."
    },
    {
        keywords: ['courses', 'programs', 'degrees', 'study', 'major'],
        response: "AdtU offers over 100 courses! We have programs in Engineering (B.Tech, M.Tech), Pharmacy (B.Pharm, D.Pharm), Nursing, Paramedical Sciences, Management (BBA, MBA), Arts, and Sciences."
    },
    {
        keywords: ['placement', 'jobs', 'salary', 'recruiters', 'package', 'hired', 'hire', 'career', 'stats'],
        response: "AdtU boasts a 90%+ placement rate, with over 8,000 students placed! The highest recorded package is around ₹25 LPA - ₹26 LPA, with an average of ₹4.5 LPA. Top recruiters include Amazon, TCS, Wipro, Nestle, Paytm, and HDFC Life."
    },
    {
        keywords: ['ranking', 'awards', 'reputation', 'accreditation', 'best', 'top', 'accolades'],
        response: "AdtU is a leading university! We won the prestigious QS I-GAUGE Diamond Award in 2023, secured Gold in the 2024 Green Rankings, and are proudly ranked as the 27th best University for Campus Life in India."
    },
    {
        keywords: ['location', 'address', 'where', 'campus', 'city'],
        response: "The sprawling 42-acre AdtU campus is located at Sankar Madhab Path, Gandhi Nagar, Panikhaiti, Guwahati, Assam (781026). It beautifully overlooks the Brahmaputra River and is about 12 km from the Dispur Secretariat."
    },
    {
        keywords: ['transport', 'bus', 'commute', 'travel', 'shuttle', 'routes', 'pass'],
        response: "We offer an extensive bus service covering Guwahati (Garchuk, ISBT, Jalukbari, Maligaon, Khanapara, Sixmile, etc.). Students need a Bus ID card (annual fee applies). We also provide a free shuttle to Narengi City Bus Stop on Sundays!"
    },
    {
        keywords: ['scholarship', 'financial aid', 'concession'],
        response: "Yes! AdtU offers scholarships for meritorious and economically weaker students to ensure quality education is accessible. Please check the admissions portal on adtu.in for eligibility criteria."
    },
    {
        keywords: ['food', 'cafeteria', 'dining', 'meal', 'eat', 'mess'],
        response: "Campus life is delicious! There are 5 main dining halls. The central cafeteria 'Campus Hub' is open from 7 AM to 10 PM daily, serving a variety of hygienic vegetarian and non-vegetarian options."
    },
    {
        keywords: ['contact', 'phone', 'number', 'email', 'call'],
        response: "For general inquiries, you can call us or visit our official website at adtu.in. For specific transport queries, the transport office is reachable at +91 70029 94725."
    },
    {
        keywords: ['hello', 'hi', 'hey', 'greetings', 'namaskar', 'morning', 'evening', 'afternoon'],
        response: "Hello! Welcome to Assam down town University (AdtU). How can I assist you with your queries today?"
    },
    {
        keywords: ['thank', 'thanks', 'appreciate', 'ok'],
        response: "You're very welcome! Let me know if there's anything else about AdtU I can help you with."
    }
];

// Fallback response for unknown queries
const fallbackResponse = "I'm not quite sure about that. I am specifically trained to help you with AdtU information like Admissions, Placements, Fees, Courses, Hostels, Transport, and Campus Life. Could you ask about one of these topics?";

/**
 * Advanced fuzzy mock AI response generator
 */
function generateMockAIResponse(input) {
    const normalizedInput = input.toLowerCase().trim();
    const match = faqDatabase.find(faq =>
        faq.keywords.some(keyword => normalizedInput.includes(keyword))
    );
    if (match) { return match.response; }
    return fallbackResponse;
}

// Ensure DOM is fully loaded before attaching listeners
document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const chatForm = document.getElementById('chat-form');
    const userInput = document.getElementById('user-input');
    const sendButton = document.getElementById('send-button');
    const chatWindow = document.getElementById('chat-window');
    const typingIndicator = document.getElementById('typing-indicator');
    const clearChatBtns = document.querySelectorAll('#clear-chat-btn, #new-chat-btn');
    const suggestionCards = document.querySelectorAll('.suggestion-card');
    const welcomeScreen = document.getElementById('welcome-screen');
    const timeGreeting = document.getElementById('time-greeting');

    if (!chatForm || !userInput || !chatWindow || !typingIndicator) {
        console.error("Critical chat elements not found!");
        return;
    }

    // Set Welcome Time greeting
    const hour = new Date().getHours();
    if (hour < 12) timeGreeting.textContent = "morning";
    else if (hour < 18) timeGreeting.textContent = "afternoon";
    else timeGreeting.textContent = "evening";

    /**
     * Scroll the chat window to the bottom
     */
    function scrollToBottom() {
        chatWindow.scrollTop = chatWindow.scrollHeight;
    }

    /**
     * Clear Chat Functionality
     */
    function clearChat() {
        // Remove all dynamically added message wrappers
        const messages = chatWindow.querySelectorAll('.message-wrapper');
        messages.forEach(msg => msg.remove());

        // Show welcome screen again
        if (welcomeScreen) {
            welcomeScreen.style.display = 'flex';
        }

        // Reset textarea height
        userInput.style.height = 'auto';
        userInput.value = '';
        updateSendButtonState();
        scrollToBottom();
    }

    // Attach clear chat to both the header reset and the sidebar 'New Chat' button
    clearChatBtns.forEach(btn => {
        btn.addEventListener('click', clearChat);
    });

    /**
     * Suggestion Cards Functionality
     * When clicked, pull the text from the <p> tag inside the card
     */
    suggestionCards.forEach(card => {
        card.addEventListener('click', () => {
            const queryText = card.querySelector('p').textContent;
            userInput.value = queryText;
            handleSubmit();
        });
    });

    /**
     * Auto-resize textarea
     */
    userInput.addEventListener('input', function () {
        this.style.height = 'auto';
        this.style.height = (this.scrollHeight) + 'px';
        if (this.value.trim() !== '') {
            this.style.height = Math.min(this.scrollHeight, 200) + 'px'; // Max height
        }
        updateSendButtonState();
    });

    /**
     * Update Send Button State (active class)
     */
    function updateSendButtonState() {
        if (userInput.value.trim() !== '') {
            sendButton.classList.add('active');
        } else {
            sendButton.classList.remove('active');
        }
    }

    /**
     * Handle Enter key to submit (Shift+Enter for newline)
     */
    userInput.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSubmit();
        }
    });

    /**
     * Append a message to the UI with advanced typing simulation support
     * @param {string} text - The message text
     * @param {string} sender - 'user' or 'bot'
     * @param {boolean} simulateTyping - Whether to type out characters one by one
     */
    function appendMessage(text, sender, simulateTyping = false) {
        // Hide welcome screen on first message sent
        if (welcomeScreen && welcomeScreen.style.display !== 'none') {
            welcomeScreen.style.display = 'none';
        }

        // Create wrapper
        const wrapper = document.createElement('div');
        wrapper.className = `message-wrapper ${sender}`;

        // Add Avatar for bot messages as part of the new Claude/Gemini style
        if (sender === 'bot') {
            const avatar = document.createElement('div');
            avatar.className = 'bot-avatar';
            avatar.style.marginRight = '16px';
            avatar.style.flexShrink = '0';
            avatar.innerHTML = '<i class="fa-solid fa-robot"></i>';
            wrapper.appendChild(avatar);
        }

        // Create message bubble container
        const bubble = document.createElement('div');
        bubble.className = `message-bubble ${sender}-message`;

        const p = document.createElement('p');
        bubble.appendChild(p);

        // Build and append
        wrapper.appendChild(bubble);

        // Safely insert before typing indicator if it's currently inside the chatWindow
        if (typingIndicator.parentNode === chatWindow) {
            chatWindow.insertBefore(wrapper, typingIndicator);
        } else {
            chatWindow.appendChild(wrapper);
        }

        if (simulateTyping && sender === 'bot') {
            let i = 0;
            // Very fast typing speed (15ms per character) for a responsive AI feel
            const typingInterval = setInterval(() => {
                if (i < text.length) {
                    p.innerHTML += text.charAt(i) === '\n' ? '<br>' : text.charAt(i);
                    i++;
                    scrollToBottom();
                } else {
                    clearInterval(typingInterval);
                }
            }, 10);
        } else {
            // Instant render
            p.innerHTML = text.replace(/\n/g, '<br>');
            scrollToBottom();
        }
    }

    /**
     * Show or hide the typing indicator
     */
    function setTypingStatus(isTyping) {
        if (isTyping) {
            typingIndicator.style.display = 'flex';
            chatWindow.appendChild(typingIndicator);
        } else {
            typingIndicator.style.display = 'none';
        }
        scrollToBottom();
    }

    /**
     * Submit Handler Logic
     */
    function handleSubmit() {
        const text = userInput.value.trim();
        if (!text) return;

        // Reset input immediately
        userInput.value = '';
        userInput.style.height = 'auto';
        updateSendButtonState();
        userInput.focus();

        // 1. Add User Message
        appendMessage(text, 'user', false);

        // 2. Show typing indicator
        setTypingStatus(true);

        // 3. Simulate network delay (600ms - 1200ms)
        const typingDelay = Math.floor(Math.random() * 600) + 600;

        setTimeout(() => {
            // Hide typing indicator
            setTypingStatus(false);

            // 4. Get response from Mock AI
            const responseText = generateMockAIResponse(text);

            // 5. Build up response dynamically with character typing simulation
            appendMessage(responseText, 'bot', true);

        }, typingDelay);
    }

    // Handle form submission via button
    chatForm.addEventListener('submit', (e) => {
        e.preventDefault();
        handleSubmit();
    });
});

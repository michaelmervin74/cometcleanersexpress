/**
 * CometCleanersExpress.com - Simple Chat Widget
 * Clean, working chat functionality
 */

// Chat configuration
const CHAT_CONFIG = {
    botName: "CometCleaners Assistant",
    businessHours: {
        start: 8, // 8 AM
        end: 19,  // 7 PM
        timezone: "America/Chicago"
    },
    contactInfo: {
        phone: "(469) 222-9909",
        email: "mckinneyscomet@cometcleaners.com"
    }
};

// Simple FAQ responses
const FAQ_RESPONSES = {
    "schedule": "To schedule a pickup, you can call us at (469) 222-9909 or visit our website. We offer free pickup and delivery in McKinney, Prosper, Celina, Allen, Frisco, and Plano areas.",
    "pricing": "Our pricing is very competitive! Wash & Fold starts at $1.99/lb, Dry Cleaning starts at $5.97/garment, Sneaker Cleaning starts at $25/pair, and Alterations start at $15. Use our price calculator for instant estimates!",
    "coverage": "We serve McKinney, Prosper, Celina, Allen, Frisco, Plano and surrounding areas in North Texas. Use our ZIP code checker on the website to confirm we cover your specific location.",
    "hours": "Our business hours are: Monday-Friday: 8:00 AM - 7:00 PM, Saturday: 9:00 AM - 5:00 PM, Sunday: Closed.",
    "contact": "You can reach us at (469) 222-9909 or email mckinneyscomet@cometcleaners.com. We're located at 1800 Independence Pkwy STE 140, McKinney, TX 75072."
};

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    console.log('Initializing chat widget...');
    initializeChat();
});

function initializeChat() {
    const chatToggle = document.getElementById('nav-toggle');
    const chatPanel = document.getElementById('chat-panel');
    
    console.log('Chat elements:', {
        toggle: !!chatToggle,
        panel: !!chatPanel
    });
    
    if (chatToggle) {
        chatToggle.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            console.log('Chat toggle clicked');
            toggleChat();
        });
    }
    
    if (chatPanel) {
        // Add close button event
        const closeBtn = chatPanel.querySelector('.chat-close');
        if (closeBtn) {
            closeBtn.addEventListener('click', function(e) {
                e.preventDefault();
                e.stopPropagation();
                console.log('Chat close clicked');
                toggleChat();
            });
        }
        
        // Add quick reply events
        const quickReplies = chatPanel.querySelectorAll('.quick-reply');
        quickReplies.forEach(button => {
            button.addEventListener('click', function(e) {
                e.preventDefault();
                e.stopPropagation();
                const action = this.textContent.toLowerCase().replace(/\s+/g, '');
                console.log('Quick reply clicked:', action);
                handleQuickReply(action);
            });
        });
        
        // Add input event
        const chatInput = chatPanel.querySelector('#chat-input');
        if (chatInput) {
            chatInput.addEventListener('keypress', function(e) {
                if (e.key === 'Enter') {
                    e.preventDefault();
                    console.log('Enter pressed in chat input');
                    sendMessage();
                }
            });
        }
        
        // Add send button event
        const sendBtn = document.getElementById('chat-send-btn');
        if (sendBtn) {
            sendBtn.addEventListener('click', function(e) {
                e.preventDefault();
                e.stopPropagation();
                console.log('Send button clicked');
                sendMessage();
            });
        }
    }
    
    console.log('Chat widget initialized successfully');
}

function toggleChat() {
    console.log('=== TOGGLE CHAT ===');
    const chatPanel = document.getElementById('chat-panel');
    
    if (!chatPanel) {
        console.error('Chat panel not found');
        return;
    }
    
    const isHidden = chatPanel.getAttribute('aria-hidden') === 'true';
    console.log('Current state - hidden:', isHidden);
    
    // Toggle visibility
    chatPanel.setAttribute('aria-hidden', !isHidden);
    chatPanel.classList.toggle('active');
    
    console.log('New state - hidden:', !isHidden);
    console.log('Panel classes:', chatPanel.className);
    
    // Focus input when opening
    if (!isHidden) {
        const chatInput = chatPanel.querySelector('#chat-input');
        if (chatInput) {
            setTimeout(() => chatInput.focus(), 100);
        }
    }
}

function handleQuickReply(action) {
    console.log('Handling quick reply:', action);
    
    // Add user message
    addMessage(action, 'user');
    
    // Get response
    let response = "I'm here to help! How can I assist you today?";
    
    if (action.includes('schedule') || action.includes('pickup')) {
        response = FAQ_RESPONSES.schedule;
    } else if (action.includes('pricing') || action.includes('price')) {
        response = FAQ_RESPONSES.pricing;
    } else if (action.includes('coverage') || action.includes('area')) {
        response = FAQ_RESPONSES.coverage;
    } else if (action.includes('hours') || action.includes('time')) {
        response = FAQ_RESPONSES.hours;
    } else if (action.includes('contact') || action.includes('human')) {
        response = FAQ_RESPONSES.contact;
    }
    
    // Add bot response
    setTimeout(() => {
        addMessage(response, 'bot');
    }, 500);
}

function sendMessage() {
    const chatInput = document.getElementById('chat-input');
    if (!chatInput) return;
    
    const message = chatInput.value.trim();
    if (!message) return;
    
    console.log('Sending message:', message);
    
    // Add user message
    addMessage(message, 'user');
    
    // Clear input
    chatInput.value = '';
    
    // Get response
    const response = getBotResponse(message);
    
    // Add bot response
    setTimeout(() => {
        addMessage(response, 'bot');
    }, 500);
}

function getBotResponse(message) {
    const lowerMessage = message.toLowerCase();
    
    if (lowerMessage.includes('schedule') || lowerMessage.includes('pickup')) {
        return FAQ_RESPONSES.schedule;
    } else if (lowerMessage.includes('price') || lowerMessage.includes('cost')) {
        return FAQ_RESPONSES.pricing;
    } else if (lowerMessage.includes('area') || lowerMessage.includes('coverage') || lowerMessage.includes('serve')) {
        return FAQ_RESPONSES.coverage;
    } else if (lowerMessage.includes('hour') || lowerMessage.includes('time') || lowerMessage.includes('open')) {
        return FAQ_RESPONSES.hours;
    } else if (lowerMessage.includes('contact') || lowerMessage.includes('phone') || lowerMessage.includes('email')) {
        return FAQ_RESPONSES.contact;
    } else if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey')) {
        return "Hello! I'm your CometCleaners Assistant. How can I help you today?";
    } else if (lowerMessage.includes('thank')) {
        return "You're welcome! Is there anything else I can help you with?";
    } else {
        return "I'm here to help with your dry cleaning and laundry needs. You can ask me about scheduling, pricing, service areas, business hours, or contact information. How can I assist you?";
    }
}

function addMessage(text, type) {
    const chatContent = document.querySelector('.chat-content');
    if (!chatContent) return;
    
    const messageDiv = document.createElement('div');
    messageDiv.className = `chat-message ${type}`;
    
    const messageText = document.createElement('p');
    messageText.textContent = text;
    messageDiv.appendChild(messageText);
    
    chatContent.appendChild(messageDiv);
    
    // Scroll to bottom
    chatContent.scrollTop = chatContent.scrollHeight;
    
    console.log('Added message:', type, text);
}

// Global functions for HTML onclick handlers
window.toggleChat = toggleChat;
window.sendQuickReply = handleQuickReply;

// Test function
window.testChat = function() {
    console.log('=== CHAT TEST ===');
    const chatWidget = document.getElementById('chat-widget');
    const chatPanel = document.getElementById('chat-panel');
    const chatToggle = document.querySelector('.chat-toggle');
    
    console.log('Elements found:', {
        widget: !!chatWidget,
        panel: !!chatPanel,
        toggle: !!chatToggle
    });
    
    if (chatPanel) {
        const styles = window.getComputedStyle(chatPanel);
        console.log('Panel styles:', {
            display: styles.display,
            opacity: styles.opacity,
            visibility: styles.visibility,
            position: styles.position
        });
    }
    
    console.log('=== END TEST ===');
};

// Force open chat for testing
window.forceOpenChat = function() {
    const chatPanel = document.getElementById('chat-panel');
    if (chatPanel) {
        chatPanel.setAttribute('aria-hidden', 'false');
        chatPanel.classList.add('active');
        console.log('Chat forced open');
    }
};
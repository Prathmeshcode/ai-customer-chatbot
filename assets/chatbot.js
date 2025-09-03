// AI Customer Chatbot JavaScript
class AICustomerChatbot {
    constructor() {
        this.chatMessages = document.getElementById('chatMessages');
        this.messageInput = document.getElementById('messageInput');
        this.sendBtn = document.getElementById('sendBtn');
        
        this.responses = {
            // Greetings
            'hello': 'Hello! 👋 Welcome to KalaGoon Software Solutions. How can I help you today?',
            'hi': 'Hi there! 😊 I\'m here to assist you with any questions about our services.',
            'hey': 'Hey! Great to see you here. What would you like to know about KalaGoon?',
            
            // Services
            'services': 'We offer comprehensive software solutions including:\n• Web Development (React, Angular, ASP.NET)\n• Mobile Apps (iOS, Android, Cross-platform)\n• AI & Machine Learning Solutions\n• Cloud Services (Azure, AWS)\n• E-commerce Platforms\n• Custom Software Development\n\nWhich service interests you most?',
            'web development': 'Our web development expertise includes:\n• Modern frameworks (React, Angular, Vue.js)\n• Backend APIs (ASP.NET Core, Node.js)\n• Database design (SQL Server, MongoDB)\n• Cloud deployment (Azure, AWS)\n• Performance optimization\n\nWe\'ve built 150+ websites with 98% client satisfaction!',
            'mobile app': 'We create amazing mobile experiences:\n• Native iOS & Android apps\n• Cross-platform solutions (Xamarin, React Native)\n• Progressive Web Apps (PWA)\n• App Store optimization\n• Maintenance & updates\n\nOur apps have 4.8+ star ratings on average!',
            'ai': 'Our AI & Machine Learning services:\n• Chatbots & Virtual Assistants\n• Predictive Analytics\n• Natural Language Processing\n• Computer Vision\n• Recommendation Systems\n• Process Automation\n\nLike this chatbot you\'re using right now! 🤖',
            
            // Pricing
            'price': 'Our pricing is project-based and very competitive:\n• Web Development: ₹50,000 - ₹5,00,000\n• Mobile Apps: ₹1,00,000 - ₹10,00,000\n• AI Solutions: ₹2,00,000 - ₹15,00,000\n• E-commerce: ₹1,50,000 - ₹8,00,000\n\n💡 We offer FREE consultation to discuss your specific needs and provide accurate quotes!',
            'cost': 'Project costs depend on complexity and requirements. We provide transparent pricing with no hidden fees.\n\n📞 Call us at +91 95291 69879 for a FREE quote!\n📧 Or email: prathmeshdhote@gmail.com',
            'budget': 'We work with various budgets! From startup MVPs to enterprise solutions. Let\'s discuss your requirements and find the perfect solution within your budget. Contact us for a FREE consultation!',
            
            // Contact
            'contact': 'Ready to start your project? Here\'s how to reach us:\n\n📧 Email: prathmeshdhote@gmail.com\n📞 Phone: +91 95291 69879\n🌐 Website: [Your Website URL]\n📍 Location: Amravati, Maharashtra\n\n⏰ We respond within 2 hours during business hours!',
            'phone': 'Call us directly at +91 95291 69879\n\nBusiness Hours:\n• Monday-Friday: 9 AM - 7 PM IST\n• Saturday: 10 AM - 4 PM IST\n• Emergency support: Available 24/7',
            'email': 'Send us an email at prathmeshdhote@gmail.com\n\nWe typically respond within:\n• 2 hours during business hours\n• 24 hours on weekends\n• Urgent queries: Call +91 95291 69879',
            
            // Company Info
            'about': 'KalaGoon Software Solutions Pvt. Ltd. is a leading software development company with:\n\n• 3+ years of experience\n• 150+ successful projects\n• 98% client satisfaction rate\n• Expert team of developers\n• Cutting-edge technology stack\n\nWe transform business ideas into powerful digital solutions! 🚀',
            'team': 'Our expert team includes:\n• Senior Full-Stack Developers\n• UI/UX Designers\n• Mobile App Specialists\n• AI/ML Engineers\n• Cloud Architects\n• Project Managers\n\nEvery project is handled by experienced professionals committed to excellence!',
            'experience': 'Our track record speaks for itself:\n• 150+ projects completed\n• 98% client satisfaction\n• 3+ years in business\n• Industries served: E-commerce, Healthcare, Finance, Education, Manufacturing\n\nTrust us with your next big idea! 💼',
            
            // Support
            'support': 'We provide comprehensive support:\n• 24/7 technical assistance\n• Free maintenance (first 3 months)\n• Regular updates & security patches\n• Training for your team\n• Documentation & tutorials\n\nYour success is our priority! 🎯',
            'help': 'I\'m here to help! You can ask me about:\n• Our services & expertise\n• Project pricing & timelines\n• Technical capabilities\n• Client success stories\n• How to get started\n\nWhat would you like to know?',
            
            // Default responses
            'default': 'That\'s a great question! While I can help with general information about KalaGoon\'s services, for detailed discussions about your specific project, I\'d recommend:\n\n📞 Calling us at +91 95291 69879\n📧 Emailing prathmeshdhote@gmail.com\n\nOur team will provide personalized assistance for your requirements! 😊'
        };
        
        this.init();
    }
    
    init() {
        // Enter key support
        this.messageInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                this.sendMessage();
            }
        });
        
        // Auto-resize input
        this.messageInput.addEventListener('input', () => {
            this.messageInput.style.height = 'auto';
            this.messageInput.style.height = Math.min(this.messageInput.scrollHeight, 100) + 'px';
        });
        
        // Focus input on load
        setTimeout(() => {
            this.messageInput.focus();
        }, 1000);
    }
    
    sendMessage() {
        const message = this.messageInput.value.trim();
        if (!message) return;
        
        // Add user message
        this.addMessage(message, 'user');
        this.messageInput.value = '';
        this.messageInput.style.height = 'auto';
        
        // Show typing indicator
        this.showTypingIndicator();
        
        // Generate and show bot response
        setTimeout(() => {
            this.hideTypingIndicator();
            const response = this.generateResponse(message);
            this.addMessage(response, 'bot');
        }, Math.random() * 1000 + 1000); // Random delay between 1-2 seconds
    }
    
    quickMessage(message) {
        this.messageInput.value = message;
        this.sendMessage();
    }
    
    addMessage(text, sender) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${sender}-message`;
        
        const avatar = document.createElement('div');
        avatar.className = 'avatar';
        avatar.innerHTML = sender === 'bot' ? '<i class="fas fa-robot"></i>' : '<i class="fas fa-user"></i>';
        
        const messageContent = document.createElement('div');
        messageContent.className = 'message-content';
        
        const messageBubble = document.createElement('div');
        messageBubble.className = 'message-bubble';
        
        // Format message with line breaks and lists
        const formattedText = this.formatMessage(text);
        messageBubble.innerHTML = formattedText;
        
        messageContent.appendChild(messageBubble);
        messageDiv.appendChild(avatar);
        messageDiv.appendChild(messageContent);
        
        this.chatMessages.appendChild(messageDiv);
        this.scrollToBottom();
    }
    
    formatMessage(text) {
        // Convert newlines to <br>
        let formatted = text.replace(/\n/g, '<br>');
        
        // Convert bullet points to HTML lists
        if (formatted.includes('•')) {
            const lines = formatted.split('<br>');
            let inList = false;
            let result = '';
            
            for (let line of lines) {
                if (line.trim().startsWith('•')) {
                    if (!inList) {
                        result += '<ul class="mt-2 mb-2">';
                        inList = true;
                    }
                    result += `<li>${line.trim().substring(1).trim()}</li>`;
                } else {
                    if (inList) {
                        result += '</ul>';
                        inList = false;
                    }
                    if (line.trim()) {
                        result += line + '<br>';
                    }
                }
            }
            
            if (inList) {
                result += '</ul>';
            }
            
            formatted = result.replace(/<br>$/, '');
        }
        
        // Make phone numbers and emails clickable
        formatted = formatted.replace(/(\+91\s?[\d\s-]+)/g, '<a href="tel:$1" class="text-decoration-none">$1</a>');
        formatted = formatted.replace(/([\w.-]+@[\w.-]+\.\w+)/g, '<a href="mailto:$1" class="text-decoration-none">$1</a>');
        
        return formatted;
    }
    
    generateResponse(userMessage) {
        const lowerMessage = userMessage.toLowerCase();
        
        // Check for exact matches first
        for (const [key, response] of Object.entries(this.responses)) {
            if (key !== 'default' && lowerMessage.includes(key)) {
                return response;
            }
        }
        
        // Check for common variations
        if (lowerMessage.includes('thank') || lowerMessage.includes('thanks')) {
            return 'You\'re welcome! 😊 Is there anything else I can help you with? Feel free to ask about our services, pricing, or how to get started with your project!';
        }
        
        if (lowerMessage.includes('bye') || lowerMessage.includes('goodbye')) {
            return 'Thank you for your interest in KalaGoon! 👋 Don\'t hesitate to reach out when you\'re ready to start your project.\n\n📞 +91 95291 69879\n📧 prathmeshdhote@gmail.com\n\nHave a great day!';
        }
        
        if (lowerMessage.includes('time') || lowerMessage.includes('timeline')) {
            return 'Project timelines depend on complexity:\n\n• Simple websites: 2-4 weeks\n• Complex web apps: 6-12 weeks\n• Mobile apps: 8-16 weeks\n• AI solutions: 4-8 weeks\n• E-commerce platforms: 6-10 weeks\n\nWe always aim to deliver on time while maintaining high quality! 🎯';
        }
        
        return this.responses.default;
    }
    
    showTypingIndicator() {
        const typingDiv = document.createElement('div');
        typingDiv.id = 'typingIndicator';
        typingDiv.className = 'message bot-message typing-indicator';
        typingDiv.style.display = 'flex';
        
        typingDiv.innerHTML = `
            <div class="avatar">
                <i class="fas fa-robot"></i>
            </div>
            <div class="message-content">
                <div class="message-bubble">
                    AI is typing<span class="typing-dots">
                        <span></span>
                        <span></span>
                        <span></span>
                    </span>
                </div>
            </div>
        `;
        
        this.chatMessages.appendChild(typingDiv);
        this.scrollToBottom();
    }
    
    hideTypingIndicator() {
        const typingIndicator = document.getElementById('typingIndicator');
        if (typingIndicator) {
            typingIndicator.remove();
        }
    }
    
    scrollToBottom() {
        setTimeout(() => {
            this.chatMessages.scrollTop = this.chatMessages.scrollHeight;
        }, 100);
    }
}

// Global functions for quick messages
function sendMessage() {
    if (window.chatbot) {
        window.chatbot.sendMessage();
    }
}

function quickMessage(message) {
    if (window.chatbot) {
        window.chatbot.quickMessage(message);
    }
}

// Initialize chatbot when page loads
document.addEventListener('DOMContentLoaded', function() {
    window.chatbot = new AICustomerChatbot();
    
    // Add some sample interaction after a delay
    setTimeout(() => {
        const welcomeEvent = new CustomEvent('showWelcomeMessage');
        document.dispatchEvent(welcomeEvent);
    }, 3000);
});

// Add smooth scroll behavior for any anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Telegram Bot Registration System
const TELEGRAM_BOT_TOKEN = '8295432414:AAFJii-ywNAlZI0URm--xYNN7a9wuuus3hM';
const TELEGRAM_CHAT_ID = '6157495867'; // Replace with your chat ID

// DOM Elements
const registerBtn = document.getElementById('register-btn');
const modal = document.getElementById('registration-modal');
const closeModal = document.getElementById('close-modal');
const form = document.getElementById('registration-form');
const submitBtn = document.getElementById('submit-btn');
const successMessage = document.getElementById('success-message');

// Open Modal
registerBtn.addEventListener('click', () => {
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
});

// Close Modal
closeModal.addEventListener('click', closeModalFunction);
modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModalFunction();
});

function closeModalFunction() {
    modal.classList.add('hidden');
    document.body.style.overflow = 'auto';
    form.classList.remove('hidden');
    successMessage.classList.add('hidden');
    form.reset();
}

// Send message to Telegram
async function sendToTelegram(formData) {
    const message = `🎓 NEW IT CLUB REGISTRATION

👤 Name: ${formData.fullName}
📧 Email: ${formData.email}
🎫 Roll Number: ${formData.rollNumber}
📚 Course/Year: ${formData.courseYear}
💬 Message: ${formData.message || 'No message'}
📅 Date: ${formData.registrationDate}
⏰ Time: ${formData.registrationTime}

#ITClubRegistration #NewMember`;

    const telegramURL = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`;
    
    const response = await fetch(telegramURL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            chat_id: TELEGRAM_CHAT_ID,
            text: message,
            parse_mode: 'HTML'
        })
    });

    if (!response.ok) {
        throw new Error('Failed to send to Telegram');
    }

    return response.json();
}

// Form Submission
form.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    // Show loading state
    submitBtn.textContent = 'Registering...';
    submitBtn.disabled = true;
    
    // Get current date and time
    const now = new Date();
    const registrationDate = now.toLocaleDateString('en-IN');
    const registrationTime = now.toLocaleTimeString('en-IN');
    
    // Get form data
    const formData = {
        fullName: document.getElementById('fullName').value,
        email: document.getElementById('email').value,
        rollNumber: document.getElementById('rollNumber').value,
        courseYear: document.getElementById('courseYear').value,
        message: document.getElementById('message').value,
        registrationDate: registrationDate,
        registrationTime: registrationTime
    };
    
    try {
        // Send to Telegram
        await sendToTelegram(formData);
        
        // Show success message
        form.classList.add('hidden');
        successMessage.classList.remove('hidden');
        
        // Auto close after 3 seconds
        setTimeout(() => {
            closeModalFunction();
        }, 3000);
        
    } catch (error) {
        console.error('Registration failed:', error);
        alert('Registration failed. Please try again or contact admin.');
        
        // Reset button
        submitBtn.textContent = 'Register Now';
        submitBtn.disabled = false;
    }
});

// Function to get your Chat ID (run this once)
async function getChatId() {
    try {
        const response = await fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/getUpdates`);
        const data = await response.json();
        
        if (data.result && data.result.length > 0) {
            const chatId = data.result[0].message.chat.id;
            console.log('Your Chat ID:', chatId);
            alert(`Your Chat ID is: ${chatId}\nReplace YOUR_CHAT_ID in the code with this number.`);
        } else {
            alert('No messages found. Send a message to your bot first, then run this function again.');
        }
    } catch (error) {
        console.error('Error getting chat ID:', error);
    }
}

// Uncomment the line below and run it once to get your Chat ID
// getChatId();

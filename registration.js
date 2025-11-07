// Firebase Configuration
// Replace with your Firebase config
const firebaseConfig = {
    apiKey: "your-api-key-here",
    authDomain: "your-project.firebaseapp.com",
    databaseURL: "https://your-project-default-rtdb.firebaseio.com/",
    projectId: "your-project-id",
    storageBucket: "your-project.appspot.com",
    messagingSenderId: "123456789",
    appId: "your-app-id"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);
const database = firebase.database();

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

// Form Submission
form.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    // Show loading state
    submitBtn.textContent = 'Registering...';
    submitBtn.disabled = true;
    
    // Get form data
    const formData = {
        fullName: document.getElementById('fullName').value,
        email: document.getElementById('email').value,
        rollNumber: document.getElementById('rollNumber').value,
        courseYear: document.getElementById('courseYear').value,
        message: document.getElementById('message').value,
        timestamp: new Date().toISOString(),
        registrationDate: new Date().toLocaleDateString('en-IN')
    };
    
    try {
        // Save to Firebase Realtime Database
        await database.ref('registrations').push(formData);
        
        // Show success message
        form.classList.add('hidden');
        successMessage.classList.remove('hidden');
        
        // Auto close after 3 seconds
        setTimeout(() => {
            closeModalFunction();
        }, 3000);
        
    } catch (error) {
        console.error('Registration failed:', error);
        alert('Registration failed. Please try again.');
        
        // Reset button
        submitBtn.textContent = 'Register Now';
        submitBtn.disabled = false;
    }
});

// Alternative: Formspree Integration (if Firebase doesn't work)
// Uncomment this function and comment out Firebase code above
/*
async function submitToFormspree(formData) {
    const response = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
    });
    
    if (!response.ok) {
        throw new Error('Submission failed');
    }
    
    return response.json();
}
*/

// Alternative: Google Sheets Integration (if Firebase doesn't work)
// Replace YOUR_SCRIPT_URL with your Google Apps Script Web App URL
/*
async function submitToGoogleSheets(formData) {
    const response = await fetch('YOUR_SCRIPT_URL', {
        method: 'POST',
        mode: 'no-cors',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
    });
    
    // Note: no-cors mode doesn't allow reading response
    // Assume success if no error is thrown
    return true;
}
*/

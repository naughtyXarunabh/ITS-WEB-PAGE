# Firebase Setup Instructions for IT Club Registration

## Step 1: Create Firebase Project
1. Go to https://console.firebase.google.com/
2. Click "Create a project"
3. Enter project name: "it-club-registration"
4. Disable Google Analytics (optional)
5. Click "Create project"

## Step 2: Setup Realtime Database
1. In Firebase console, go to "Realtime Database"
2. Click "Create Database"
3. Choose "Start in test mode" (for development)
4. Select your preferred location
5. Click "Done"

## Step 3: Get Configuration
1. Go to Project Settings (gear icon)
2. Scroll down to "Your apps"
3. Click "Web" icon (</>)
4. Register app name: "IT Club Website"
5. Copy the firebaseConfig object

## Step 4: Update registration.js
Replace the firebaseConfig in registration.js with your config:

```javascript
const firebaseConfig = {
    apiKey: "your-actual-api-key",
    authDomain: "your-project.firebaseapp.com",
    databaseURL: "https://your-project-default-rtdb.firebaseio.com/",
    projectId: "your-project-id",
    storageBucket: "your-project.appspot.com",
    messagingSenderId: "123456789",
    appId: "your-app-id"
};
```

## Step 5: Security Rules (Optional)
For production, update database rules:
```json
{
  "rules": {
    "registrations": {
      ".write": true,
      ".read": false
    }
  }
}
```

## Alternative Options (if Firebase doesn't work):

### Option 1: Formspree (Free)
1. Go to https://formspree.io/
2. Create account and get form endpoint
3. Uncomment Formspree code in registration.js
4. Replace YOUR_FORM_ID with your actual form ID

### Option 2: Google Sheets
1. Create Google Apps Script
2. Deploy as web app
3. Uncomment Google Sheets code in registration.js
4. Replace YOUR_SCRIPT_URL with your script URL

## Viewing Registrations
- Firebase: Go to Realtime Database in Firebase console
- Formspree: Check your Formspree dashboard
- Google Sheets: Check your connected spreadsheet

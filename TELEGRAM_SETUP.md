# Telegram Bot Setup Instructions

## ✅ Your Bot Token (Already Added)
Your bot token `8295432414:AAFJii-ywNAlZI0URm--xYNN7a9wuuus3hM` is already integrated!

## 🔧 Final Setup Steps:

### Step 1: Get Your Chat ID
1. **Send a message to your bot** on Telegram (search for your bot name)
2. **Open your website** in browser
3. **Open browser console** (F12 → Console tab)
4. **Type this command** and press Enter:
   ```javascript
   getChatId()
   ```
5. **Copy the Chat ID** that appears in the alert

### Step 2: Update the Code
1. Open `telegram-registration.js`
2. Find line: `const TELEGRAM_CHAT_ID = 'YOUR_CHAT_ID';`
3. Replace `YOUR_CHAT_ID` with your actual chat ID
4. Save the file

## 📱 How It Works:

### When someone registers, you'll receive:
```
🎓 NEW IT CLUB REGISTRATION

👤 Name: John Doe
📧 Email: john@example.com
🎫 Roll Number: 2021BCA001
📚 Course/Year: BCA 2nd Year
💬 Message: Excited to join!
📅 Date: 06/11/2024
⏰ Time: 10:30:45 PM

#ITClubRegistration #NewMember
```

## 🎯 Benefits:
- ✅ **Instant notifications** on your phone
- ✅ **No database needed** - everything in Telegram
- ✅ **Free forever** - Telegram API is free
- ✅ **Easy management** - all registrations in one chat
- ✅ **Searchable** - use hashtags to find registrations
- ✅ **Backup** - Telegram stores all messages

## 🔍 Managing Registrations:
- **View all**: Scroll through your bot chat
- **Search**: Use Telegram's search with #ITClubRegistration
- **Export**: Forward messages or use Telegram's export feature
- **Statistics**: Count messages by date

## 🚨 Security Note:
- Keep your bot token private
- Don't share it publicly
- Your chat ID is also private

## ✅ Test Registration:
1. Complete the setup above
2. Go to your website
3. Click "Register" and fill the form
4. Check your Telegram for the message!

That's it! Your registration system is ready! 🚀

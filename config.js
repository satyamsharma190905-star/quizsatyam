// SMS Configuration
// To enable real SMS sending, sign up at https://www.twilio.com/try-twilio
// Get your credentials from the Twilio Console

const SMS_CONFIG = {
    ENABLE_REAL_SMS: true,  // ← Change to true
    
    TWILIO_ACCOUNT_SID: 'AC1234567890abcdef',  // ← Paste your Account SID
    TWILIO_AUTH_TOKEN: 'your_actual_token',     // ← Paste your Auth Token
    TWILIO_PHONE_NUMBER: '+12345678900',        // ← Paste your Twilio number
    
    TWILIO_FUNCTION_URL: 'YOUR_TWILIO_FUNCTION_URL_HERE'
};


// Instructions:
// 1. Sign up for Twilio: https://www.twilio.com/try-twilio
// 2. Get $15 free credit for testing
// 3. Get your Account SID and Auth Token from Console
// 4. Get a Twilio phone number
// 5. Replace the values above
// 6. Set ENABLE_REAL_SMS to true

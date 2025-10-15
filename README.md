# 🎓 Human Values in Education - AI Chatbot

An interactive educational chatbot powered by Google Gemini AI that helps students learn about Human Values in Education.

## ✨ Features

- **💬 Interactive Chat Interface**: Modern, responsive chat UI with smooth animations
- **🤖 AI-Powered Responses**: Uses Google Gemini API for intelligent, contextual answers
- **⚡ Quick Action Buttons**: Pre-defined questions for quick learning
- **📝 Built-in Quiz**: Interactive quiz to test knowledge about human values
- **🎨 Beautiful UI**: Gradient design with smooth animations and modern styling
- **📱 Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **💾 Conversation History**: Maintains context throughout the conversation
- **🔄 Clear Chat**: Option to reset and start a new conversation

## 🚀 Getting Started

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)
- Internet connection (for API calls and Font Awesome icons)

### Installation

1. **Download the files** to your computer:
   - `index.html`
   - `style.css`
   - `script.js`

2. **Open `index.html`** in your web browser

That's it! The chatbot is ready to use.

## 📖 How to Use

### Starting a Conversation

1. Type your question in the input box at the bottom
2. Press Enter or click the send button (✈️)
3. The AI will respond with helpful information about human values

### Quick Actions

Click any of the quick action buttons to ask common questions:
- **What are human values?** - Learn the basics
- **Why are they important?** - Understand their significance
- **Self-exploration** - Discover what it means
- **Values vs Skills** - Learn the difference

### Taking the Quiz

1. Type "quiz" or "test" in the chat
2. Or ask "Can I take a quiz?"
3. Answer all 5 questions
4. Click "Submit Quiz" to see your score

### Clearing the Chat

Click the trash icon (🗑️) in the header to clear the conversation and start fresh.

## 💡 Topics Covered

The chatbot can explain:

- **Human Values in Education**: What they are and why they matter
- **Self-Exploration**: Understanding yourself and your true happiness
- **Natural Acceptance**: Making choices that feel right from within
- **Values vs Skills**: The difference and how they complement each other
- **Role of Education**: How education promotes human values
- **Holistic Development**: Becoming a complete human being
- **Harmony in Nature**: Living in balance with the environment
- **Human Relationships**: Building meaningful connections

## 🎯 Sample Questions to Ask

- "What are human values in education?"
- "Why are human values important?"
- "What is self-exploration?"
- "How can education promote human values?"
- "What happens when education lacks values?"
- "Explain the difference between values and skills"
- "How do values help in personal development?"
- "Can you give me an example of natural acceptance?"

## 🛠️ Technical Details

### Technologies Used

- **HTML5**: Structure and semantic markup
- **CSS3**: Modern styling with gradients, animations, and flexbox
- **JavaScript (ES6+)**: Interactive functionality and API integration
- **Google Gemini API**: AI-powered conversational responses
- **Font Awesome**: Icons for better UI/UX

### API Configuration

The chatbot uses Google Gemini Pro model with the following configuration:
- **Temperature**: 0.7 (balanced creativity and accuracy)
- **Top K**: 40
- **Top P**: 0.95
- **Max Output Tokens**: 1024

### System Prompt

The chatbot is configured with a specialized system prompt that ensures:
- Educational and student-friendly responses
- Focus on human values topics
- Simple language with examples
- Positive and motivating tone
- Appropriate use of emojis

## 🎨 Customization

### Changing Colors

Edit the CSS variables in `style.css`:

```css
:root {
    --primary-color: #6366f1;      /* Main brand color */
    --secondary-color: #8b5cf6;    /* Secondary brand color */
    --success-color: #10b981;      /* Success messages */
    --danger-color: #ef4444;       /* Error messages */
}
```

### Modifying Quiz Questions

Edit the `quizQuestions` array in `script.js`:

```javascript
const quizQuestions = [
    {
        question: "Your question here?",
        options: ["Option 1", "Option 2", "Option 3", "Option 4"],
        correct: 0  // Index of correct answer (0-3)
    },
    // Add more questions...
];
```

### Changing Quick Actions

Modify the quick action buttons in `index.html`:

```html
<button class="quick-btn" data-message="Your question here">
    <i class="fas fa-icon-name"></i> Button Text
</button>
```

## 🔒 Security Note

**Important**: The API key is currently embedded in the code for demonstration purposes. For production use:

1. **Never expose API keys** in client-side code
2. Use a backend server to handle API calls
3. Implement rate limiting and usage monitoring
4. Consider using environment variables

## 📱 Browser Compatibility

- ✅ Chrome (recommended)
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ✅ Opera

## 🐛 Troubleshooting

### Chatbot not responding?

1. Check your internet connection
2. Open browser console (F12) to check for errors
3. Verify the API key is valid
4. Try refreshing the page

### Quiz not working?

1. Make sure you've answered all questions
2. Click each option to select it (should highlight)
3. Click "Submit Quiz" button

### Styling issues?

1. Clear browser cache
2. Make sure all three files are in the same folder
3. Check if Font Awesome CDN is loading

## 📄 License

This project is open source and available for educational purposes.

## 🤝 Contributing

Feel free to fork this project and customize it for your needs!

## 📞 Support

For questions or issues, please refer to the Google Gemini API documentation:
https://ai.google.dev/docs

---

**Made with ❤️ for education and human values**

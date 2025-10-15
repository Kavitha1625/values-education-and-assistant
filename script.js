// Configuration
const API_KEY = 'AIzaSyBrNlacUTtHtzPq8sKDw1k9s8YfbFZw-GM';
const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${API_KEY}`;

// System Prompt for the chatbot
const SYSTEM_PROMPT = `You are an educational assistant that explains and discusses Human Values in Education. Provide clear, concise, and meaningful answers to questions related to:
- The importance of human values in education
- The role of value education in personal and societal development
- Concepts like self-exploration, natural acceptance, happiness, prosperity, human relationships, and harmony in nature
- Differences between values and skills
- How education can help in developing holistic human beings

Use simple and positive language suitable for students. Include short examples when needed. Keep responses friendly, motivating, and use emojis occasionally. Always end longer explanations by asking if they'd like to know more or take a quiz.`;

// DOM Elements
const chatContainer = document.getElementById('chatContainer');
const userInput = document.getElementById('userInput');
const sendBtn = document.getElementById('sendBtn');
const clearChatBtn = document.getElementById('clearChat');
const quickActions = document.getElementById('quickActions');
const charCount = document.getElementById('charCount');
const quizModal = document.getElementById('quizModal');
const closeQuizBtn = document.getElementById('closeQuiz');
const quizBody = document.getElementById('quizBody');

// Conversation History
let conversationHistory = [];

// Knowledge Base for Fallback Answers
const knowledgeBase = {
    "what is self-exploration": {
        keywords: ["self-exploration", "self exploration", "selfexploration"],
        answer: `**Self-Exploration** is a process of discovering yourself and understanding what truly makes you happy! 🌟

Here's what it means:

**🔍 Understanding Yourself:**
Self-exploration is the journey of looking within yourself to understand your natural acceptance, your desires, and what brings you genuine happiness and fulfillment.

**💭 Key Aspects:**
• **Knowing your thoughts and feelings** - Understanding what you truly want versus what society tells you to want
• **Discovering your values** - Finding out what's really important to you in life
• **Understanding happiness** - Learning what brings you lasting joy, not just temporary pleasure

**🎯 Why It Matters:**
Through self-exploration, you can:
• Make better decisions aligned with your true self
• Find genuine happiness and peace
• Build meaningful relationships
• Live a more purposeful life

**📚 Example:**
Instead of blindly following what others say will make you happy (like buying expensive things), self-exploration helps you discover that true happiness might come from helping others, learning new things, or spending time with loved ones.

Would you like to know more about human values or take a quiz to test your understanding? 😊`
    },
    "what are human values": {
        keywords: ["human values", "what are values", "define values", "values in education"],
        answer: `**Human Values in Education** are the fundamental principles that help us become better human beings! 💫

**🌟 Core Human Values:**
• **Right Understanding** - Knowing what is truly right and beneficial
• **Relationships** - Building trust, respect, and care with others
• **Physical Facilities** - Using resources responsibly and sustainably
• **Happiness & Prosperity** - Achieving lasting fulfillment in life

**💡 Why They Matter:**
Human values help us:
• Understand ourselves and others better
• Live in harmony with nature and society
• Make ethical decisions
• Find true happiness beyond material success

**🎓 In Education:**
Value education teaches us not just what to do, but WHY we do it. It helps develop:
• Empathy and compassion
• Ethical thinking
• Social responsibility
• Self-awareness

**Example:** A doctor with values doesn't just treat patients for money, but genuinely cares about their well-being and health! 🏥

Would you like to explore more about self-exploration or take a quiz? 😊`
    },
    "why are they important": {
        keywords: ["why important", "importance", "why are human values important", "why values matter"],
        answer: `**Why Human Values Are Important in Education** 🌈

**🎯 For Personal Growth:**
• Help you understand yourself better
• Guide you to make right decisions
• Bring lasting happiness and peace
• Develop your character and personality

**🤝 For Society:**
• Create harmonious relationships
• Build trust and cooperation
• Reduce conflicts and violence
• Promote social responsibility

**🌍 For the World:**
• Encourage sustainable living
• Respect for nature and environment
• Global peace and understanding
• Better future for everyone

**💼 Beyond Career Success:**
Without values, education only creates:
• Skilled workers but not good humans
• People who succeed but aren't happy
• Professionals without ethics
• Smart people who harm society

**With values, education creates:**
• Compassionate leaders
• Ethical professionals
• Happy and fulfilled individuals
• Responsible citizens

**📚 Real Example:**
A highly skilled engineer without values might build harmful weapons. But an engineer with values uses their skills to create technology that helps humanity! 🚀

Want to learn about the difference between values and skills? 😊`
    },
    "values vs skills": {
        keywords: ["difference between values and skills", "values vs skills", "values versus skills", "skills and values"],
        answer: `**Values vs Skills - Understanding the Difference** ⚖️

**🎯 VALUES (What to Do):**
Values are principles that guide WHAT we should do and WHY.

Examples:
• Honesty - Being truthful
• Compassion - Caring for others
• Respect - Treating everyone with dignity
• Responsibility - Being accountable

**🛠️ SKILLS (How to Do):**
Skills are abilities that help us know HOW to do something.

Examples:
• Communication - How to express ideas
• Programming - How to write code
• Cooking - How to prepare food
• Driving - How to operate a vehicle

**🔑 Key Differences:**

**Values:**
• Define your character
• Guide your decisions
• Are universal and timeless
• Make you a good person

**Skills:**
• Define your capabilities
• Help you perform tasks
• Can become outdated
• Make you competent

**💡 Why Both Matter:**
• **Skills without values** = Dangerous! (A skilled hacker who steals data)
• **Values without skills** = Ineffective! (A caring doctor who doesn't know medicine)
• **Skills + Values** = Perfect! (A skilled doctor who genuinely cares for patients) ✨

**📚 Simple Example:**
Imagine a knife:
• **Skill** = Knowing how to use the knife
• **Value** = Knowing when and why to use it (cooking food, not harming others)

Would you like to take a quiz or learn more about self-exploration? 😊`
    },
    "natural acceptance": {
        keywords: ["natural acceptance", "what is natural acceptance"],
        answer: `**Natural Acceptance** is our innate ability to recognize what is right and true! 🌟

**🧠 What It Means:**
Natural acceptance is the inherent understanding within every human being that helps us distinguish between:
• Right and wrong
• Happiness and unhappiness
• Harmony and disharmony

**💭 Key Points:**
• It's already within you - you don't need to learn it from outside
• It's the same for all human beings
• It helps you verify what's truly valuable

**📚 Example:**
You naturally accept that:
• Trust is better than distrust in relationships
• Happiness is better than sadness
• Harmony is better than conflict

Nobody needs to teach you this - you just know it! ✨

Want to explore more about human values? 😊`
    },
    "happiness and prosperity": {
        keywords: ["happiness", "prosperity", "happiness and prosperity"],
        answer: `**Happiness and Prosperity** - The Goals of Human Life! 🌈

**😊 Happiness:**
• Harmony within yourself (right understanding)
• Harmony in relationships (trust, respect, care)
• Harmony with nature (sustainable living)

**🏆 Prosperity:**
• Having more than you need (not just accumulation)
• Using resources responsibly
• Sharing with others
• Living sustainably

**💡 True Understanding:**
• Happiness is NOT temporary pleasure
• Prosperity is NOT just wealth
• Both come from right understanding and values

**🎯 The Balance:**
True success = Happiness + Prosperity together!

Would you like to know more or take a quiz? 😊`
    },
    "human relationships": {
        keywords: ["human relationships", "relationships", "trust", "respect", "care", "affection"],
        answer: `**Human Relationships** - The Foundation of Harmony! 🤝

**💖 Core Feelings in Relationships:**
The foundation of all human relationships is based on these feelings:

**1. Trust** 🛡️
• Belief that the other person wants your well-being
• Foundation of all relationships
• Makes you feel secure and safe

**2. Respect** 🙏
• Recognizing the other person's uniqueness
• Valuing their thoughts and feelings
• Treating them with dignity

**3. Affection** 💝
• Caring for the other person
• Showing warmth and kindness
• Emotional connection

**4. Care** 🤲
• Taking responsibility for their well-being
• Being there when they need you
• Practical support and help

**5. Guidance** 🧭
• Helping them grow and develop
• Sharing wisdom and experience
• Supporting their journey

**6. Reverence** ✨
• Deep appreciation for their existence
• Gratitude for having them in your life
• Honoring their presence

**🌟 Why It Matters:**
• Strong relationships = Happy life
• Values create lasting bonds
• Material things can't replace human connection

**📚 Example:**
A friendship based on trust and respect lasts forever, while one based only on mutual benefit ends when the benefit stops! 💫

Want to learn about harmony in nature or take a quiz? 😊`
    },
    "harmony in nature": {
        keywords: ["harmony in nature", "nature", "environment", "sustainability", "ecosystem"],
        answer: `**Harmony in Nature** - Living Sustainably with Our Planet! 🌍

**🌱 Understanding Nature:**
Nature consists of four orders:
• **Material Order** - Soil, metals, minerals (recognizing & fulfilling)
• **Plant/Bio Order** - Trees, plants (worshiping & nurturing)
• **Animal Order** - Animals, birds (caring & coexisting)
• **Human Order** - Humans (knowing & understanding)

**♻️ Key Principles:**

**1. Mutual Fulfillment** 🔄
• Everything in nature is interconnected
• Each order supports the others
• We depend on nature, nature depends on us

**2. Cyclic & Self-Sustaining** 🌀
• Nature recycles everything
• No waste in natural systems
• Continuous renewal

**3. Enriching & Not Depleting** 🌳
• Take only what you need
• Give back to nature
• Leave it better than you found it

**⚠️ Current Problems:**
• Over-exploitation of resources
• Pollution and waste
• Climate change
• Loss of biodiversity

**✅ Solutions:**
• Reduce, Reuse, Recycle
• Plant trees
• Use renewable energy
• Respect all life forms
• Live sustainably

**📚 Example:**
A tree gives us oxygen, fruits, shade, and shelter. In return, we should protect it, water it, and plant more trees - that's harmony! 🌲

Interested in learning about human consciousness or ethical conduct? 😊`
    },
    "human consciousness": {
        keywords: ["human consciousness", "consciousness", "awareness", "knowing", "assuming"],
        answer: `**Human Consciousness** - The Power of Knowing! 🧠

**💭 What Is Consciousness?**
Human consciousness is our ability to be aware, to know, and to understand ourselves and the world around us.

**🎯 Two Key Activities:**

**1. Knowing (Definite)** ✅
• Clear understanding based on experience
• Verified through natural acceptance
• Certain and unchanging
• Example: You KNOW that trust is better than distrust

**2. Assuming (Indefinite)** ❓
• Beliefs without verification
• Based on what others say or temporary experience
• Can change with new information
• Example: Assuming money alone brings happiness

**🌟 The Goal:**
Transform assumptions into knowing through:
• Self-exploration
• Natural acceptance
• Right understanding
• Personal verification

**💡 Why It Matters:**
• Knowing leads to clarity and confidence
• Assumptions lead to confusion and doubt
• Right understanding = Right living
• Consciousness makes us uniquely human

**🔑 Key Insight:**
Animals act on instinct, but humans can CHOOSE based on understanding. This is our greatest power! ⚡

**📚 Example:**
You might ASSUME expensive clothes make you happy (based on ads), but through self-exploration, you can KNOW that genuine relationships bring lasting happiness! 💫

Want to explore ethical human conduct or take a quiz? 😊`
    },
    "ethical human conduct": {
        keywords: ["ethical conduct", "ethics", "ethical human conduct", "right conduct", "behavior", "morality"],
        answer: `**Ethical Human Conduct** - Living with Values! 🌟

**🎯 What Is Ethical Conduct?**
Ethical conduct means behaving in ways that are aligned with human values and create harmony in all relationships.

**💫 Foundation of Ethics:**
• Based on right understanding
• Comes from self-exploration
• Guided by natural acceptance
• Creates harmony everywhere

**🔑 Key Principles:**

**1. Behavior with Humans** 🤝
• Based on values (trust, respect, care)
• Treating everyone with dignity
• Building harmonious relationships
• Thinking of mutual benefit

**2. Behavior with Nature** 🌿
• Using resources responsibly
• Not exploiting or wasting
• Living sustainably
• Respecting all life forms

**3. Behavior with Body** 💪
• Taking care of your health
• Using body as an instrument
• Not harming yourself
• Balanced lifestyle

**✅ Characteristics of Ethical Conduct:**
• **Universal** - Same for all humans
• **Rational** - Based on understanding, not blind rules
• **Natural** - Feels right from within
• **Harmonious** - Creates peace and happiness

**❌ What Ethics Is NOT:**
• Not just following rules blindly
• Not based on fear of punishment
• Not different for different people
• Not about appearing good to others

**📚 Real-Life Examples:**

**Ethical:** 🌟
• Helping someone without expecting anything in return
• Being honest even when no one is watching
• Choosing sustainable products over harmful ones
• Respecting others' opinions while sharing yours

**Unethical:** ⚠️
• Cheating to get ahead
• Wasting resources carelessly
• Hurting others for personal gain
• Being dishonest for convenience

**💡 The Test:**
Ask yourself: "Does this action create harmony or disharmony?" If it creates harmony, it's ethical! ✨

Want to learn about holistic development or take a quiz? 😊`
    },
    "holistic development": {
        keywords: ["holistic development", "holistic", "complete development", "all-round development", "comprehensive education"],
        answer: `**Holistic Development** - Becoming a Complete Human Being! 🌈

**🎯 What Is Holistic Development?**
Holistic development means developing ALL aspects of being human, not just one or two areas.

**🧩 Four Dimensions of Human Being:**

**1. Physical Body (Sanyam)** 💪
• Health and fitness
• Proper nutrition and exercise
• Taking care of physical needs
• Using body as an instrument

**2. Vital Energy (Swasthya)** ⚡
• Energy and vitality
• Breath and life force
• Balance and wellness
• Feeling alive and energetic

**3. Mind (Thoughts)** 🧠
• Right understanding
• Clear thinking
• Knowledge and wisdom
• Mental clarity

**4. Self/Consciousness (Happiness)** 😊
• Inner peace and joy
• Self-awareness
• Harmony within
• True fulfillment

**🌟 Complete Education Develops:**

**Knowledge** 📚
• Understanding yourself and the world
• Right understanding of values
• Clarity about life's purpose

**Skills** 🛠️
• Practical abilities
• Professional competence
• How to do things effectively

**Values** 💎
• Character and ethics
• What to do and why
• Harmonious living

**Health** 🏃
• Physical fitness
• Mental wellness
• Emotional balance
• Spiritual growth

**⚖️ Current Education vs Holistic Education:**

**Current (Incomplete):** ❌
• Focus only on skills and marks
• Ignore values and character
• Create stress and competition
• Produce skilled but unhappy people

**Holistic (Complete):** ✅
• Develops all four dimensions
• Balances knowledge, skills, and values
• Creates harmony and happiness
• Produces capable AND good humans

**📚 Example:**
Imagine a tree:
• **Roots** = Values (foundation)
• **Trunk** = Knowledge (structure)
• **Branches** = Skills (reach)
• **Fruits** = Success & Happiness (result)

All parts are needed for a healthy tree! 🌳

**💡 The Goal:**
Not just to be successful, but to be a complete, happy, and harmonious human being who contributes positively to society! ✨

Want to learn about the role of education or take a quiz? 😊`
    },
    "role of education": {
        keywords: ["role of education", "purpose of education", "education system", "what is education", "aim of education"],
        answer: `**Role of Education** - Shaping Better Humans & Society! 🎓

**🎯 True Purpose of Education:**
Education should help us become:
• **Good human beings** (not just skilled workers)
• **Happy individuals** (not just successful)
• **Responsible citizens** (not just consumers)
• **Harmonious members** of family, society, and nature

**🌟 Five Key Roles:**

**1. Right Understanding** 💡
• Understanding yourself (self-exploration)
• Understanding relationships
• Understanding nature and existence
• Clarity about life's purpose

**2. Prosperity in Life** 🏆
• Developing skills for livelihood
• Learning to use resources wisely
• Creating wealth ethically
• Sharing and contributing

**3. Fearlessness** 🦁
• Confidence from right understanding
• No fear of failure or judgment
• Courage to stand for what's right
• Inner strength and peace

**4. Co-existence** 🤝
• Living harmoniously with others
• Respecting diversity
• Building strong relationships
• Contributing to society

**5. Continuity** 🔄
• Passing on values to next generation
• Sustainable living
• Long-term thinking
• Creating lasting positive impact

**❌ What Education Should NOT Be:**

**Just for Jobs:** 💼
• Education > Career training
• Values > Salary
• Character > Certificates

**Just for Competition:** 🏁
• Cooperation > Competition
• Learning > Marks
• Growth > Grades

**Just for Information:** 📖
• Understanding > Memorizing
• Wisdom > Data
• Application > Theory

**✅ What Education SHOULD Create:**

**Personally:** 🌱
• Self-aware individuals
• Happy and fulfilled people
• Confident decision-makers
• Lifelong learners

**Socially:** 🌍
• Ethical professionals
• Compassionate leaders
• Responsible citizens
• Change-makers

**📚 Powerful Example:**
Two students graduate:
• **Student A:** Top marks, high salary, but stressed, lonely, and exploits others
• **Student B:** Good marks, decent job, happy, helps others, lives in harmony

Who received better education? Student B! Because education should create GOOD humans, not just successful ones. 🌟

**💡 The Vision:**
Education should transform society by creating individuals who:
• Know themselves
• Live with values
• Work with skills
• Contribute to universal harmony

This is VALUE EDUCATION! ✨

Ready to test your knowledge with a quiz? 😊`
    },
    "universal human values": {
        keywords: ["universal human values", "universal values", "core values", "fundamental values"],
        answer: `**Universal Human Values** - Values for All Humanity! 🌍

**🌟 What Makes Values "Universal"?**
Universal human values are:
• **Same for all humans** - Regardless of culture, religion, or country
• **Timeless** - True in all eras, past, present, and future
• **Natural** - Based on our innate human nature
• **Verifiable** - Can be tested through self-exploration

**💎 Core Universal Values:**

**1. In Relationships (Manuṣya-Manuṣya Sambandha)** 🤝
• Trust
• Respect
• Affection
• Care
• Guidance
• Reverence
• Glory
• Gratitude
• Love

**2. In Society (Samāja)** 🏘️
• Justice
• Equality
• Liberty
• Fraternity
• Cooperation
• Mutual fulfillment

**3. With Nature (Prakṛti)** 🌿
• Respect for all life
• Sustainable living
• Harmony with environment
• Responsible use of resources

**4. Within Self (Svayam)** 🧘
• Self-awareness
• Right understanding
• Inner harmony
• Continuous happiness

**🔑 Why "Universal"?**

**Not Relative:** ❌
• Values don't change based on situation
• Trust is always better than distrust
• Honesty is always better than dishonesty
• Harmony is always better than conflict

**Universally Acceptable:** ✅
• Every human naturally accepts these values
• No one prefers distrust over trust
• No one wants conflict over harmony
• Natural acceptance proves universality

**📚 Beautiful Example:**
Ask anyone anywhere in the world:
"Do you want trust or distrust in relationships?"
"Do you want peace or conflict?"
"Do you want happiness or sadness?"

Everyone gives the same answer! That's universality! 🌏

**💡 The Power:**
When we live by universal values:
• We create harmony everywhere
• We understand all humans are similar
• We build a better world together
• We find lasting happiness

**🎯 The Goal:**
Recognize that beneath all our differences (language, culture, religion), we all share the same basic human values and aspirations! ✨

Want to explore more topics or take a quiz? 😊`
    },
    "right understanding": {
        keywords: ["right understanding", "correct understanding", "samajhadari", "vivek"],
        answer: `**Right Understanding** - The Foundation of Everything! 💡

**🎯 What Is Right Understanding?**
Right understanding means having clarity about:
• **Yourself** - Who you are and what you truly want
• **Relationships** - How to live harmoniously with others
• **Nature** - How to coexist with the environment
• **Existence** - The bigger picture of life

**🌟 Three Levels of Living:**

**1. Desire (Icchā)** 💭
• What you want
• Your aspirations and goals
• Can be right or wrong

**2. Thought (Vichār)** 🧠
• How you plan to fulfill desires
• Your ideas and strategies
• Based on your understanding

**3. Expectation (Āshā)** 🎯
• What you expect from others/situations
• Can lead to happiness or unhappiness
• Based on your assumptions or knowing

**✅ With Right Understanding:**
• Desire for continuous happiness ✨
• Thoughts aligned with values 💎
• Expectations based on reality 🎯
• Result: Harmony and fulfillment! 😊

**❌ Without Right Understanding:**
• Desire for temporary pleasures 🎪
• Thoughts driven by confusion 😕
• Unrealistic expectations 💔
• Result: Stress and disappointment! 😞

**🔑 How to Develop Right Understanding:**

**1. Self-Exploration** 🔍
• Question your assumptions
• Verify through natural acceptance
• Learn from experience
• Keep an open mind

**2. Study & Dialogue** 📚
• Learn from wise teachers
• Discuss with others
• Read value-based literature
• Reflect deeply

**3. Practice & Observation** 🎯
• Apply in daily life
• Observe the results
• Learn from mistakes
• Keep improving

**💡 The Test:**
Right understanding leads to:
• Clarity (no confusion)
• Confidence (no doubt)
• Satisfaction (no regret)
• Harmony (no conflict)

**📚 Powerful Example:**

**Without Right Understanding:** ❌
• "I need the latest phone to be happy"
• Buys expensive phone
• Happy for 2 days
• Then wants something else
• Never satisfied!

**With Right Understanding:** ✅
• "Happiness comes from within, not from things"
• Uses phone as a tool
• Finds joy in relationships and growth
• Always content!

**🌈 The Transformation:**
Right understanding transforms:
• Animal consciousness → Human consciousness
• Confusion → Clarity
• Conflict → Harmony
• Temporary pleasure → Continuous happiness

This is the true power of education! ✨

Ready to take a quiz and test your understanding? 😊`
    }
};

// Quiz Questions
const quizQuestions = [
    {
        question: "What is the main purpose of human values in education?",
        options: [
            "To get good marks",
            "To become good human beings and live in harmony",
            "To learn technical skills",
            "To get a job"
        ],
        correct: 1
    },
    {
        question: "What does self-exploration mean?",
        options: [
            "Exploring new places",
            "Understanding yourself and what makes you truly happy",
            "Learning new subjects",
            "Making new friends"
        ],
        correct: 1
    },
    {
        question: "What is the difference between values and skills?",
        options: [
            "There is no difference",
            "Values tell us what to do, skills tell us how to do it",
            "Skills are more important than values",
            "Values are only for teachers"
        ],
        correct: 1
    },
    {
        question: "What happens when education lacks values?",
        options: [
            "Students become more successful",
            "It produces skilled people but not necessarily good humans",
            "Nothing changes",
            "Students learn faster"
        ],
        correct: 1
    },
    {
        question: "How can education promote human values?",
        options: [
            "By focusing only on exams",
            "By including value-based subjects and encouraging self-reflection",
            "By increasing homework",
            "By reducing class time"
        ],
        correct: 1
    }
];

// Initialize
function init() {
    sendBtn.addEventListener('click', sendMessage);
    userInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    });
    userInput.addEventListener('input', updateCharCount);
    clearChatBtn.addEventListener('click', clearChat);
    closeQuizBtn.addEventListener('click', closeQuiz);

    // Quick action buttons
    document.querySelectorAll('.quick-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const message = btn.getAttribute('data-message');
            userInput.value = message;
            sendMessage();
        });
    });

    // Auto-resize textarea
    userInput.addEventListener('input', () => {
        userInput.style.height = 'auto';
        userInput.style.height = userInput.scrollHeight + 'px';
    });

    // Send welcome message
    setTimeout(() => {
        addBotMessage("Hello! 👋 I'm your Value Education Assistant. Would you like to learn about Human Values in Education today?");
    }, 500);
}

// Update character count
function updateCharCount() {
    const count = userInput.value.length;
    charCount.textContent = `${count}/500`;
    
    if (count > 450) {
        charCount.style.color = 'var(--danger-color)';
    } else {
        charCount.style.color = 'var(--text-light)';
    }
}

// Search Knowledge Base
function searchKnowledgeBase(query) {
    const lowerQuery = query.toLowerCase().trim();
    
    // Search through knowledge base
    for (const [key, value] of Object.entries(knowledgeBase)) {
        // Check if any keyword matches
        for (const keyword of value.keywords) {
            if (lowerQuery.includes(keyword.toLowerCase())) {
                return value.answer;
            }
        }
    }
    
    return null;
}

// Send Message
async function sendMessage() {
    const message = userInput.value.trim();
    
    if (!message) return;
    
    // Add user message to chat
    addUserMessage(message);
    
    // Clear input
    userInput.value = '';
    userInput.style.height = 'auto';
    updateCharCount();
    
    // Disable send button
    sendBtn.disabled = true;
    
    // Show typing indicator
    showTypingIndicator();
    
    // Check if user wants a quiz
    if (message.toLowerCase().includes('quiz') || message.toLowerCase().includes('test')) {
        hideTypingIndicator();
        addBotMessage("Great! Let me prepare a quiz for you. 📝");
        setTimeout(() => {
            openQuiz();
        }, 1000);
        sendBtn.disabled = false;
        return;
    }
    
    // First, try to find answer in knowledge base
    const knowledgeAnswer = searchKnowledgeBase(message);
    
    if (knowledgeAnswer) {
        // Use knowledge base answer
        hideTypingIndicator();
        addBotMessage(knowledgeAnswer);
        sendBtn.disabled = false;
        return;
    }
    
    // If not found in knowledge base, try Gemini API
    try {
        const response = await sendToGemini(message);
        hideTypingIndicator();
        addBotMessage(response);
    } catch (error) {
        hideTypingIndicator();
        // Provide a helpful fallback message
        addBotMessage(`I'm having trouble connecting to the AI service right now. 😔

However, I can help you with these topics:

**Core Concepts:** 🌟
• Self-exploration
• Human values in education
• Natural acceptance
• Right understanding

**Relationships & Society:** 🤝
• Human relationships (trust, respect, care)
• Universal human values
• Ethical human conduct

**Development & Education:** 🎓
• Holistic development
• Role of education
• Values vs Skills

**Nature & Life:** 🌍
• Harmony in nature
• Happiness and prosperity
• Human consciousness

Please ask me about any of these topics! 💡`);
        console.error('Error:', error);
    }
    
    // Enable send button
    sendBtn.disabled = false;
}

// Send to Gemini API
async function sendToGemini(userMessage) {
    // Add user message to history
    conversationHistory.push({
        role: "user",
        parts: [{ text: userMessage }]
    });

    // Prepare the request
    const requestBody = {
        contents: [
            {
                role: "user",
                parts: [{ text: SYSTEM_PROMPT }]
            },
            ...conversationHistory
        ],
        generationConfig: {
            temperature: 0.7,
            topK: 40,
            topP: 0.95,
            maxOutputTokens: 1024,
        }
    };

    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(requestBody)
        });

        if (!response.ok) {
            throw new Error(`API Error: ${response.status}`);
        }

        const data = await response.json();
        
        if (data.candidates && data.candidates[0] && data.candidates[0].content) {
            const botResponse = data.candidates[0].content.parts[0].text;
            
            // Add bot response to history
            conversationHistory.push({
                role: "model",
                parts: [{ text: botResponse }]
            });
            
            return botResponse;
        } else {
            throw new Error('Invalid response format');
        }
    } catch (error) {
        console.error('Gemini API Error:', error);
        throw error;
    }
}

// Add User Message
function addUserMessage(message) {
    const messageDiv = document.createElement('div');
    messageDiv.className = 'message user';
    messageDiv.innerHTML = `
        <div class="message-content">${escapeHtml(message)}</div>
    `;
    
    // Remove welcome message if exists
    const welcomeMsg = chatContainer.querySelector('.welcome-message');
    if (welcomeMsg) {
        welcomeMsg.remove();
    }
    
    chatContainer.appendChild(messageDiv);
    scrollToBottom();
}

// Add Bot Message
function addBotMessage(message) {
    const messageDiv = document.createElement('div');
    messageDiv.className = 'message bot';
    
    // Format message with line breaks and emojis
    const formattedMessage = formatBotMessage(message);
    
    messageDiv.innerHTML = `
        <div class="message-content">${formattedMessage}</div>
    `;
    
    chatContainer.appendChild(messageDiv);
    scrollToBottom();
}

// Format Bot Message
function formatBotMessage(message) {
    // Convert markdown-style formatting
    message = message.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
    message = message.replace(/\*(.*?)\*/g, '<em>$1</em>');
    
    // Convert line breaks
    message = message.replace(/\n/g, '<br>');
    
    // Convert bullet points
    message = message.replace(/^- (.*?)$/gm, '• $1');
    
    return message;
}

// Show Typing Indicator
function showTypingIndicator() {
    const typingDiv = document.createElement('div');
    typingDiv.className = 'message bot';
    typingDiv.id = 'typingIndicator';
    typingDiv.innerHTML = `
        <div class="typing-indicator">
            <div class="typing-dot"></div>
            <div class="typing-dot"></div>
            <div class="typing-dot"></div>
        </div>
    `;
    chatContainer.appendChild(typingDiv);
    scrollToBottom();
}

// Hide Typing Indicator
function hideTypingIndicator() {
    const typingIndicator = document.getElementById('typingIndicator');
    if (typingIndicator) {
        typingIndicator.remove();
    }
}

// Scroll to Bottom
function scrollToBottom() {
    chatContainer.scrollTop = chatContainer.scrollHeight;
}

// Clear Chat
function clearChat() {
    if (confirm('Are you sure you want to clear the conversation?')) {
        chatContainer.innerHTML = `
            <div class="welcome-message">
                <div class="welcome-icon">
                    <i class="fas fa-heart"></i>
                </div>
                <h2>Welcome to Value Education!</h2>
                <p>I'm here to help you understand Human Values in Education. Let's explore together!</p>
            </div>
        `;
        conversationHistory = [];
        
        setTimeout(() => {
            addBotMessage("Hello! 👋 I'm your Value Education Assistant. Would you like to learn about Human Values in Education today?");
        }, 500);
    }
}

// Open Quiz
function openQuiz() {
    quizModal.classList.add('active');
    renderQuiz();
}

// Close Quiz
function closeQuiz() {
    quizModal.classList.remove('active');
}

// Render Quiz
function renderQuiz() {
    let quizHTML = '';
    
    quizQuestions.forEach((q, index) => {
        quizHTML += `
            <div class="quiz-question" data-question="${index}">
                <h3>Question ${index + 1}: ${q.question}</h3>
                <div class="quiz-options">
                    ${q.options.map((option, optIndex) => `
                        <div class="quiz-option" data-question="${index}" data-option="${optIndex}">
                            ${option}
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    });
    
    quizHTML += `
        <button class="submit-quiz" id="submitQuiz">Submit Quiz</button>
    `;
    
    quizBody.innerHTML = quizHTML;
    
    // Add event listeners to options
    document.querySelectorAll('.quiz-option').forEach(option => {
        option.addEventListener('click', selectOption);
    });
    
    // Add event listener to submit button
    document.getElementById('submitQuiz').addEventListener('click', submitQuiz);
}

// Select Option
function selectOption(e) {
    const questionIndex = e.target.getAttribute('data-question');
    
    // Remove selected class from all options in this question
    document.querySelectorAll(`.quiz-option[data-question="${questionIndex}"]`).forEach(opt => {
        opt.classList.remove('selected');
    });
    
    // Add selected class to clicked option
    e.target.classList.add('selected');
}

// Submit Quiz
function submitQuiz() {
    let score = 0;
    let answered = 0;
    
    quizQuestions.forEach((q, index) => {
        const selectedOption = document.querySelector(`.quiz-option[data-question="${index}"].selected`);
        
        if (selectedOption) {
            answered++;
            const selectedIndex = parseInt(selectedOption.getAttribute('data-option'));
            
            // Mark correct/incorrect
            document.querySelectorAll(`.quiz-option[data-question="${index}"]`).forEach((opt, optIndex) => {
                opt.style.pointerEvents = 'none';
                
                if (optIndex === q.correct) {
                    opt.classList.add('correct');
                }
                
                if (selectedIndex === optIndex && selectedIndex !== q.correct) {
                    opt.classList.add('incorrect');
                }
            });
            
            if (selectedIndex === q.correct) {
                score++;
            }
        }
    });
    
    if (answered < quizQuestions.length) {
        alert('Please answer all questions before submitting!');
        return;
    }
    
    // Show result
    const percentage = (score / quizQuestions.length) * 100;
    let resultMessage = '';
    let emoji = '';
    
    if (percentage >= 80) {
        resultMessage = 'Excellent! You have a great understanding of Human Values! 🌟';
        emoji = '🎉';
    } else if (percentage >= 60) {
        resultMessage = 'Good job! Keep learning about Human Values! 👍';
        emoji = '😊';
    } else {
        resultMessage = 'Keep practicing! Human Values are important to learn! 💪';
        emoji = '📚';
    }
    
    const resultHTML = `
        <div class="quiz-result">
            <div style="font-size: 60px; margin-bottom: 10px;">${emoji}</div>
            <h3>Quiz Complete!</h3>
            <div class="score-display">${score}/${quizQuestions.length}</div>
            <p>${resultMessage}</p>
        </div>
    `;
    
    quizBody.innerHTML += resultHTML;
    
    // Disable submit button
    document.getElementById('submitQuiz').disabled = true;
    document.getElementById('submitQuiz').textContent = 'Quiz Completed';
    
    // Add message to chat
    setTimeout(() => {
        closeQuiz();
        addBotMessage(`You scored ${score}/${quizQuestions.length} on the quiz! ${resultMessage}`);
    }, 3000);
}

// Escape HTML
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Close modal on outside click
quizModal.addEventListener('click', (e) => {
    if (e.target === quizModal) {
        closeQuiz();
    }
});

// Initialize the app
init();

// Marathi Learning Platform Data
// Essential phrases with pronunciation and usage notes
const marathiPhrases = [
    {
        id: 1,
        english: "Hello / Good morning",
        marathi: "नमस्कार",
        pronunciation: "Namaskar",
        category: "greetings",
        usage: "Universal greeting used any time of day. Shows respect.",
        difficulty: "beginner"
    },
    {
        id: 2,
        english: "How are you?",
        marathi: "तुम्ही कसे आहात?",
        pronunciation: "Tumhi kase ahaat?",
        category: "greetings",
        usage: "Formal way to ask about someone's well-being.",
        difficulty: "beginner"
    },
    {
        id: 3,
        english: "I am fine, thank you",
        marathi: "मी ठीक आहे, धन्यवाद",
        pronunciation: "Mi thik aahe, dhanyawad",
        category: "greetings",
        usage: "Standard response to 'How are you?'",
        difficulty: "beginner"
    },
    {
        id: 4,
        english: "What is your name?",
        marathi: "तुमचे नाव काय आहे?",
        pronunciation: "Tumche naav kaay aahe?",
        category: "introduction",
        usage: "Polite way to ask someone's name.",
        difficulty: "beginner"
    },
    {
        id: 5,
        english: "My name is...",
        marathi: "माझे नाव... आहे",
        pronunciation: "Majhe naav... aahe",
        category: "introduction",
        usage: "Use this to introduce yourself.",
        difficulty: "beginner"
    },
    {
        id: 6,
        english: "Please",
        marathi: "कृपया",
        pronunciation: "Kripaya",
        category: "courtesy",
        usage: "Used to make polite requests.",
        difficulty: "beginner"
    },
    {
        id: 7,
        english: "Thank you",
        marathi: "धन्यवाद",
        pronunciation: "Dhanyawad",
        category: "courtesy",
        usage: "Express gratitude in any situation.",
        difficulty: "beginner"
    },
    {
        id: 8,
        english: "Excuse me / Sorry",
        marathi: "माफ करा",
        pronunciation: "Maaf kara",
        category: "courtesy",
        usage: "Used for apologies and getting attention.",
        difficulty: "beginner"
    },
    {
        id: 9,
        english: "Yes",
        marathi: "होय",
        pronunciation: "Hoy",
        category: "basic",
        usage: "Affirmative response.",
        difficulty: "beginner"
    },
    {
        id: 10,
        english: "No",
        marathi: "नाही",
        pronunciation: "Nahi",
        category: "basic",
        usage: "Negative response.",
        difficulty: "beginner"
    }
];

// Quiz questions for different levels
const quizQuestions = [
    {
        id: 1,
        question: "How do you say 'Hello' in Marathi?",
        options: ["धन्यवाद", "नमस्कार", "माफ करा", "होय"],
        correct: 1,
        explanation: "नमस्कार (Namaskar) is the universal greeting in Marathi, used throughout the day.",
        difficulty: "beginner"
    },
    {
        id: 2,
        question: "What does 'धन्यवाद' mean?",
        options: ["Hello", "Thank you", "Sorry", "Goodbye"],
        correct: 1,
        explanation: "धन्यवाद (Dhanyawad) means 'Thank you' and is used to express gratitude.",
        difficulty: "beginner"
    },
    {
        id: 3,
        question: "How do you ask 'What is your name?' in Marathi?",
        options: ["तुम्ही कसे आहात?", "तुमचे नाव काय आहे?", "माझे नाव... आहे", "कृपया"],
        correct: 1,
        explanation: "तुमचे नाव काय आहे? (Tumche naav kaay aahe?) is the polite way to ask someone's name.",
        difficulty: "beginner"
    },
    {
        id: 4,
        question: "Which festival is most important in Maharashtra?",
        options: ["Diwali", "Holi", "Ganesh Chaturthi", "Eid"],
        correct: 2,
        explanation: "Ganesh Chaturthi (गणेश चतुर्थी) is Maharashtra's most beloved festival, celebrating Lord Ganesha.",
        difficulty: "intermediate"
    },
    {
        id: 5,
        question: "What is the Marathi word for 'Please'?",
        options: ["कृपया", "धन्यवाद", "माफ करा", "नमस्कार"],
        correct: 0,
        explanation: "कृपया (Kripaya) means 'Please' and is used for polite requests.",
        difficulty: "beginner"
    }
];

// Role-play scenarios
const rolePlayScenarios = {
    shopping: {
        title: "Shopping at the Market",
        description: "Practice buying vegetables at a local market",
        dialogues: [
            {
                speaker: "You",
                marathi: "नमस्कार! टोमॅटोचा भाव काय आहे?",
                english: "Hello! What's the price of tomatoes?",
                pronunciation: "Namaskar! Tomato-cha bhaav kaay aahe?"
            },
            {
                speaker: "Vendor",
                marathi: "टोमॅटो ४० रुपये किलो आहेत.",
                english: "Tomatoes are 40 rupees per kilo.",
                pronunciation: "Tomato chaalis rupaye kilo aaheat."
            },
            {
                speaker: "You",
                marathi: "दोन किलो द्या.",
                english: "Give me two kilos.",
                pronunciation: "Don kilo dya."
            }
        ],
        choices: [
            { text: "Ask for discount", marathi: "काही कमी करा", correct: true },
            { text: "Just pay", marathi: "ठीक आहे", correct: true },
            { text: "Walk away", marathi: "पाहिजे नाही", correct: false }
        ]
    },
    travel: {
        title: "Asking for Directions",
        description: "Navigate the streets of Maharashtra",
        dialogues: [
            {
                speaker: "You",
                marathi: "माफ करा, रेल्वे स्टेशन कुठे आहे?",
                english: "Excuse me, where is the railway station?",
                pronunciation: "Maaf kara, railway station kuthe aahe?"
            },
            {
                speaker: "Local",
                marathi: "सरळ जा, नंतर उजवीकडे वळा.",
                english: "Go straight, then turn right.",
                pronunciation: "Saral ja, nantar ujvikade vala."
            }
        ],
        choices: [
            { text: "Thank them", marathi: "धन्यवाद", correct: true },
            { text: "Ask again", marathi: "समजले नाही", correct: true },
            { text: "Walk away silently", marathi: "", correct: false }
        ]
    },
    restaurant: {
        title: "Ordering Food",
        description: "Order traditional Maharashtrian cuisine",
        dialogues: [
            {
                speaker: "Waiter",
                marathi: "काय हवे आहे?",
                english: "What would you like?",
                pronunciation: "Kaay have aahe?"
            },
            {
                speaker: "You",
                marathi: "एक वडा पाव आणि चहा द्या.",
                english: "Give me one vada pav and tea.",
                pronunciation: "Ek vada pav aani chaha dya."
            }
        ],
        choices: [
            { text: "Order more", marathi: "आणखी काही", correct: true },
            { text: "That's all", marathi: "बस एवढेच", correct: true },
            { text: "Change order", marathi: "दुसरे काही", correct: true }
        ]
    },
    festival: {
        title: "Festival Celebration",
        description: "Join Ganpati festival conversations",
        dialogues: [
            {
                speaker: "Neighbor",
                marathi: "गणपती बाप्पा मोरया!",
                english: "Hail Lord Ganesha!",
                pronunciation: "Ganpati Bappa Morya!"
            },
            {
                speaker: "You",
                marathi: "मंगलमूर्ती मोरया!",
                english: "Blessed deity Morya!",
                pronunciation: "Mangalmurti Morya!"
            }
        ],
        choices: [
            { text: "Join celebration", marathi: "आम्हीही येऊ", correct: true },
            { text: "Offer help", marathi: "काही मदत करू?", correct: true },
            { text: "Just watch", marathi: "आम्ही पाहतो", correct: true }
        ]
    }
};

// Cultural information
const culturalInfo = {
    festivals: [
        {
            name: "Ganesh Chaturthi",
            marathi: "गणेश चतुर्थी",
            description: "11-day festival celebrating Lord Ganesha, the remover of obstacles",
            significance: "Most important festival in Maharashtra",
            traditions: ["Installing Ganesha idols", "Community celebrations", "Immersion processions"]
        },
        {
            name: "Gudi Padwa",
            marathi: "गुढी पाडवा",
            description: "Marathi New Year celebrating the arrival of spring",
            significance: "Traditional new year of Maharashtra",
            traditions: ["Raising the Gudi flag", "Wearing new clothes", "Eating neem leaves"]
        },
        {
            name: "Navratri",
            marathi: "नवरात्री",
            description: "Nine nights of dance and devotion to Goddess Durga",
            significance: "Celebration of divine feminine power",
            traditions: ["Garba dancing", "Fasting", "Community gatherings"]
        }
    ],
    food: [
        {
            name: "Vada Pav",
            marathi: "वडा पाव",
            description: "Spicy potato fritter in bread bun - Mumbai's signature snack",
            ingredients: ["Potato", "Gram flour", "Bread", "Chutney"]
        },
        {
            name: "Puran Poli",
            marathi: "पुरण पोळी",
            description: "Sweet flatbread stuffed with jaggery and split gram",
            occasions: ["Festivals", "Special occasions", "Religious ceremonies"]
        },
        {
            name: "Bhel Puri",
            marathi: "भेळ पुरी",
            description: "Crunchy puffed rice mixed with chutneys and vegetables",
            origin: "Mumbai street food favorite"
        }
    ],
    etiquette: [
        "Always greet elders with 'Namaskar' and folded hands",
        "Remove shoes before entering homes and temples",
        "Use both hands when giving or receiving items",
        "Address people with 'ji' suffix for respect",
        "Family relationships are central to Marathi culture",
        "Touching elders' feet is a sign of respect",
        "Offer food to guests - 'Atithi Devo Bhava' (Guest is God)"
    ]
};

// Progress tracking data structure
const userProgress = {
    currentStreak: 0,
    totalPoints: 0,
    completedPhrases: [],
    completedQuizzes: [],
    completedRolePlays: [],
    badges: [],
    level: 'beginner',
    totalSessionTime: 0,
    lastLoginDate: null,
    achievements: {
        'first-steps': { earned: false, name: 'First Steps', emoji: '👶' },
        'quiz-master': { earned: false, name: 'Quiz Master', emoji: '🧠' },
        'culture-explorer': { earned: false, name: 'Culture Explorer', emoji: '🏛' },
        'conversation-starter': { earned: false, name: 'Conversation Starter', emoji: '💬' },
        'festival-friend': { earned: false, name: 'Festival Friend', emoji: '🎭' },
        'week-warrior': { earned: false, name: 'Week Warrior', emoji: '🔥' },
        'phrase-master': { earned: false, name: 'Phrase Master', emoji: '📚' },
        'perfect-score': { earned: false, name: 'Perfect Score', emoji: '⭐' }
    }
};

// Audio pronunciation data (would be replaced with actual audio files in production)
const audioPronunciation = {
    "नमस्कार": "/audio/namaskar.mp3",
    "धन्यवाद": "/audio/dhanyawad.mp3",
    "तुम्ही कसे आहात?": "/audio/tumhi-kase-ahaat.mp3",
    "माझे नाव": "/audio/majhe-naav.mp3",
    "कृपया": "/audio/kripaya.mp3",
    "माफ करा": "/audio/maaf-kara.mp3",
    "होय": "/audio/hoy.mp3",
    "नाही": "/audio/nahi.mp3"
};

// Learning recommendations based on progress
const learningRecommendations = {
    beginner: [
        "Start with basic greetings and courtesy words",
        "Practice pronunciation with audio guides",
        "Learn numbers 1-10 in Marathi",
        "Try simple shopping scenarios"
    ],
    intermediate: [
        "Expand vocabulary with family relationships",
        "Practice restaurant ordering scenarios",
        "Learn about major Marathi festivals",
        "Try complex conversation role-plays"
    ],
    advanced: [
        "Engage in cultural discussions",
        "Practice formal and informal speech",
        "Learn regional variations",
        "Help other learners in community"
    ]
};

// Community events and activities
const communityEvents = [
    {
        id: 1,
        title: "Virtual Ganpati Festival Celebration",
        description: "Join us for traditional songs, stories, and cultural activities",
        date: "Tomorrow at 7 PM IST",
        type: "cultural",
        participants: 45,
        icon: "🎭"
    },
    {
        id: 2,
        title: "Beginner's Story Time",
        description: "Listen to simple Marathi stories with translations",
        date: "Friday at 6 PM IST",
        type: "learning",
        participants: 23,
        icon: "📚"
    },
    {
        id: 3,
        title: "Cooking Class in Marathi",
        description: "Learn to cook traditional dishes while practicing language",
        date: "Sunday at 5 PM IST",
        type: "interactive",
        participants: 18,
        icon: "🍳"
    },
    {
        id: 4,
        title: "Pronunciation Workshop",
        description: "Master difficult Marathi sounds with native speakers",
        date: "Monday at 8 PM IST",
        type: "learning",
        participants: 31,
        icon: "🎤"
    }
];

// Export all data for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        marathiPhrases,
        quizQuestions,
        rolePlayScenarios,
        culturalInfo,
        userProgress,
        audioPronunciation,
        learningRecommendations,
        communityEvents
    };
}
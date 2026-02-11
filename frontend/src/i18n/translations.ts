export interface Translations {
    // Labels
    fullName: string;
    age: string;
    gender: string;
    dob: string;
    location: string;
    height: string;
    weight: string;
    medicalHistory: string;
    knownConditions: string;
    currentMedications: string;
    symptomsComplaint: string;
    pregnancyQuestion: string;

    // Placeholders
    fullNamePlaceholder: string;
    agePlaceholder: string;
    locationPlaceholder: string;
    heightPlaceholder: string;
    weightPlaceholder: string;
    conditionsPlaceholder: string;
    medicationsPlaceholder: string;
    symptomsPlaceholder: string;

    // Gender options
    male: string;
    female: string;
    other: string;

    // Buttons & UI
    textInput: string;
    voiceInput: string;
    submitIntake: string;
    processing: string;
    uploadAudioFile: string;
    tapToSpeak: string;
    listening: string;
    tapToStop: string;
    recordAgain: string;
    tapMicHint: string;
    or: string;

    // Doctor Dashboard
    doctorDashboard: string;
    totalIntakes: string;
    urgentCases: string;
    moderateCases: string;
    routineCases: string;
    refresh: string;
    doctorNotes: string;
    saveNotes: string;
    print: string;
    noIntakes: string;
    back: string;
}

const translations: Record<string, Translations> = {
    en: {
        fullName: "Full Name",
        age: "Age",
        gender: "Gender",
        dob: "Date of Birth (Optional)",
        location: "Location",
        height: "Height (Optional)",
        weight: "Weight (Optional)",
        medicalHistory: "Medical History (Optional)",
        knownConditions: "Known Conditions",
        currentMedications: "Current Medications",
        symptomsComplaint: "Symptoms & Complaint",
        pregnancyQuestion: "Are you currently pregnant?",

        fullNamePlaceholder: "Patient's Full Name",
        agePlaceholder: "Age",
        locationPlaceholder: "Village/City",
        heightPlaceholder: "cm",
        weightPlaceholder: "kg",
        conditionsPlaceholder: "Diabetes, Hypertension, etc.",
        medicationsPlaceholder: "List any medicines...",
        symptomsPlaceholder: "Describe symptoms...",

        male: "Male",
        female: "Female",
        other: "Other",

        textInput: "Text Input",
        voiceInput: "Voice Input",
        submitIntake: "Submit Intake",
        processing: "Processing with Agents...",
        uploadAudioFile: "Upload Audio File",
        tapToSpeak: "Tap to Speak",
        listening: "Listening...",
        tapToStop: "Tap the button above to stop recording",
        recordAgain: "Record Again",
        tapMicHint: "Tap the microphone to describe your symptoms",
        or: "OR",

        doctorDashboard: "Doctor Dashboard",
        totalIntakes: "Total Intakes",
        urgentCases: "Urgent",
        moderateCases: "Moderate",
        routineCases: "Routine",
        refresh: "Refresh",
        doctorNotes: "Doctor Notes",
        saveNotes: "Save Notes",
        print: "Print",
        noIntakes: "No intakes found",
        back: "Back",
    },
    hi: {
        fullName: "पूरा नाम",
        age: "उम्र",
        gender: "लिंग",
        dob: "जन्म तिथि (वैकल्पिक)",
        location: "स्थान",
        height: "ऊंचाई (वैकल्पिक)",
        weight: "वजन (वैकल्पिक)",
        medicalHistory: "चिकित्सा इतिहास (वैकल्पिक)",
        knownConditions: "ज्ञात बीमारियां",
        currentMedications: "वर्तमान दवाइयां",
        symptomsComplaint: "लक्षण एवं शिकायत",
        pregnancyQuestion: "क्या आप वर्तमान में गर्भवती हैं?",

        fullNamePlaceholder: "रोगी का पूरा नाम",
        agePlaceholder: "उम्र",
        locationPlaceholder: "गांव/शहर",
        heightPlaceholder: "सेमी",
        weightPlaceholder: "किलो",
        conditionsPlaceholder: "मधुमेह, उच्च रक्तचाप, आदि",
        medicationsPlaceholder: "दवाइयों की सूची...",
        symptomsPlaceholder: "लक्षणों का वर्णन करें...",

        male: "पुरुष",
        female: "महिला",
        other: "अन्य",

        textInput: "टेक्स्ट इनपुट",
        voiceInput: "आवाज इनपुट",
        submitIntake: "जमा करें",
        processing: "एजेंट्स से प्रोसेस हो रहा है...",
        uploadAudioFile: "ऑडियो फ़ाइल अपलोड करें",
        tapToSpeak: "बोलने के लिए टैप करें",
        listening: "सुन रहे हैं...",
        tapToStop: "रिकॉर्डिंग रोकने के लिए ऊपर बटन दबाएं",
        recordAgain: "फिर से रिकॉर्ड करें",
        tapMicHint: "अपने लक्षणों का वर्णन करने के लिए माइक्रोफ़ोन पर टैप करें",
        or: "या",

        doctorDashboard: "डॉक्टर डैशबोर्ड",
        totalIntakes: "कुल इनटेक",
        urgentCases: "तत्काल",
        moderateCases: "मध्यम",
        routineCases: "सामान्य",
        refresh: "रिफ्रेश",
        doctorNotes: "डॉक्टर नोट्स",
        saveNotes: "नोट्स सहेजें",
        print: "प्रिंट",
        noIntakes: "कोई इनटेक नहीं मिला",
        back: "वापस",
    },
    bn: {
        fullName: "পূর্ণ নাম",
        age: "বয়স",
        gender: "লিঙ্গ",
        dob: "জন্ম তারিখ (ঐচ্ছিক)",
        location: "স্থান",
        height: "উচ্চতা (ঐচ্ছিক)",
        weight: "ওজন (ঐচ্ছিক)",
        medicalHistory: "চিকিৎসার ইতিহাস (ঐচ্ছিক)",
        knownConditions: "পরিচিত রোগ",
        currentMedications: "বর্তমান ওষুধ",
        symptomsComplaint: "লক্ষণ ও অভিযোগ",
        pregnancyQuestion: "আপনি কি বর্তমানে গর্ভবতী?",

        fullNamePlaceholder: "রোগীর পূর্ণ নাম",
        agePlaceholder: "বয়স",
        locationPlaceholder: "গ্রাম/শহর",
        heightPlaceholder: "সেমি",
        weightPlaceholder: "কেজি",
        conditionsPlaceholder: "ডায়াবেটিস, উচ্চ রক্তচাপ, ইত্যাদি",
        medicationsPlaceholder: "ওষুধের তালিকা...",
        symptomsPlaceholder: "লক্ষণ বর্ণনা করুন...",

        male: "পুরুষ",
        female: "মহিলা",
        other: "অন্যান্য",

        textInput: "টেক্সট ইনপুট",
        voiceInput: "ভয়েস ইনপুট",
        submitIntake: "জমা দিন",
        processing: "এজেন্ট দিয়ে প্রক্রিয়া হচ্ছে...",
        uploadAudioFile: "অডিও ফাইল আপলোড করুন",
        tapToSpeak: "বলতে ট্যাপ করুন",
        listening: "শুনছি...",
        tapToStop: "রেকর্ড বন্ধ করতে উপরের বোতাম ট্যাপ করুন",
        recordAgain: "আবার রেকর্ড করুন",
        tapMicHint: "আপনার লক্ষণ বর্ণনা করতে মাইক্রোফোন ট্যাপ করুন",
        or: "অথবা",

        doctorDashboard: "ডাক্তার ড্যাশবোর্ড",
        totalIntakes: "মোট ইনটেক",
        urgentCases: "জরুরি",
        moderateCases: "মাঝারি",
        routineCases: "সাধারণ",
        refresh: "রিফ্রেশ",
        doctorNotes: "ডাক্তারের নোট",
        saveNotes: "নোট সংরক্ষণ করুন",
        print: "প্রিন্ট",
        noIntakes: "কোনো ইনটেক পাওয়া যায়নি",
        back: "ফিরে যান",
    },
    ta: {
        fullName: "முழு பெயர்",
        age: "வயது",
        gender: "பாலினம்",
        dob: "பிறந்த தேதி (விருப்பம்)",
        location: "இடம்",
        height: "உயரம் (விருப்பம்)",
        weight: "எடை (விருப்பம்)",
        medicalHistory: "மருத்துவ வரலாறு (விருப்பம்)",
        knownConditions: "அறியப்பட்ட நிலைகள்",
        currentMedications: "தற்போதைய மருந்துகள்",
        symptomsComplaint: "அறிகுறிகள் & புகார்",
        pregnancyQuestion: "நீங்கள் தற்போது கர்ப்பமாக இருக்கிறீர்களா?",

        fullNamePlaceholder: "நோயாளியின் முழு பெயர்",
        agePlaceholder: "வயது",
        locationPlaceholder: "கிராமம்/நகரம்",
        heightPlaceholder: "செமீ",
        weightPlaceholder: "கிலோ",
        conditionsPlaceholder: "நீரிழிவு, உயர் இரத்த அழுத்தம், போன்றவை",
        medicationsPlaceholder: "மருந்துகளின் பட்டியல்...",
        symptomsPlaceholder: "அறிகுறிகளை விவரிக்கவும்...",

        male: "ஆண்",
        female: "பெண்",
        other: "பிற",

        textInput: "உரை உள்ளீடு",
        voiceInput: "குரல் உள்ளீடு",
        submitIntake: "சமர்ப்பிக்கவும்",
        processing: "செயலாக்கம் நடைபெறுகிறது...",
        uploadAudioFile: "ஆடியோ பதிவேற்றவும்",
        tapToSpeak: "பேச தட்டவும்",
        listening: "கேட்கிறது...",
        tapToStop: "பதிவை நிறுத்த மேலே உள்ள பொத்தானைத் தட்டவும்",
        recordAgain: "மீண்டும் பதிவு செய்",
        tapMicHint: "உங்கள் அறிகுறிகளை விவரிக்க மைக்ரோஃபோனைத் தட்டவும்",
        or: "அல்லது",

        doctorDashboard: "மருத்துவர் டாஷ்போர்டு",
        totalIntakes: "மொத்த இன்டேக்",
        urgentCases: "அவசரம்",
        moderateCases: "மிதமான",
        routineCases: "வழக்கமான",
        refresh: "புதுப்பிக்க",
        doctorNotes: "மருத்துவர் குறிப்புகள்",
        saveNotes: "குறிப்புகளை சேமிக்கவும்",
        print: "அச்சிடு",
        noIntakes: "இன்டேக் இல்லை",
        back: "மீண்டும்",
    },
    te: {
        fullName: "పూర్తి పేరు",
        age: "వయసు",
        gender: "లింగం",
        dob: "పుట్టిన తేదీ (ఐచ్ఛికం)",
        location: "ప్రదేశం",
        height: "ఎత్తు (ఐచ్ఛికం)",
        weight: "బరువు (ఐచ్ఛికం)",
        medicalHistory: "వైద్య చరిత్ర (ఐచ్ఛికం)",
        knownConditions: "తెలిసిన వ్యాధులు",
        currentMedications: "ప్రస్తుత మందులు",
        symptomsComplaint: "లక్షణాలు & ఫిర్యాదు",
        pregnancyQuestion: "మీరు ప్రస్తుతం గర్భవతిగా ఉన్నారా?",

        fullNamePlaceholder: "రోగి పూర్తి పేరు",
        agePlaceholder: "వయసు",
        locationPlaceholder: "గ్రామం/నగరం",
        heightPlaceholder: "సెం.మీ",
        weightPlaceholder: "కిలో",
        conditionsPlaceholder: "మధుమేహం, అధిక రక్తపోటు, మొదలైనవి",
        medicationsPlaceholder: "మందుల జాబితా...",
        symptomsPlaceholder: "లక్షణాలను వివరించండి...",

        male: "పురుషుడు",
        female: "స్త్రీ",
        other: "ఇతరం",

        textInput: "టెక్స్ట్ ఇన్‌పుట్",
        voiceInput: "వాయిస్ ఇన్‌పుట్",
        submitIntake: "సమర్పించండి",
        processing: "ఏజెంట్లతో ప్రాసెస్ అవుతోంది...",
        uploadAudioFile: "ఆడియో ఫైల్ అప్‌లోడ్ చేయండి",
        tapToSpeak: "మాట్లాడటానికి ట్యాప్ చేయండి",
        listening: "వింటోంది...",
        tapToStop: "రికార్డింగ్ ఆపడానికి పై బటన్ ట్యాప్ చేయండి",
        recordAgain: "మళ్ళీ రికార్డ్ చేయండి",
        tapMicHint: "మీ లక్షణాలను వివరించడానికి మైక్రోఫోన్‌ను ట్యాప్ చేయండి",
        or: "లేదా",

        doctorDashboard: "డాక్టర్ డాష్‌బోర్డ్",
        totalIntakes: "మొత్తం ఇంటేక్‌లు",
        urgentCases: "అత్యవసరం",
        moderateCases: "మధ్యస్థం",
        routineCases: "సాధారణ",
        refresh: "రిఫ్రెష్",
        doctorNotes: "డాక్టర్ నోట్స్",
        saveNotes: "నోట్స్ సేవ్ చేయండి",
        print: "ప్రింట్",
        noIntakes: "ఇంటేక్‌లు కనుగొనబడలేదు",
        back: "వెనుకకు",
    },
    mr: {
        fullName: "पूर्ण नाव",
        age: "वय",
        gender: "लिंग",
        dob: "जन्मतारीख (पर्यायी)",
        location: "ठिकाण",
        height: "उंची (पर्यायी)",
        weight: "वजन (पर्यायी)",
        medicalHistory: "वैद्यकीय इतिहास (पर्यायी)",
        knownConditions: "ज्ञात आजार",
        currentMedications: "सध्याची औषधे",
        symptomsComplaint: "लक्षणे आणि तक्रार",
        pregnancyQuestion: "तुम्ही सध्या गर्भवती आहात का?",

        fullNamePlaceholder: "रुग्णाचे पूर्ण नाव",
        agePlaceholder: "वय",
        locationPlaceholder: "गाव/शहर",
        heightPlaceholder: "सेमी",
        weightPlaceholder: "किलो",
        conditionsPlaceholder: "मधुमेह, उच्च रक्तदाब, इ.",
        medicationsPlaceholder: "औषधांची यादी...",
        symptomsPlaceholder: "लक्षणांचे वर्णन करा...",

        male: "पुरुष",
        female: "स्त्री",
        other: "इतर",

        textInput: "मजकूर इनपुट",
        voiceInput: "आवाज इनपुट",
        submitIntake: "सबमिट करा",
        processing: "एजंट्सद्वारे प्रक्रिया सुरू...",
        uploadAudioFile: "ऑडिओ फाइल अपलोड करा",
        tapToSpeak: "बोलण्यासाठी टॅप करा",
        listening: "ऐकत आहे...",
        tapToStop: "रेकॉर्डिंग थांबवण्यासाठी वरील बटण दाबा",
        recordAgain: "पुन्हा रेकॉर्ड करा",
        tapMicHint: "तुमच्या लक्षणांचे वर्णन करण्यासाठी मायक्रोफोन टॅप करा",
        or: "किंवा",

        doctorDashboard: "डॉक्टर डॅशबोर्ड",
        totalIntakes: "एकूण इनटेक",
        urgentCases: "तातडीचे",
        moderateCases: "मध्यम",
        routineCases: "नियमित",
        refresh: "रिफ्रेश",
        doctorNotes: "डॉक्टर नोट्स",
        saveNotes: "नोट्स जतन करा",
        print: "प्रिंट",
        noIntakes: "कोणताही इनटेक सापडला नाही",
        back: "मागे",
    },
};

export const getTranslations = (lang: string): Translations => {
    return translations[lang] || translations.en;
};

export default translations;

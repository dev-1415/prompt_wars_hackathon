// ---------------------------------------------------------------------------
// State
// ---------------------------------------------------------------------------
const state = {
  language: "en",
  city: "",
  weatherData: null,
  dashboardData: null,
  chatHistory: [],
  preparednessPhases: {},
};

// ---------------------------------------------------------------------------
// i18n
// ---------------------------------------------------------------------------
const i18n = {
  en: {
    appTitle: "VarshaGuard",
    appTagline: "Monsoon Preparedness & Citizen Safety",
    locationPlaceholder: "Search for a city\u2026",
    getUpdates: "Get Updates",
    landingTitle: "Stay Prepared. Stay Safe.",
    landingSubtitle: "Enter your city to get personalised monsoon preparedness updates, real-time weather alerts, and AI-powered safety recommendations.",
    featureWeather: "Live Weather",
    featureChecklist: "Smart Checklists",
    featureSafety: "Safety Alerts",
    featureMultilingual: "Multilingual",
    loading: "Analysing weather and generating your preparedness plan\u2026",
    weatherTitle: "Current Weather",
    forecastTitle: "7-Day Forecast",
    planTitle: "Preparedness Plan",
    before: "Before",
    during: "During",
    after: "After",
    checklistTitle: "Emergency Checklist",
    travelTitle: "Travel Advisory",
    safetyTitle: "Safety Tips",
    chatTitle: "VarshaGuard AI",
    chatOnline: "Online",
    chatWelcome: "Hello! I\u2019m your VarshaGuard AI assistant. Ask me anything about weather safety, emergency planning, or travel advisories during monsoon season.",
    chatPlaceholder: "Ask about monsoon safety\u2026",
    clearChat: "Clear chat",
    safe: "Safe",
    caution: "Caution",
    avoid: "Avoid Travel",
    humidity: "Humidity",
    wind: "Wind",
    rain: "Rain",
    feelsLike: "Feels Like",
    tabCity: "City Dashboard",
    tabRoute: "Route Planner",
    routeTitle: "Route Preparedness",
    routeDesc: "Plan your monsoon travel \u2014 get weather, road safety, and preparedness info for your route.",
    routeFrom: "From",
    routeTo: "To",
    routeFromPlaceholder: "Starting point\u2026",
    routeToPlaceholder: "Destination\u2026",
    routeAnalyse: "Analyse Route",
    routeLoading: "Analysing route conditions\u2026",
    modeDriving: "Driving",
    modeTransit: "Transit",
    modeWalking: "Walking",
    modeBicycling: "Two Wheeler",
  },
  hi: {
    appTitle: "VarshaGuard",
    appTagline: "\u092e\u0949\u0928\u0938\u0942\u0928 \u0924\u0948\u092f\u093e\u0930\u0940 \u0914\u0930 \u0928\u093e\u0917\u0930\u093f\u0915 \u0938\u0941\u0930\u0915\u094d\u0937\u093e",
    locationPlaceholder: "\u0936\u0939\u0930 \u0916\u094b\u091c\u0947\u0902\u2026",
    getUpdates: "\u0905\u092a\u0921\u0947\u091f \u092a\u093e\u090f\u0902",
    landingTitle: "\u0924\u0948\u092f\u093e\u0930 \u0930\u0939\u0947\u0902\u0964 \u0938\u0941\u0930\u0915\u094d\u0937\u093f\u0924 \u0930\u0939\u0947\u0902\u0964",
    landingSubtitle: "\u092e\u0949\u0928\u0938\u0942\u0928 \u0924\u0948\u092f\u093e\u0930\u0940, \u092e\u094c\u0938\u092e \u0905\u0932\u0930\u094d\u091f \u0914\u0930 AI \u0938\u0941\u0930\u0915\u094d\u0937\u093e \u0938\u0941\u091d\u093e\u0935 \u092a\u093e\u0928\u0947 \u0915\u0947 \u0932\u093f\u090f \u0905\u092a\u0928\u093e \u0936\u0939\u0930 \u0926\u0930\u094d\u091c \u0915\u0930\u0947\u0902\u0964",
    featureWeather: "\u0932\u093e\u0907\u0935 \u092e\u094c\u0938\u092e",
    featureChecklist: "\u0938\u094d\u092e\u093e\u0930\u094d\u091f \u091a\u0947\u0915\u0932\u093f\u0938\u094d\u091f",
    featureSafety: "\u0938\u0941\u0930\u0915\u094d\u0937\u093e \u0905\u0932\u0930\u094d\u091f",
    featureMultilingual: "\u092c\u0939\u0941\u092d\u093e\u0937\u0940",
    loading: "\u092e\u094c\u0938\u092e \u0915\u093e \u0935\u093f\u0936\u094d\u0932\u0947\u0937\u0923 \u0915\u0930 \u0930\u0939\u0947 \u0939\u0948\u0902\u2026",
    weatherTitle: "\u0935\u0930\u094d\u0924\u092e\u093e\u0928 \u092e\u094c\u0938\u092e",
    forecastTitle: "7-\u0926\u093f\u0928 \u0915\u093e \u092a\u0942\u0930\u094d\u0935\u093e\u0928\u0941\u092e\u093e\u0928",
    planTitle: "\u0924\u0948\u092f\u093e\u0930\u0940 \u092f\u094b\u091c\u0928\u093e",
    before: "\u092a\u0939\u0932\u0947",
    during: "\u0926\u094c\u0930\u093e\u0928",
    after: "\u092c\u093e\u0926 \u092e\u0947\u0902",
    checklistTitle: "\u0906\u092a\u093e\u0924\u0915\u093e\u0932\u0940\u0928 \u091a\u0947\u0915\u0932\u093f\u0938\u094d\u091f",
    travelTitle: "\u092f\u093e\u0924\u094d\u0930\u093e \u0938\u0932\u093e\u0939",
    safetyTitle: "\u0938\u0941\u0930\u0915\u094d\u0937\u093e \u0938\u0941\u091d\u093e\u0935",
    chatTitle: "VarshaGuard AI",
    chatOnline: "\u0911\u0928\u0932\u093e\u0907\u0928",
    chatWelcome: "\u0928\u092e\u0938\u094d\u0924\u0947! \u092e\u0948\u0902 \u0906\u092a\u0915\u093e VarshaGuard AI \u0938\u0939\u093e\u092f\u0915 \u0939\u0942\u0901\u0964 \u092e\u094c\u0938\u092e \u0938\u0941\u0930\u0915\u094d\u0937\u093e, \u0906\u092a\u093e\u0924\u0915\u093e\u0932\u0940\u0928 \u092f\u094b\u091c\u0928\u093e \u092f\u093e \u092f\u093e\u0924\u094d\u0930\u093e \u0938\u0932\u093e\u0939 \u0915\u0947 \u092c\u093e\u0930\u0947 \u092e\u0947\u0902 \u092a\u0942\u091b\u0947\u0902\u0964",
    chatPlaceholder: "\u092e\u0949\u0928\u0938\u0942\u0928 \u0938\u0941\u0930\u0915\u094d\u0937\u093e \u0915\u0947 \u092c\u093e\u0930\u0947 \u092e\u0947\u0902 \u092a\u0942\u091b\u0947\u0902\u2026",
    clearChat: "\u091a\u0948\u091f \u0938\u093e\u092b\u093c \u0915\u0930\u0947\u0902",
    safe: "\u0938\u0941\u0930\u0915\u094d\u0937\u093f\u0924",
    caution: "\u0938\u093e\u0935\u0927\u093e\u0928\u0940",
    avoid: "\u092f\u093e\u0924\u094d\u0930\u093e \u0928 \u0915\u0930\u0947\u0902",
    humidity: "\u0928\u092e\u0940",
    wind: "\u0939\u0935\u093e",
    rain: "\u092c\u093e\u0930\u093f\u0936",
    feelsLike: "\u092e\u0939\u0938\u0942\u0938",
    tabCity: "\u0936\u0939\u0930 \u0921\u0948\u0936\u092c\u094b\u0930\u094d\u0921",
    tabRoute: "\u0930\u0942\u091f \u092a\u094d\u0932\u093e\u0928\u0930",
    modeDriving: "\u0921\u094d\u0930\u093e\u0907\u0935\u093f\u0902\u0917",
    modeTransit: "\u091f\u094d\u0930\u093e\u0902\u091c\u093f\u091f",
    modeWalking: "\u092a\u0948\u0926\u0932",
    modeBicycling: "\u0926\u094b\u092a\u0939\u093f\u092f\u093e",
  },
  ta: {
    appTitle: "VarshaGuard",
    appTagline: "\u0baa\u0bb0\u0bc1\u0bb5\u0bae\u0bc1\u0bb1\u0bc8 \u0ba4\u0baf\u0bbe\u0bb0\u0bbf\u0baa\u0bcd\u0baa\u0bc1 & \u0baa\u0bbe\u0ba4\u0bc1\u0b95\u0bbe\u0baa\u0bcd\u0baa\u0bc1",
    locationPlaceholder: "\u0ba8\u0b95\u0bb0\u0ba4\u0bcd\u0ba4\u0bc8 \u0ba4\u0bc7\u0b9f\u0bc1\u0b99\u0bcd\u0b95\u0bb3\u0bcd\u2026",
    getUpdates: "\u0baa\u0bc6\u0bb1\u0bc1\u0b99\u0bcd\u0b95\u0bb3\u0bcd",
    landingTitle: "\u0ba4\u0baf\u0bbe\u0bb0\u0bbe\u0b95 \u0b87\u0bb0\u0bc1\u0b99\u0bcd\u0b95\u0bb3\u0bcd. \u0baa\u0bbe\u0ba4\u0bc1\u0b95\u0bbe\u0baa\u0bcd\u0baa\u0bbe\u0b95 \u0b87\u0bb0\u0bc1\u0b99\u0bcd\u0b95\u0bb3\u0bcd.",
    landingSubtitle: "\u0baa\u0bb0\u0bc1\u0bb5\u0bae\u0bc1\u0bb1\u0bc8 \u0ba4\u0baf\u0bbe\u0bb0\u0bbf\u0baa\u0bcd\u0baa\u0bc1, \u0bb5\u0bbe\u0ba9\u0bbf\u0bb2\u0bc8 \u0b8e\u0b9a\u0bcd\u0b9a\u0bb0\u0bbf\u0b95\u0bcd\u0b95\u0bc8 \u0bae\u0bb1\u0bcd\u0bb1\u0bc1\u0bae\u0bcd AI \u0baa\u0bbe\u0ba4\u0bc1\u0b95\u0bbe\u0baa\u0bcd\u0baa\u0bc1 \u0baa\u0bb0\u0bbf\u0ba8\u0bcd\u0ba4\u0bc1\u0bb0\u0bc8\u0b95\u0bb3\u0bcd \u0baa\u0bc6\u0bb1 \u0ba8\u0b95\u0bb0\u0ba4\u0bcd\u0ba4\u0bc8 \u0b89\u0bb3\u0bcd\u0bb3\u0bbf\u0b9f\u0bc1\u0b99\u0bcd\u0b95\u0bb3\u0bcd.",
    featureWeather: "\u0ba8\u0bc7\u0bb0\u0b9f\u0bbf \u0bb5\u0bbe\u0ba9\u0bbf\u0bb2\u0bc8",
    featureChecklist: "\u0b9a\u0bc6\u0b95\u0bcd\u0bb2\u0bbf\u0bb8\u0bcd\u0b9f\u0bcd",
    featureSafety: "\u0baa\u0bbe\u0ba4\u0bc1\u0b95\u0bbe\u0baa\u0bcd\u0baa\u0bc1",
    featureMultilingual: "\u0baa\u0bb2\u0bae\u0bc6\u0bbe\u0bb4\u0bbf",
    loading: "\u0bb5\u0bbe\u0ba9\u0bbf\u0bb2\u0bc8\u0baf\u0bc8 \u0bb5\u0bbf\u0bb6\u0bcd\u0bb2\u0bc7\u0bb7\u0bbf\u0b95\u0bcd\u0b95\u0bbf\u0bb1\u0bcb\u0bae\u0bcd\u2026",
    weatherTitle: "\u0ba8\u0bbf\u0bb2\u0bb5\u0bb0 \u0bb5\u0bbe\u0ba9\u0bbf\u0bb2\u0bc8",
    forecastTitle: "7 \u0ba8\u0bbe\u0bb3\u0bcd \u0bae\u0bc1\u0ba9\u0bcd\u0ba9\u0bb1\u0bbf\u0bb5\u0bbf\u0baa\u0bcd\u0baa\u0bc1",
    planTitle: "\u0ba4\u0baf\u0bbe\u0bb0\u0bbf\u0baa\u0bcd\u0baa\u0bc1 \u0ba4\u0bbf\u0b9f\u0bcd\u0b9f\u0bae\u0bcd",
    before: "\u0bae\u0bc1\u0ba9\u0bcd",
    during: "\u0b87\u0b9f\u0bc8\u0baf\u0bbf\u0bb2\u0bcd",
    after: "\u0baa\u0bbf\u0ba9\u0bcd",
    checklistTitle: "\u0b85\u0bb5\u0b9a\u0bb0 \u0baa\u0b9f\u0bcd\u0b9f\u0bbf\u0baf\u0bb2\u0bcd",
    travelTitle: "\u0baa\u0baf\u0ba3 \u0b85\u0bb1\u0bbf\u0bb5\u0bc1\u0bb0\u0bc8",
    safetyTitle: "\u0baa\u0bbe\u0ba4\u0bc1\u0b95\u0bbe\u0baa\u0bcd\u0baa\u0bc1 \u0b95\u0bc1\u0bb1\u0bbf\u0baa\u0bcd\u0baa\u0bc1\u0b95\u0bb3\u0bcd",
    chatTitle: "VarshaGuard AI",
    chatOnline: "\u0b86\u0ba9\u0bcd\u0bb2\u0bc8\u0ba9\u0bcd",
    chatWelcome: "\u0bb5\u0ba3\u0b95\u0bcd\u0b95\u0bae\u0bcd! \u0ba8\u0bbe\u0ba9\u0bcd \u0b89\u0b99\u0bcd\u0b95\u0bb3\u0bcd VarshaGuard AI \u0b89\u0ba4\u0bb5\u0bbf\u0baf\u0bbe\u0bb3\u0bb0\u0bcd. \u0bb5\u0bbe\u0ba9\u0bbf\u0bb2\u0bc8 \u0baa\u0bbe\u0ba4\u0bc1\u0b95\u0bbe\u0baa\u0bcd\u0baa\u0bc1 \u0baa\u0bb1\u0bcd\u0bb1\u0bbf \u0b95\u0bc7\u0bb3\u0bc1\u0b99\u0bcd\u0b95\u0bb3\u0bcd.",
    chatPlaceholder: "\u0baa\u0bb0\u0bc1\u0bb5\u0bae\u0bc1\u0bb1\u0bc8 \u0baa\u0bbe\u0ba4\u0bc1\u0b95\u0bbe\u0baa\u0bcd\u0baa\u0bc1 \u0baa\u0bb1\u0bcd\u0bb1\u0bbf \u0b95\u0bc7\u0bb3\u0bc1\u0b99\u0bcd\u0b95\u0bb3\u0bcd\u2026",
    clearChat: "\u0b85\u0bb4\u0bbf",
    safe: "\u0baa\u0bbe\u0ba4\u0bc1\u0b95\u0bbe\u0baa\u0bcd\u0baa\u0bbe\u0ba9\u0ba4\u0bc1",
    caution: "\u0b8e\u0b9a\u0bcd\u0b9a\u0bb0\u0bbf\u0b95\u0bcd\u0b95\u0bc8",
    avoid: "\u0baa\u0baf\u0ba3\u0bae\u0bcd \u0bb5\u0bc7\u0ba3\u0bcd\u0b9f\u0bbe\u0bae\u0bcd",
    humidity: "\u0b88\u0bb0\u0baa\u0bcd\u0baa\u0ba4\u0bae\u0bcd",
    wind: "\u0b95\u0bbe\u0bb1\u0bcd\u0bb1\u0bc1",
    rain: "\u0bae\u0bb4\u0bc8",
    feelsLike: "\u0b89\u0ba3\u0bb0\u0bcd\u0bb5\u0bc1",
    tabCity: "\u0ba8\u0b95\u0bb0 \u0b9f\u0bbe\u0bb7\u0bcd\u0baa\u0bcb\u0bb0\u0bcd\u0b9f\u0bcd",
    tabRoute: "\u0baa\u0bbe\u0ba4\u0bc8 \u0ba4\u0bbf\u0b9f\u0bcd\u0b9f\u0bae\u0bcd",
    modeDriving: "\u0bb5\u0bbe\u0b95\u0ba9\u0bae\u0bcd",
    modeTransit: "\u0baa\u0bcb\u0b95\u0bcd\u0b95\u0bc1\u0bb5\u0bb0\u0ba4\u0bcd\u0ba4\u0bc1",
    modeWalking: "\u0ba8\u0b9f\u0baa\u0bcd\u0baa\u0bc1",
    modeBicycling: "\u0b87\u0bb0\u0bc1\u0b9a\u0b95\u0bcd\u0b95\u0bb0",
  },
  te: {
    appTitle: "VarshaGuard",
    appTagline: "\u0c30\u0c41\u0c24\u0c41\u0c2a\u0c35\u0c28\u0c3e\u0c32 \u0c38\u0c3f\u0c26\u0c4d\u0c27\u0c24 & \u0c2a\u0c4c\u0c30 \u0c30\u0c15\u0c4d\u0c37\u0c23",
    locationPlaceholder: "\u0c28\u0c17\u0c30\u0c3e\u0c28\u0c4d\u0c28\u0c3f \u0c35\u0c46\u0c24\u0c15\u0c02\u0c21\u0c3f\u2026",
    getUpdates: "\u0c05\u0c2a\u0c4d\u200c\u0c21\u0c47\u0c1f\u0c4d\u200c\u0c32\u0c41",
    landingTitle: "\u0c38\u0c3f\u0c26\u0c4d\u0c27\u0c02\u0c17\u0c3e \u0c09\u0c02\u0c21\u0c02\u0c21\u0c3f. \u0c38\u0c41\u0c30\u0c15\u0c4d\u0c37\u0c3f\u0c24\u0c02\u0c17\u0c3e \u0c09\u0c02\u0c21\u0c02\u0c21\u0c3f.",
    landingSubtitle: "\u0c30\u0c41\u0c24\u0c41\u0c2a\u0c35\u0c28\u0c3e\u0c32 \u0c38\u0c3f\u0c26\u0c4d\u0c27\u0c24, \u0c35\u0c3e\u0c24\u0c3e\u0c35\u0c30\u0c23 \u0c39\u0c46\u0c1a\u0c4d\u0c1a\u0c30\u0c3f\u0c15\u0c32\u0c41 \u0c2e\u0c30\u0c3f\u0c2f\u0c41 AI \u0c30\u0c15\u0c4d\u0c37\u0c23 \u0c38\u0c42\u0c1a\u0c28\u0c32\u0c41 \u0c2a\u0c4a\u0c02\u0c26\u0c02\u0c21\u0c3f.",
    featureWeather: "\u0c32\u0c48\u0c35\u0c4d \u0c35\u0c3e\u0c24\u0c3e\u0c35\u0c30\u0c23\u0c02",
    featureChecklist: "\u0c1a\u0c46\u0c15\u0c4d\u200c\u0c32\u0c3f\u0c38\u0c4d\u0c1f\u0c4d",
    featureSafety: "\u0c30\u0c15\u0c4d\u0c37\u0c23",
    featureMultilingual: "\u0c2c\u0c39\u0c41\u0c2d\u0c3e\u0c37",
    loading: "\u0c35\u0c3e\u0c24\u0c3e\u0c35\u0c30\u0c23\u0c3e\u0c28\u0c4d\u0c28\u0c3f \u0c35\u0c3f\u0c36\u0c4d\u0c32\u0c47\u0c37\u0c3f\u0c38\u0c4d\u0c24\u0c41\u0c28\u0c4d\u0c28\u0c3e\u0c2e\u0c41\u2026",
    weatherTitle: "\u0c2a\u0c4d\u0c30\u0c38\u0c4d\u0c24\u0c41\u0c24 \u0c35\u0c3e\u0c24\u0c3e\u0c35\u0c30\u0c23\u0c02",
    forecastTitle: "7 \u0c30\u0c4b\u0c1c\u0c41\u0c32 \u0c05\u0c02\u0c1a\u0c28\u0c3e",
    planTitle: "\u0c38\u0c3f\u0c26\u0c4d\u0c27\u0c24\u0c3e \u0c2a\u0c4d\u0c30\u0c23\u0c3e\u0c33\u0c3f\u0c15",
    before: "\u0c2e\u0c41\u0c02\u0c26\u0c41",
    during: "\u0c38\u0c2e\u0c2f\u0c02\u0c32\u0c4b",
    after: "\u0c24\u0c30\u0c4d\u0c35\u0c3e\u0c24",
    checklistTitle: "\u0c05\u0c24\u0c4d\u0c2f\u0c35\u0c38\u0c30 \u0c1a\u0c46\u0c15\u0c4d\u200c\u0c32\u0c3f\u0c38\u0c4d\u0c1f\u0c4d",
    travelTitle: "\u0c2a\u0c4d\u0c30\u0c2f\u0c3e\u0c23 \u0c38\u0c32\u0c39\u0c3e",
    safetyTitle: "\u0c30\u0c15\u0c4d\u0c37\u0c23 \u0c1a\u0c3f\u0c1f\u0c4d\u0c15\u0c3e\u0c32\u0c41",
    chatTitle: "VarshaGuard AI",
    chatOnline: "\u0c06\u0c28\u0c4d\u200c\u0c32\u0c48\u0c28\u0c4d",
    chatWelcome: "\u0c28\u0c2e\u0c38\u0c4d\u0c15\u0c3e\u0c30\u0c02! \u0c28\u0c47\u0c28\u0c41 \u0c2e\u0c40 VarshaGuard AI \u0c38\u0c39\u0c3e\u0c2f\u0c15\u0c41\u0c21\u0c3f\u0c28\u0c3f. \u0c35\u0c3e\u0c24\u0c3e\u0c35\u0c30\u0c23 \u0c30\u0c15\u0c4d\u0c37\u0c23 \u0c17\u0c41\u0c30\u0c3f\u0c02\u0c1a\u0c3f \u0c05\u0c21\u0c17\u0c02\u0c21\u0c3f.",
    chatPlaceholder: "\u0c30\u0c41\u0c24\u0c41\u0c2a\u0c35\u0c28\u0c3e\u0c32 \u0c30\u0c15\u0c4d\u0c37\u0c23 \u0c17\u0c41\u0c30\u0c3f\u0c02\u0c1a\u0c3f \u0c05\u0c21\u0c17\u0c02\u0c21\u0c3f\u2026",
    clearChat: "\u0c1a\u0c3e\u0c1f\u0c4d \u0c15\u0c4d\u0c32\u0c3f\u0c2f\u0c30\u0c4d",
    safe: "\u0c38\u0c41\u0c30\u0c15\u0c4d\u0c37\u0c3f\u0c24\u0c02",
    caution: "\u0c1c\u0c3e\u0c17\u0c4d\u0c30\u0c24\u0c4d\u0c24",
    avoid: "\u0c2a\u0c4d\u0c30\u0c2f\u0c3e\u0c23\u0c02 \u0c1a\u0c47\u0c2f\u0c35\u0c26\u0c4d\u0c26\u0c41",
    humidity: "\u0c24\u0c47\u0c2e",
    wind: "\u0c17\u0c3e\u0c32\u0c3f",
    rain: "\u0c35\u0c30\u0c4d\u0c37\u0c02",
    feelsLike: "\u0c05\u0c28\u0c41\u0c2d\u0c42\u0c24\u0c3f",
    tabCity: "\u0c28\u0c17\u0c30 \u0c21\u0c3e\u0c37\u0c4d\u200c\u0c2c\u0c4b\u0c30\u0c4d\u0c21\u0c4d",
    tabRoute: "\u0c2e\u0c3e\u0c30\u0c4d\u0c17 \u0c2a\u0c4d\u0c32\u0c3e\u0c28\u0c30\u0c4d",
    modeDriving: "\u0c21\u0c4d\u0c30\u0c48\u0c35\u0c3f\u0c02\u0c17\u0c4d",
    modeTransit: "\u0c1f\u0c4d\u0c30\u0c3e\u0c28\u0c4d\u0c38\u0c3f\u0c1f\u0c4d",
    modeWalking: "\u0c28\u0c21\u0c15",
    modeBicycling: "\u0c26\u0c4d\u0c35\u0c3f\u0c1a\u0c15\u0c4d\u0c30",
  },
  mr: {
    appTitle: "VarshaGuard",
    appTagline: "\u092e\u0949\u0928\u094d\u0938\u0942\u0928 \u0924\u092f\u093e\u0930\u0940 \u0906\u0923\u093f \u0928\u093e\u0917\u0930\u093f\u0915 \u0938\u0941\u0930\u0915\u094d\u0937\u093e",
    locationPlaceholder: "\u0936\u0939\u0930 \u0936\u094b\u0927\u093e\u2026",
    getUpdates: "\u0905\u092a\u0921\u0947\u091f\u094d\u0938 \u092e\u093f\u0933\u0935\u093e",
    landingTitle: "\u0924\u092f\u093e\u0930 \u0930\u093e\u0939\u093e. \u0938\u0941\u0930\u0915\u094d\u0937\u093f\u0924 \u0930\u093e\u0939\u093e.",
    landingSubtitle: "\u092e\u0949\u0928\u094d\u0938\u0942\u0928 \u0924\u092f\u093e\u0930\u0940, \u0939\u0935\u093e\u092e\u093e\u0928 \u0907\u0936\u093e\u0930\u0947 \u0906\u0923\u093f AI \u0938\u0941\u0930\u0915\u094d\u0937\u093e \u0936\u093f\u092b\u093e\u0930\u0938\u0940 \u092e\u093f\u0933\u0935\u093e.",
    featureWeather: "\u0932\u093e\u0907\u0935\u094d\u0939 \u0939\u0935\u093e\u092e\u093e\u0928",
    featureChecklist: "\u091a\u0947\u0915\u0932\u093f\u0938\u094d\u091f",
    featureSafety: "\u0938\u0941\u0930\u0915\u094d\u0937\u093e \u0907\u0936\u093e\u0930\u0947",
    featureMultilingual: "\u092c\u0939\u0941\u092d\u093e\u0937\u0940",
    loading: "\u0939\u0935\u093e\u092e\u093e\u0928\u093e\u091a\u0947 \u0935\u093f\u0936\u094d\u0932\u0947\u0937\u0923 \u0915\u0930\u0924 \u0906\u0939\u0947\u2026",
    weatherTitle: "\u0938\u0927\u094d\u092f\u093e\u091a\u0947 \u0939\u0935\u093e\u092e\u093e\u0928",
    forecastTitle: "7 \u0926\u093f\u0935\u0938\u093e\u0902\u091a\u093e \u0905\u0902\u0926\u093e\u091c",
    planTitle: "\u0924\u092f\u093e\u0930\u0940 \u092f\u094b\u091c\u0928\u093e",
    before: "\u0906\u0927\u0940",
    during: "\u0926\u0930\u092e\u094d\u092f\u093e\u0928",
    after: "\u0928\u0902\u0924\u0930",
    checklistTitle: "\u0906\u0923\u0940\u092c\u093e\u0923\u0940 \u091a\u0947\u0915\u0932\u093f\u0938\u094d\u091f",
    travelTitle: "\u092a\u094d\u0930\u0935\u093e\u0938 \u0938\u0932\u094d\u0932\u093e",
    safetyTitle: "\u0938\u0941\u0930\u0915\u094d\u0937\u093e \u0938\u0942\u091a\u0928\u093e",
    chatTitle: "VarshaGuard AI",
    chatOnline: "\u0911\u0928\u0932\u093e\u0907\u0928",
    chatWelcome: "\u0928\u092e\u0938\u094d\u0915\u093e\u0930! \u092e\u0940 \u0924\u0941\u092e\u091a\u093e VarshaGuard AI \u0938\u0939\u093e\u092f\u094d\u092f\u0915 \u0906\u0939\u0947. \u0939\u0935\u093e\u092e\u093e\u0928 \u0938\u0941\u0930\u0915\u094d\u0937\u093e, \u0906\u092a\u0924\u094d\u0915\u093e\u0932\u0940\u0928 \u0928\u093f\u092f\u094b\u091c\u0928 \u0915\u093f\u0902\u0935\u093e \u092a\u094d\u0930\u0935\u093e\u0938 \u0938\u0932\u094d\u0932\u094d\u092f\u093e\u092c\u0926\u094d\u0926\u0932 \u0935\u093f\u091a\u093e\u0930\u093e.",
    chatPlaceholder: "\u092e\u0949\u0928\u094d\u0938\u0942\u0928 \u0938\u0941\u0930\u0915\u094d\u0937\u093e\u092c\u0926\u094d\u0926\u0932 \u0935\u093f\u091a\u093e\u0930\u093e\u2026",
    clearChat: "\u091a\u0945\u091f \u0938\u093e\u092b \u0915\u0930\u093e",
    safe: "\u0938\u0941\u0930\u0915\u094d\u0937\u093f\u0924",
    caution: "\u0938\u093e\u0935\u0927\u093e\u0928\u0924\u093e",
    avoid: "\u092a\u094d\u0930\u0935\u093e\u0938 \u0915\u0930\u0942 \u0928\u0915\u093e",
    humidity: "\u0906\u0930\u094d\u0926\u094d\u0930\u0924\u093e",
    wind: "\u0935\u093e\u0930\u093e",
    rain: "\u092a\u093e\u090a\u0938",
    feelsLike: "\u091c\u093e\u0923\u0935\u0924\u0947",
    tabCity: "\u0936\u0939\u0930 \u0921\u0945\u0936\u092c\u094b\u0930\u094d\u0921",
    tabRoute: "\u0930\u0942\u091f \u092a\u094d\u0932\u0945\u0928\u0930",
    modeDriving: "\u0921\u094d\u0930\u093e\u092f\u0935\u094d\u0939\u093f\u0902\u0917",
    modeTransit: "\u091f\u094d\u0930\u093e\u0928\u094d\u091d\u093f\u091f",
    modeWalking: "\u091a\u093e\u0932\u0923\u0947",
    modeBicycling: "\u0926\u0941\u091a\u093e\u0915\u0940",
  },
};

// ---------------------------------------------------------------------------
// WMO weather codes
// ---------------------------------------------------------------------------
const WMO = {
  0:  { desc: "Clear sky",        icon: "\u2600\ufe0f" },
  1:  { desc: "Mainly clear",     icon: "\ud83c\udf24\ufe0f" },
  2:  { desc: "Partly cloudy",    icon: "\u26c5" },
  3:  { desc: "Overcast",         icon: "\u2601\ufe0f" },
  45: { desc: "Fog",              icon: "\ud83c\udf2b\ufe0f" },
  48: { desc: "Rime fog",         icon: "\ud83c\udf2b\ufe0f" },
  51: { desc: "Light drizzle",    icon: "\ud83c\udf26\ufe0f" },
  53: { desc: "Moderate drizzle", icon: "\ud83c\udf26\ufe0f" },
  55: { desc: "Dense drizzle",    icon: "\ud83c\udf27\ufe0f" },
  56: { desc: "Freezing drizzle", icon: "\ud83c\udf28\ufe0f" },
  57: { desc: "Heavy freezing drizzle", icon: "\ud83c\udf28\ufe0f" },
  61: { desc: "Slight rain",      icon: "\ud83c\udf27\ufe0f" },
  63: { desc: "Moderate rain",    icon: "\ud83c\udf27\ufe0f" },
  65: { desc: "Heavy rain",       icon: "\ud83c\udf27\ufe0f" },
  66: { desc: "Freezing rain",    icon: "\ud83c\udf28\ufe0f" },
  67: { desc: "Heavy freezing rain", icon: "\ud83c\udf28\ufe0f" },
  71: { desc: "Slight snow",      icon: "\ud83c\udf28\ufe0f" },
  73: { desc: "Moderate snow",    icon: "\ud83c\udf28\ufe0f" },
  75: { desc: "Heavy snow",       icon: "\u2744\ufe0f" },
  77: { desc: "Snow grains",      icon: "\u2744\ufe0f" },
  80: { desc: "Rain showers",     icon: "\ud83c\udf26\ufe0f" },
  81: { desc: "Moderate showers", icon: "\ud83c\udf27\ufe0f" },
  82: { desc: "Violent showers",  icon: "\u26c8\ufe0f" },
  85: { desc: "Snow showers",     icon: "\ud83c\udf28\ufe0f" },
  86: { desc: "Heavy snow showers", icon: "\ud83c\udf28\ufe0f" },
  95: { desc: "Thunderstorm",     icon: "\u26c8\ufe0f" },
  96: { desc: "Thunderstorm + hail", icon: "\u26c8\ufe0f" },
  99: { desc: "Severe thunderstorm", icon: "\u26c8\ufe0f" },
};

function wmo(code) {
  return WMO[code] || { desc: "Unknown", icon: "\ud83c\udf25\ufe0f" };
}

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

// ---------------------------------------------------------------------------
// DOM refs
// ---------------------------------------------------------------------------
const $ = (s) => document.querySelector(s);
const $$ = (s) => document.querySelectorAll(s);

const cityInput       = $("#cityInput");
const cityInputAlt    = $("#cityInputAlt");
const getUpdatesBtn   = $("#getUpdatesBtn");
const getUpdatesBtnAlt = $("#getUpdatesBtnAlt");
const langSelect      = $("#langSelect");
const cityLanding     = $("#cityLanding");
const dashboardLoader = $("#dashboardLoader");
const dashboardCards  = $("#dashboardCards");
const alertBanner     = $("#alertBanner");
const alertMessage    = $("#alertMessage");
const weatherMain     = $("#weatherMain");
const weatherDetails  = $("#weatherDetails");
const weatherSummary  = $("#weatherSummary");
const forecastGrid    = $("#forecastGrid");
const planList        = $("#planList");
const checklist       = $("#checklist");
const travelStatus    = $("#travelStatus");
const travelMessage   = $("#travelMessage");
const travelTips      = $("#travelTips");
const safetyList      = $("#safetyList");
const chatMessages    = $("#chatMessages");
const chatForm        = $("#chatForm");
const chatInput       = $("#chatInput");
const chatSendBtn     = $("#chatSendBtn");
const clearChatBtn    = $("#clearChatBtn");

// ---------------------------------------------------------------------------
// i18n application
// ---------------------------------------------------------------------------
function applyI18n(lang) {
  const t = i18n[lang] || i18n.en;
  $$("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (t[key]) el.textContent = t[key];
  });
  $$("[data-i18n-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (t[key]) el.placeholder = t[key];
  });
  $$("[data-i18n-title]").forEach((el) => {
    const key = el.getAttribute("data-i18n-title");
    if (t[key]) el.title = t[key];
  });
}

// ---------------------------------------------------------------------------
// Tab switching (City / Route)
// ---------------------------------------------------------------------------
const tabCity   = $("#tabCity");
const tabRoute  = $("#tabRoute");
const panelCity = $("#panelCity");
const panelRoute = $("#panelRoute");

function switchMode(mode) {
  const isCity = mode === "city";
  tabCity.classList.toggle("active", isCity);
  tabRoute.classList.toggle("active", !isCity);
  panelCity.classList.toggle("hidden", !isCity);
  panelRoute.classList.toggle("hidden", isCity);
}

tabCity.addEventListener("click", () => switchMode("city"));
tabRoute.addEventListener("click", () => switchMode("route"));

// ---------------------------------------------------------------------------
// Dashboard
// ---------------------------------------------------------------------------
function showDashboard(data) {
  const { weather, location, dashboard } = data;
  const t = i18n[state.language] || i18n.en;

  if (dashboard.alert_level && dashboard.alert_level !== "low") {
    alertBanner.className = `alert-banner ${dashboard.alert_level}`;
    alertMessage.textContent = dashboard.alert_message || "";
    alertBanner.classList.remove("hidden");
  } else {
    alertBanner.classList.add("hidden");
  }

  const cur = weather.current;
  const w = wmo(cur.weather_code);
  weatherMain.innerHTML = `
    <span class="w-icon">${w.icon}</span>
    <div>
      <div class="w-temp">${Math.round(cur.temperature_2m)}\u00b0C</div>
      <div class="w-label">${w.desc} \u00b7 ${location.name}, ${location.country}</div>
    </div>`;

  weatherDetails.innerHTML = `
    <div class="w-stat"><div class="w-stat-label">${t.feelsLike}</div><div class="w-stat-value">${Math.round(cur.apparent_temperature)}\u00b0C</div></div>
    <div class="w-stat"><div class="w-stat-label">${t.humidity}</div><div class="w-stat-value">${cur.relative_humidity_2m}%</div></div>
    <div class="w-stat"><div class="w-stat-label">${t.wind}</div><div class="w-stat-value">${cur.wind_speed_10m} km/h</div></div>
    <div class="w-stat"><div class="w-stat-label">${t.rain}</div><div class="w-stat-value">${cur.rain ?? cur.precipitation ?? 0} mm</div></div>`;

  weatherSummary.textContent = dashboard.weather_summary || "";

  const daily = weather.daily;
  forecastGrid.innerHTML = "";
  for (let i = 0; i < (daily.time || []).length; i++) {
    const d = new Date(daily.time[i]);
    const fw = wmo(daily.weather_code[i]);
    forecastGrid.innerHTML += `
      <div class="fc-day">
        <div class="fc-day-name">${DAYS[d.getDay()]}</div>
        <div class="fc-day-icon">${fw.icon}</div>
        <div class="fc-day-temp">${Math.round(daily.temperature_2m_max[i])}\u00b0 / ${Math.round(daily.temperature_2m_min[i])}\u00b0</div>
        <div class="fc-day-rain">${daily.precipitation_probability_max?.[i] ?? 0}%</div>
      </div>`;
  }

  state.preparednessPhases = dashboard.preparedness_plan || {};
  renderPlanPhase("before");

  checklist.innerHTML = "";
  (dashboard.emergency_checklist || []).forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    li.addEventListener("click", () => li.classList.toggle("checked"));
    checklist.appendChild(li);
  });

  const ts = dashboard.travel_advisory || {};
  travelStatus.className = `travel-badge ${ts.status || "safe"}`;
  travelStatus.textContent = t[ts.status] || ts.status || "Safe";
  travelMessage.textContent = ts.message || "";
  travelTips.innerHTML = "";
  (ts.recommendations || []).forEach((tip) => {
    const li = document.createElement("li");
    li.textContent = tip;
    travelTips.appendChild(li);
  });

  safetyList.innerHTML = "";
  (dashboard.safety_tips || []).forEach((tip) => {
    const li = document.createElement("li");
    li.textContent = tip;
    safetyList.appendChild(li);
  });

  cityLanding.classList.add("hidden");
  dashboardLoader.classList.add("hidden");
  dashboardCards.classList.remove("hidden");

  if (cityInputAlt) cityInputAlt.value = state.city;
}

function renderPlanPhase(phase) {
  const items = (state.preparednessPhases || {})[phase] || [];
  planList.innerHTML = "";
  items.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    planList.appendChild(li);
  });
  $$(".tab").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.phase === phase);
  });
}

// ---------------------------------------------------------------------------
// Chat
// ---------------------------------------------------------------------------
function addChatBubble(role, text, blocked = false) {
  const div = document.createElement("div");
  const cls = role === "user" ? "bubble--user" : "bubble--ai";
  div.className = `bubble ${cls}${blocked ? " bubble--blocked" : ""}`;
  div.innerHTML = formatMarkdown(text);
  chatMessages.appendChild(div);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function addTypingIndicator() {
  const div = document.createElement("div");
  div.className = "bubble bubble--typing";
  div.id = "typingIndicator";
  div.innerHTML = "<span></span><span></span><span></span>";
  chatMessages.appendChild(div);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function removeTypingIndicator() {
  const el = $("#typingIndicator");
  if (el) el.remove();
}

function formatMarkdown(text) {
  return text
    .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
    .replace(/\*(.*?)\*/g, "<em>$1</em>")
    .replace(/\n/g, "<br>");
}

// ---------------------------------------------------------------------------
// API
// ---------------------------------------------------------------------------
async function fetchDashboard(city, language) {
  cityLanding.classList.add("hidden");
  dashboardCards.classList.add("hidden");
  dashboardLoader.classList.remove("hidden");

  try {
    const resp = await fetch("/api/dashboard", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ city, language }),
    });
    const data = await resp.json();

    if (data.error) {
      dashboardLoader.classList.add("hidden");
      cityLanding.classList.remove("hidden");
      alert(data.error);
      return;
    }

    state.weatherData = data.weather;
    state.dashboardData = data.dashboard;
    state.city = city;
    showDashboard(data);
  } catch (err) {
    dashboardLoader.classList.add("hidden");
    cityLanding.classList.remove("hidden");
    alert("Failed to load dashboard. Please try again.");
    console.error(err);
  }
}

async function sendChat(message) {
  if (!message.trim()) return;

  addChatBubble("user", message);
  state.chatHistory.push({ role: "user", content: message });
  chatInput.value = "";
  chatSendBtn.disabled = true;
  addTypingIndicator();

  try {
    const resp = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        message,
        city: state.city,
        language: state.language,
        history: state.chatHistory,
        weather_data: state.weatherData,
      }),
    });
    const data = await resp.json();
    removeTypingIndicator();
    addChatBubble("assistant", data.response, data.blocked);
    state.chatHistory.push({ role: "assistant", content: data.response });

    if (data.action) handleAgentAction(data.action);
  } catch (err) {
    removeTypingIndicator();
    addChatBubble("assistant", "Sorry, something went wrong. Please try again.");
    console.error(err);
  }
  chatSendBtn.disabled = false;
}

// ---------------------------------------------------------------------------
// Agent actions — chat triggers tab switches and renders data
// ---------------------------------------------------------------------------
function handleAgentAction(action) {
  if (action.type === "city_dashboard" && action.data) {
    const cityName = action.data.location?.name || action.city || "";

    state.weatherData = action.data.weather;
    state.dashboardData = action.data.dashboard;
    state.city = cityName;

    if (cityInput) cityInput.value = cityName;
    showDashboard(action.data);
    switchMode("city");

    addChatBubble("assistant",
      `\u2728 I've loaded the dashboard for **${cityName}**. You can close this chat to view the results.`
    );

    showToast(`Dashboard loaded for ${cityName}`);
  }

  if (action.type === "route_analysis" && action.data) {
    const ov = action.data.overview || {};
    const routeMode = ov.mode || "driving";

    if (routeOrigin) routeOrigin.value = action.origin || ov.origin || "";
    if (routeDest) routeDest.value = action.destination || ov.destination || "";
    selectedTravelMode = routeMode;
    $$(".tm-btn").forEach(b => b.classList.toggle("active", b.dataset.mode === routeMode));

    renderRoute(action.data);
    switchMode("route");

    const ml = travelModeLabels[routeMode] || "Driving";
    addChatBubble("assistant",
      `\ud83d\udee3\ufe0f Route analysed: **${ov.origin || action.origin}** \u2192 **${ov.destination || action.destination}** (${ml}, ${ov.distance || ""}, ${ov.duration || ""}). You can close this chat to view the results.`
    );

    showToast(`Route analysed: ${ov.origin || action.origin} \u2192 ${ov.destination || action.destination}`);
  }
}

// ---------------------------------------------------------------------------
// Toast notification
// ---------------------------------------------------------------------------
function showToast(message) {
  let toast = document.getElementById("agentToast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "agentToast";
    toast.className = "agent-toast";
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add("visible");
  setTimeout(() => toast.classList.remove("visible"), 4000);
}

// ---------------------------------------------------------------------------
// City events
// ---------------------------------------------------------------------------
function handleCitySearch(input) {
  const city = input.value.trim();
  if (!city) { input.focus(); return; }
  fetchDashboard(city, state.language);
}

getUpdatesBtn.addEventListener("click", () => handleCitySearch(cityInput));
cityInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") { e.preventDefault(); handleCitySearch(cityInput); }
});

if (getUpdatesBtnAlt) {
  getUpdatesBtnAlt.addEventListener("click", () => handleCitySearch(cityInputAlt));
}
if (cityInputAlt) {
  cityInputAlt.addEventListener("keydown", (e) => {
    if (e.key === "Enter") { e.preventDefault(); handleCitySearch(cityInputAlt); }
  });
}

langSelect.addEventListener("change", (e) => {
  state.language = e.target.value;
  applyI18n(state.language);
  if (state.city) fetchDashboard(state.city, state.language);
});

$$(".tab").forEach((btn) => {
  btn.addEventListener("click", () => renderPlanPhase(btn.dataset.phase));
});

chatForm.addEventListener("submit", (e) => {
  e.preventDefault();
  sendChat(chatInput.value);
});

clearChatBtn.addEventListener("click", () => {
  state.chatHistory = [];
  chatMessages.innerHTML = "";
  const t = i18n[state.language] || i18n.en;
  addChatBubble("assistant", t.chatWelcome);
});

// ---------------------------------------------------------------------------
// Floating chat overlay
// ---------------------------------------------------------------------------
const chatToggle  = $("#chatToggle");
const chatOverlay = $("#chatOverlay");
const chatCloseBtn = $("#chatCloseBtn");

function setChatOpen(open) {
  if (open) {
    chatOverlay.classList.remove("hidden");
    chatToggle.classList.add("active");
    chatInput.focus();
  } else {
    chatOverlay.classList.add("hidden");
    chatToggle.classList.remove("active");
  }
}

function confirmCloseChat() {
  const isOpen = !chatOverlay.classList.contains("hidden");
  if (!isOpen) return;

  const hasMessages = chatMessages.children.length > 0;
  if (!hasMessages) { setChatOpen(false); return; }

  showConfirmModal("Close chat?", "Your conversation will stay here when you reopen.", () => {
    setChatOpen(false);
  });
}

chatToggle.addEventListener("click", () => {
  const isOpen = !chatOverlay.classList.contains("hidden");
  if (isOpen) { confirmCloseChat(); }
  else { setChatOpen(true); }
});

chatCloseBtn.addEventListener("click", () => confirmCloseChat());

chatOverlay.addEventListener("click", (e) => {
  if (e.target === chatOverlay) confirmCloseChat();
});

// ---------------------------------------------------------------------------
// Confirmation modal
// ---------------------------------------------------------------------------
function showConfirmModal(title, message, onConfirm) {
  let modal = document.getElementById("confirmModal");
  if (!modal) {
    modal = document.createElement("div");
    modal.id = "confirmModal";
    modal.className = "confirm-overlay";
    modal.innerHTML = `
      <div class="confirm-box">
        <h3 class="confirm-title"></h3>
        <p class="confirm-msg"></p>
        <div class="confirm-actions">
          <button class="confirm-btn confirm-cancel">Keep open</button>
          <button class="confirm-btn confirm-ok">Close chat</button>
        </div>
      </div>`;
    document.body.appendChild(modal);
  }
  modal.querySelector(".confirm-title").textContent = title;
  modal.querySelector(".confirm-msg").textContent = message;
  modal.classList.add("visible");

  const cleanup = () => modal.classList.remove("visible");

  const okBtn = modal.querySelector(".confirm-ok");
  const cancelBtn = modal.querySelector(".confirm-cancel");

  const newOk = okBtn.cloneNode(true);
  const newCancel = cancelBtn.cloneNode(true);
  okBtn.replaceWith(newOk);
  cancelBtn.replaceWith(newCancel);

  newOk.addEventListener("click", () => { cleanup(); onConfirm(); });
  newCancel.addEventListener("click", cleanup);
  modal.addEventListener("click", (e) => { if (e.target === modal) cleanup(); }, { once: true });
}

// ---------------------------------------------------------------------------
// Route Planner
// ---------------------------------------------------------------------------
const routeOrigin   = $("#routeOrigin");
const routeDest     = $("#routeDest");
const routeGoBtn    = $("#routeGoBtn");
const routeSwap     = $("#routeSwap");
const routeLoader   = $("#routeLoader");
const routeResults  = $("#routeResults");
const routeOverview = $("#routeOverview");
const routeWaypoints = $("#routeWaypoints");
const routeAnalysis = $("#routeAnalysis");

// Travel mode
let selectedTravelMode = "driving";
const travelModeLabels = { driving: "Driving", transit: "Transit", walking: "Walking", bicycling: "Two Wheeler" };

$$(".tm-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    $$(".tm-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    selectedTravelMode = btn.dataset.mode;
  });
});

function initPlacesAutocomplete() {
  if (!window.google || !google.maps || !google.maps.places) return;
  const opts = { types: ["geocode", "establishment"] };
  new google.maps.places.Autocomplete(routeOrigin, opts);
  new google.maps.places.Autocomplete(routeDest, opts);
  window._placesReady = true;
}

if (window._mapsReady) {
  initPlacesAutocomplete();
} else {
  const _poll = setInterval(() => {
    if (window._mapsReady || (window.google && google.maps && google.maps.places)) {
      clearInterval(_poll);
      initPlacesAutocomplete();
    }
  }, 300);
}

routeSwap.addEventListener("click", () => {
  const tmp = routeOrigin.value;
  routeOrigin.value = routeDest.value;
  routeDest.value = tmp;
});

routeGoBtn.addEventListener("click", () => {
  const origin = routeOrigin.value.trim();
  const dest = routeDest.value.trim();
  if (!origin || !dest) { (origin ? routeDest : routeOrigin).focus(); return; }
  fetchRoute(origin, dest, selectedTravelMode);
});

[routeOrigin, routeDest].forEach((el) => {
  el.addEventListener("keydown", (e) => {
    if (e.key === "Enter") { e.preventDefault(); routeGoBtn.click(); }
  });
});

async function fetchRoute(origin, destination, mode = "driving") {
  routeResults.classList.add("hidden");
  routeLoader.classList.remove("hidden");
  routeGoBtn.disabled = true;

  try {
    const resp = await fetch("/api/route", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ origin, destination, language: state.language, mode }),
    });
    const data = await resp.json();
    routeLoader.classList.add("hidden");
    routeGoBtn.disabled = false;

    if (data.error) {
      alert(data.error);
      return;
    }
    renderRoute(data);
  } catch (err) {
    routeLoader.classList.add("hidden");
    routeGoBtn.disabled = false;
    alert("Failed to analyse route. Please try again.");
    console.error(err);
  }
}

function renderRoute(data) {
  const { overview, polyline, waypoints, analysis } = data;

  const modeIcon = { driving: "\ud83d\ude97", transit: "\ud83d\ude8c", walking: "\ud83d\udeb6", bicycling: "\ud83d\udeb2" };
  const modeLabel = travelModeLabels[overview.mode] || travelModeLabels[selectedTravelMode] || "Driving";

  routeOverview.innerHTML = `
    <div class="route-pill route-pill--mode"><span class="rp-value">${modeIcon[overview.mode || selectedTravelMode] || "\ud83d\ude97"} ${modeLabel}</span></div>
    <div class="route-pill"><span class="rp-label">From:</span> <span class="rp-value">${overview.origin}</span></div>
    <div class="route-pill"><span class="rp-label">To:</span> <span class="rp-value">${overview.destination}</span></div>
    <div class="route-pill"><span class="rp-label">Distance:</span> <span class="rp-value">${overview.distance}</span></div>
    <div class="route-pill"><span class="rp-label">Duration:</span> <span class="rp-value">${overview.duration}</span></div>`;

  routeWaypoints.innerHTML = "";
  (waypoints || []).forEach((wp, i) => {
    const w = wmo(wp.weather_code);
    routeWaypoints.innerHTML += `
      <div class="wp-card">
        <div class="wp-icon">${w.icon}</div>
        <div class="wp-temp">${wp.temp != null ? Math.round(wp.temp) + "\u00b0C" : "--"}</div>
        <div class="wp-rain">${wp.rain ?? 0} mm</div>
        <div class="wp-label">Pt ${i + 1}</div>
      </div>`;
  });

  if (analysis && !analysis.error) {
    routeAnalysis.innerHTML = `
      <div class="ra-risk ${analysis.route_risk || "moderate"}">${analysis.route_risk || "moderate"}</div>
      <p class="ra-summary">${analysis.summary || ""}</p>
      ${analysis.warnings?.length ? `<h4 style="font-size:.84rem;color:var(--caution);margin:.6rem 0 .4rem">Warnings</h4><ul class="item-list">${analysis.warnings.map(w=>`<li>${w}</li>`).join("")}</ul>` : ""}
      ${analysis.recommendations?.length ? `<h4 style="font-size:.84rem;color:var(--accent);margin:.6rem 0 .4rem">Recommendations</h4><ul class="item-list">${analysis.recommendations.map(r=>`<li>${r}</li>`).join("")}</ul>` : ""}
      ${analysis.essentials?.length ? `<h4 style="font-size:.84rem;color:var(--blue);margin:.6rem 0 .4rem">Essentials to Carry</h4><ul class="item-list">${analysis.essentials.map(e=>`<li>${e}</li>`).join("")}</ul>` : ""}
      ${analysis.emergency_stops ? `<h4 style="font-size:.84rem;color:var(--danger);margin:.6rem 0 .4rem">Emergency Stops</h4><p style="font-size:.86rem;color:var(--text-2);line-height:1.55">${analysis.emergency_stops}</p>` : ""}`;
  } else {
    routeAnalysis.innerHTML = "<p style='color:var(--text-3)'>Could not generate route analysis.</p>";
  }

  const mapEl = $("#routeMap");
  if (window._mapsReady && window.google) {
    try {
      const map = new google.maps.Map(mapEl, {
        zoom: 6,
        center: overview.start_location,
        disableDefaultUI: true,
        zoomControl: true,
        styles: [
          { elementType: "geometry", stylers: [{ color: "#0a1628" }] },
          { elementType: "labels.text.stroke", stylers: [{ color: "#0a1628" }] },
          { elementType: "labels.text.fill", stylers: [{ color: "#64748b" }] },
          { featureType: "road", elementType: "geometry", stylers: [{ color: "#1e293b" }] },
          { featureType: "water", elementType: "geometry", stylers: [{ color: "#0c4a6e" }] },
          { featureType: "poi", stylers: [{ visibility: "off" }] },
        ],
      });

      const directionsService = new google.maps.DirectionsService();
      const directionsRenderer = new google.maps.DirectionsRenderer({
        map,
        suppressMarkers: false,
        polylineOptions: { strokeColor: "#34d399", strokeWeight: 4, strokeOpacity: 0.85 },
      });

      const gmMode = {
        driving: google.maps.TravelMode.DRIVING,
        transit: google.maps.TravelMode.TRANSIT,
        walking: google.maps.TravelMode.WALKING,
        bicycling: google.maps.TravelMode.BICYCLING,
      };
      directionsService.route(
        { origin: overview.origin, destination: overview.destination, travelMode: gmMode[overview.mode || selectedTravelMode] || google.maps.TravelMode.DRIVING },
        (result, status) => { if (status === "OK") directionsRenderer.setDirections(result); }
      );

      (waypoints || []).forEach((wp) => {
        const w = wmo(wp.weather_code);
        new google.maps.Marker({
          position: { lat: wp.lat, lng: wp.lng },
          map,
          label: { text: w.icon, fontSize: "18px" },
          title: `${w.desc} - ${Math.round(wp.temp || 0)}\u00b0C, Rain: ${wp.rain ?? 0}mm`,
        });
      });
    } catch (e) {
      mapEl.innerHTML = "<p style='padding:2rem;text-align:center;color:var(--text-3)'>Map could not be loaded.</p>";
      console.error(e);
    }
  } else {
    mapEl.innerHTML = "<p style='padding:2rem;text-align:center;color:var(--text-3)'>Loading map\u2026</p>";
  }

  routeResults.classList.remove("hidden");
}

// Init
applyI18n(state.language);

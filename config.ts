export const CONFIG = {
    // AI Config
    GEMINI: {
        CHAT_MODEL_ID: "gemini-2.5-flash",
        REPORT_MODEL_ID: "gemini-2.5-flash",
        API_KEY: process.env.GEMINI_API_KEY || process.env.API_KEY || "AIzaSyD45h4HVG_ZBgO4g7MvLEQOIbZV5n0uJcs",
    },

    // Webhook Config
    WEBHOOK: {
        URL: "https://aawebhookaa.vps.rubikmarketing.com.co/webhook/info-bot",
    },

    // App Config
    APP: {
        TOTAL_QUESTIONS: 10,
        AUTO_GENERATE_DELAY_MS: 3500,
    }
};

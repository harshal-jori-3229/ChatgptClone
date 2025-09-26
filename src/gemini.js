const api = "AIzaSyC548K9n1tT-3LEdiH9G23_dq140Xf_q4E";



import {
  GoogleGenerativeAI,
  HarmCategory,
  HarmBlockThreshold,
} from '@google/generative-ai';


// initialize Gemini
const genAI = new GoogleGenerativeAI(api);
// select model
const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

const generationConfig = {
  temperature: 1,
  topP: 0.95,
  topK: 40,
  maxOutputTokens: 8192,
  responseMimeType: "text/plain",
};

async function run(prompt) {
  const chatSession = model.startChat({ // Corrected from strtChat to startChat
    generationConfig,
    history: [],
  });
  const result = await chatSession.sendMessage(prompt);
  return result.response.text()
  
}

export default run;
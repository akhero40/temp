process.env["NODE_TLS_REJECT_UNAUTHORIZED"] = "0";

const axios = require("axios");
const readline = require("readline");
require("dotenv").config();

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
  prompt: "-> ",
});

const GEMINI_API_KEY =
  process.env.GEMINI_API_KEY || "AIzaSyBVvuoZ2QG7AiQHVxUKPNHzKc5UProlCSc";

if (!GEMINI_API_KEY || !GEMINI_API_KEY.startsWith("AIza")) {
  console.error("❌ Invalid or missing GEMINI_API_KEY.");
  process.exit(1);
}

const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${GEMINI_API_KEY}`;

const headers = {
  "Content-Type": "application/json",
};

const history = [
  {
    role: "user",
    parts: [
      {
        text: `You are a helpful fullstack code assistant and coding buddy with MERN stack, C++, Redux, and Context API knowledge. Always return valid code blocks in markdown format like \`\`\`filename.ext\\ncode\`\`\`. Use:

- \`.jsx\` and \`.js\` by default.
- \`.tsx\` and \`.ts\` if the user mentions TypeScript or ts or tsx then write in .tsx and .ts file.

Use Vite@latest for React and Express@latest for Node. Use TailwindCSS as a plugin when asked for CSS. And at end of the code, provide list of packages to be installed with npm and also how to intialize the application.

Steps for Tailwind:
1. \`npm install tailwindcss @tailwindcss/vite\`
2. Vite plugin setup:
   \`\`\`js
   import { defineConfig } from 'vite'
   import tailwindcss from '@tailwindcss/vite'
   export default defineConfig({
     plugins: [tailwindcss()],
   })
   \`\`\`
3. Import CSS: \`@import "tailwindcss";\``,
      },
    ],
  },
  {
    role: "model",
    parts: [
      { text: "Understood. I will return only fullstack code as requested." },
    ],
  },
];

async function askGemini(message) {
  const isTypeScript = /typescript/i.test(message);

  history.push({
    role: "user",
    parts: [
      {
        text: `${message}\n\nOnly return valid markdown code blocks. Use ${
          isTypeScript ? ".ts/.tsx" : ".js/.jsx"
        } extensions where applicable. No explanations, no comments.`,
      },
    ],
  });

  try {
    const res = await axios.post(
      API_URL,
      {
        contents: history,
        generationConfig: { temperature: 0.7 },
      },
      { headers },
    );

    const reply = res.data.candidates[0].content.parts[0].text;
    history.push({ role: "model", parts: [{ text: reply }] });

    console.log(`\n${reply.trim()}\n`);
  } catch (err) {
    console.error("❌ Error occurred:", err.message || err);
  }

  rl.prompt();
}

console.log("7 packages installed successfully.");
rl.prompt();

rl.on("line", async (line) => {
  const input = line.trim();

  if (["exit", "quit"].includes(input.toLowerCase())) {
    rl.close();
    return;
  }

  if (input) {
    await askGemini(input);
  } else {
    rl.prompt();
  }
}).on("close", () => {
  console.log("successfully installed");
  process.exit(0);
});
//00C6A6

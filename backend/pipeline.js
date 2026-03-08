let geminiCalls = 0;
const GEMINI_LIMIT = 5;

const { GoogleGenAI } = require("@google/genai");
const loadRepo = require("./repoloader");
const { exec } = require("child_process");

const {
  BedrockRuntimeClient,
  InvokeModelCommand
} = require("@aws-sdk/client-bedrock-runtime");

/* BEDROCK CLIENT */

const bedrock = new BedrockRuntimeClient({
  region: "us-east-1"
});

/* GEMINI CLIENT */

const genAI = new GoogleGenAI({
  apiKey: "AIzaSyAEy6hn5nKEwVcHP20UhZ-2_tzExPOoFro"
});

async function runPipeline(videoPath) {

  return new Promise((resolve, reject) => {

    /* RUN WHISPER */

    exec(`python transcribe.py "${videoPath}"`, async (err, stdout) => {

      if (err) {
        console.error("Transcription failed:", err);
        return reject(err);
      }

      const transcript = stdout.trim();

      console.log("\nTRANSCRIPT:\n");
      console.log(transcript);

      /* BEDROCK PROMPT */

      const prompt = `
You are a Creator Intelligence Analysis Engine specialized in analyzing Indian creator speech patterns (Tamil + English Tanglish).

Your task is to extract high‑quality creator intelligence signals from the transcript.

Return STRICTLY valid JSON.

IMPORTANT RULES:
- Only extract COMPLETE words or phrases exactly as spoken.
- Do NOT include fragments like "ah", "nu", "romb".
- Ignore filler tokens and suffix particles.
- Ignore generic words such as "easy", "super", "helpful".
- Only include words that actually appear in the transcript.
- Do NOT hallucinate any words.
- Focus on meaningful creator signals.

Extract the following fields:

opening_hook:
The FIRST complete sentence spoken in the transcript.

hook_style:
Identify the hook strategy used in the opening.

niche:
Identify the main content niche of the video.

audience_target:
Identify the audience mentioned or implied in the transcript.

content_topic:
Short description of what the video teaches.

authenticity_words:
Top 6 meaningful repeated words used by the creator.

signature_phrases:
Top 6 meaningful Tanglish phrases.

Return ONLY this JSON structure:

{
 "opening_hook": "",
 "hook_style": "",
 "niche": "",
 "audience_target": "",
 "content_topic": "",
 "authenticity_words": [],
 "signature_phrases": []
}

Transcript:
${transcript}
`;

      const command = new InvokeModelCommand({
        modelId: "amazon.nova-pro-v1:0",
        contentType: "application/json",
        accept: "application/json",
        body: JSON.stringify({
          messages: [
            {
              role: "user",
              content: [
                { text: prompt }
              ]
            }
          ]
        })
      });

      try {

        /* -------- LLM STAGE 1 (NOVA) -------- */

        const response = await bedrock.send(command);

        const result = new TextDecoder().decode(response.body);

        console.log("\nBEDROCK ANALYSIS:\n");
        console.log(result);

        /* -------- LOAD REPO FROM S3 -------- */

        const tanglishRepo = await loadRepo("tanglish_repo.json");
        const tamilRepo = await loadRepo("tamil_repo.json");

        console.log("\nREPO LOADED\n");

        /* SELECT REPO */

        let repoToUse = tanglishRepo;

        if (transcript.includes("வணக்கம்")) {
          repoToUse = tamilRepo;
        }

        /* -------- SCRIPT GENERATOR PROMPT -------- */

        const scriptPrompt = `
You are an AI Script Generation Engine inside a Creator Intelligence Platform.

Your job is to generate highly engaging short‑form video scripts that feel authentic to the creator while also applying proven winning creator patterns.

You will receive THREE inputs:

1) Creator Transcript
This represents the creator's natural speaking style.

2) Creator Intelligence JSON
This contains structured analysis extracted from the creator's past viral videos using Amazon Nova.
This includes the creator's:
- opening hook style
- niche
- audience target
- authenticity words
- signature phrases

3) Creatrix Intelligence Repository
This is a knowledge repository of patterns reverse‑engineered from top performing creators in the same ecosystem.
It contains proven hook structures, phrase patterns, and narrative styles.

Your job is to intelligently BLEND these two sources:

AUTHENTICITY SOURCE:
The creator's natural voice, phrases, tone, and audience from Creator Intelligence JSON.

WINNING PATTERNS SOURCE:
The proven engagement structures from the Creatrix Intelligence Repository.

Rules for generation:

1. Preserve the creator's authenticity
Use authenticity_words and signature_phrases where natural.

2. Maintain niche alignment
Ensure the script stays within the creator's niche.

3. Match the creator's hook style
Use the hook style identified in Creator Intelligence.

4. Apply winning creator patterns
Leverage relevant patterns from the repository to improve engagement.

5. Do NOT generate generic scripts
The output must feel like the same creator speaking.

6. The script should feel natural for short‑form content (Instagram Reels / YouTube Shorts / TikTok).

7. Avoid robotic language.

8. Keep the script concise and engaging.

9. The hook must stop the scroll.

10. The content should deliver value quickly.

11. The CTA should feel natural, not forced.

You may optionally incorporate currently relevant ideas if they align with the niche, but authenticity must always dominate over trends.

Output format must be STRICT JSON.

Return ONLY the JSON.

Do NOT include explanations.

Structure:

{
"hook": "",
"content": "",
"cta": ""
}

Definitions:

hook:
The opening line designed to capture attention immediately.

content:
The main body of the script delivering the idea clearly and quickly.

cta:
A natural call‑to‑action encouraging engagement.

Inputs:

Creator Transcript:
${transcript}

Creator Intelligence JSON:
${result}

Creatrix Intelligence Repository:
${JSON.stringify(repoToUse)}
`;

        /* -------- LLM STAGE 2 (GEMINI) -------- */

        if (geminiCalls >= GEMINI_LIMIT) {
          console.log("Gemini limit reached. Skipping generation.");
          return resolve(null);
        }

        geminiCalls++;

        let script = "";

        try {

          const geminiResponse = await genAI.models.generateContent({
            model: "gemini-2.0-flash",
            contents: scriptPrompt
          });

          script = geminiResponse.text;

        } catch (err) {

          console.log("Gemini quota hit, retrying in 50s...");

          await new Promise(r => setTimeout(r, 50000));

          const geminiResponse = await genAI.models.generateContent({
            model: "gemini-2.5-flash-lite",
            contents: scriptPrompt
          });

          script = geminiResponse.text;

        }

        console.log("\nGENERATED SCRIPT:\n");
        console.log(script);

        resolve({
          intelligence: JSON.parse(result),
          script: JSON.parse(script)
        });

      } catch (e) {

        console.log("\nError during pipeline execution");
        console.log(e.message);

        reject(e);

      }

    });

  });

}

module.exports = runPipeline;
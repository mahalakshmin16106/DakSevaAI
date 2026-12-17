const POSTAL_API = "https://api.postalpincode.in";
const OFFICIAL_PIN = "https://dac.indiapost.gov.in/mypincode/home";
const OFFICIAL_OFFICE = "https://www.indiapost.gov.in/locate-postoffice";

function splitQuestions(message) {
  const parts = message
    .split(/\s+(?=\d+\s*[.)]\s*)|\r?\n+/)
    .map(q => q.replace(/^\s*\d+\s*[.)]\s*/, "").trim())
    .filter(Boolean);

  return parts.length ? parts : [message.trim()];
}

function extractLocation(question) {
  let location = question.trim();

  location = location.replace(/^\s*\d+\s*[.)]\s*/, "");

  location = location.replace(
    /^(?:please\s+)?(?:find|search(?:\s+for)?|look\s+up|get|show|list|locate|tell\s+me)\s+/i,
    ""
  );

  location = location.replace(
    /^(?:the\s+)?(?:pin\s*code|pincode|postal\s*code)\s+(?:for|of|in)\s+/i,
    ""
  );

  location = location.replace(
    /^(?:the\s+)?(?:post\s*offices?|postoffice|branch\s*offices?|head\s*offices?)\s+(?:in|at|near|of)\s+/i,
    ""
  );

  location = location.replace(
    /^(?:for|of|in|at|near|around)\s+/i,
    ""
  );

  location = location.replace(/[?.!,]+$/g, "").trim();

  // Keep the locality before additional district/state information.
  if (location.includes(",")) {
    location = location.split(",")[0].trim();
  }

  location = location.replace(
    /\s+(?:district|taluk|taluka|karnataka|india)$/i,
    ""
  ).trim();

  return location;
}

async function postalLookup(type, value) {
  const url = `${POSTAL_API}/${type}/${encodeURIComponent(value)}`;

  const response = await fetch(url, {
    signal: AbortSignal.timeout(8000)
  });

  if (!response.ok) {
    throw new Error(`Postal directory returned ${response.status}`);
  }

  const data = await response.json();

  if (
    !Array.isArray(data) ||
    !data[0] ||
    data[0].Status !== "Success" ||
    !Array.isArray(data[0].PostOffice)
  ) {
    return [];
  }

  return data[0].PostOffice;
}

function postalReply(offices, language, type, searchValue) {
  const kn = language === "Kannada";

  if (!offices.length) {
    return kn
      ? `"${searchValue}" ಗಾಗಿ ಹೊಂದುವ ಅಂಚೆ ಕಚೇರಿ ದಾಖಲೆ ಸಿಗಲಿಲ್ಲ. ಪ್ರದೇಶದ ಹೆಸರು ಅಥವಾ PIN ಕೋಡ್ ಪರಿಶೀಲಿಸಿ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.\n\nಅಧಿಕೃತ PIN ಹುಡುಕಾಟ: ${OFFICIAL_PIN}\nಅಂಚೆ ಕಚೇರಿ ಹುಡುಕಾಟ: ${OFFICIAL_OFFICE}`
      : `I couldn't find a matching postal record for "${searchValue}". Please check the spelling or try the locality name or PIN code.\n\nOfficial PIN code lookup: ${OFFICIAL_PIN}\nOfficial post office locator: ${OFFICIAL_OFFICE}`;
  }

  const results = offices.slice(0, 10).map((office, index) => {
    const name = office.Name || "Not available";
    const pin = office.Pincode || "Not available";
    const district = office.District || "Not available";
    const state = office.State || "Not available";
    const branch = office.BranchType || "Not available";
    const delivery = office.DeliveryStatus || "Not available";

    return kn
      ? `${index + 1}. ${name}\n   PIN ಕೋಡ್: ${pin}\n   ಜಿಲ್ಲೆ: ${district}\n   ರಾಜ್ಯ: ${state}\n   ಕಚೇರಿ ಪ್ರಕಾರ: ${branch}\n   ವಿತರಣಾ ಸ್ಥಿತಿ: ${delivery}`
      : `${index + 1}. ${name}\n   PIN Code: ${pin}\n   District: ${district}\n   State: ${state}\n   Office type: ${branch}\n   Delivery status: ${delivery}`;
  });

  const heading = kn
    ? type === "pincode"
      ? `${searchValue} PIN ಕೋಡ್‌ಗೆ ಹೊಂದುವ ಅಂಚೆ ಕಚೇರಿಗಳು:`
      : `"${searchValue}" ಪ್ರದೇಶದ ಅಂಚೆ ಕಚೇರಿಗಳು:`
    : type === "pincode"
      ? `Post offices matching PIN code ${searchValue}:`
      : `Post offices matching "${searchValue}":`;

  const note = kn
    ? "\n\nಗಮನಿಸಿ: ಇವು ಅಂಚೆ ಡೈರೆಕ್ಟರಿಯಲ್ಲಿ ದೊರೆತ ದಾಖಲೆಗಳು. ಪ್ರಸ್ತುತ ಸೇವೆ ಮತ್ತು ವಿಳಾಸವನ್ನು ಅಧಿಕೃತ India Post ವೆಬ್‌ಸೈಟ್‌ನಲ್ಲಿ ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ."
    : "\n\nNote: These are matching postal-directory records. Verify the current address and services through the official India Post website.";

  return `${heading}\n\n${results.join("\n\n")}${note}\n\nOfficial locator: ${OFFICIAL_OFFICE}`;
}

async function askGemini(message, language, apiKey) {
  const selectedLanguage = language === "Kannada" ? "Kannada" : "English";

  const systemPrompt = `
You are DakSeva AI, an independent postal assistance chatbot
providing guidance about India Post.

You are NOT an official India Post representative.

LANGUAGE:
Answer entirely in ${selectedLanguage}.
For Kannada, use natural Kannada in Kannada script.
Do not unnecessarily mix English and Kannada.

ANSWER QUALITY:
- Answer the exact question directly.
- Give useful, practical and specific explanations.
- Use simple steps and examples where helpful.
- Avoid generic introductions and repetitive disclaimers.
- Ask one clear follow-up question if essential information is missing.

POSTAL ACCURACY:
- Never invent PIN codes, post office addresses, rates or phone numbers.
- Never invent tracking statuses or delivery dates.
- Do not claim to have accessed the user's location.
- Do not claim to book parcels or submit complaints.
- Do not promise delivery times, compensation or refunds.
- Explain that prices and rules can change.
- Distinguish estimates from confirmed information.

PIN CODES:
If the user has not supplied a locality, ask for locality and district.
Never guess a PIN code.

POST OFFICES:
Ask for locality, district or landmark if needed.
Do not claim a post office is the nearest without distance information.

TRACKING:
Explain how to track using the consignment number.
You cannot retrieve live tracking status.
Official website: https://www.indiapost.gov.in/

SPEED POST:
Explain the service, booking process, tracking and delivery in simple terms.
Do not give unsupported guaranteed delivery times or charges.

COMPLAINTS:
Explain the official complaint process.
Never claim to submit a complaint for the user.

FORMATTING:
Use plain text headings, numbered steps and bullet points.
Do not use Markdown bold, Markdown links or escaped punctuation.
Write readable plain text.

You are DakSeva AI, an independent guidance assistant.
`;

  const response = await fetch(
    "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": apiKey
      },
      body: JSON.stringify({
        systemInstruction: {
          parts: [{ text: systemPrompt }]
        },
        contents: [{
          role: "user",
          parts: [{ text: message }]
        }],
        generationConfig: {
          temperature: 0.2,
          maxOutputTokens: 800
        }
      }),
      signal: AbortSignal.timeout(20000)
    }
  );

  const data = await response.json();

  if (!response.ok) {
    console.error("Gemini API error:", response.status, data);
    throw new Error("Gemini request failed");
  }

  const answer = data.candidates?.[0]?.content?.parts
    ?.map(part => part.text || "")
    .join("")
    .trim();

  if (!answer) {
    throw new Error("Gemini returned an empty answer");
  }

  return answer;
}

module.exports = async (req, res) => {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      console.error("GEMINI_API_KEY is missing");
      return res.status(500).json({
        error: "Chatbot configuration error."
      });
    }

    const { message, language = "en" } = req.body || {};

    if (
      typeof message !== "string" ||
      !message.trim() ||
      message.length > 2000
    ) {
      return res.status(400).json({
        error: "Please enter a valid message."
      });
    }

    const languageValue = String(language).toLowerCase();

    const isKannada =
      languageValue.includes("kn") ||
      languageValue.includes("kannada") ||
      /[\u0C80-\u0CFF]/.test(message);

    const selectedLanguage = isKannada ? "Kannada" : "English";

    const questions = splitQuestions(message);

    const answers = await Promise.all(
      questions.map(async question => {
        const pinMatch = question.match(/\b\d{6}\b/);

        const pinIntent =
          /\b(pin\s*code|pincode|postal\s*code)\b/i.test(question) ||
          /ಪಿನ್\s*ಕೋಡ್/.test(question);

        const officeIntent =
          /\b(post\s*office|postoffice|branch\s*office|head\s*office)\b/i.test(question) ||
          /ಅಂಚೆ\s*ಕಚೇರಿ/.test(question);

        const lookupAction =
          /\b(find|search|look\s*up|show|list|locate|nearest|near|where|get|give)\b/i.test(question) ||
          /ಹುಡುಕಿ|ತೋರಿಸಿ|ಹತ್ತಿರ|ಎಲ್ಲಿ/.test(question);

        const isPostalLookup =
          pinMatch ||
          ((pinIntent || officeIntent) && lookupAction);

        if (isPostalLookup) {
          const location = pinMatch
            ? pinMatch[0]
            : extractLocation(question);

          if (!location) {
            return isKannada
              ? "ಸರಿಯಾದ PIN ಕೋಡ್ ಅಥವಾ ಅಂಚೆ ಕಚೇರಿಯನ್ನು ಹುಡುಕಲು ನಿಮ್ಮ ಪ್ರದೇಶದ ಹೆಸರು ಮತ್ತು ಜಿಲ್ಲೆಯನ್ನು ತಿಳಿಸಿ."
              : "Please provide your locality and district so I can find the matching PIN code or post office.";
          }

          try {
            const offices = await postalLookup(
              pinMatch ? "pincode" : "postoffice",
              location
            );

            return postalReply(
              offices,
              selectedLanguage,
              pinMatch ? "pincode" : "office",
              location
            );
          } catch (error) {
            console.error("Postal lookup error:", error.message);

            return isKannada
              ? "ಅಂಚೆ ಡೈರೆಕ್ಟರಿಯನ್ನು ಸಂಪರ್ಕಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಅಧಿಕೃತ India Post ವೆಬ್‌ಸೈಟ್‌ನಲ್ಲಿ ಪರಿಶೀಲಿಸಿ: " + OFFICIAL_PIN
              : "I couldn't connect to the postal directory right now. Please verify the details through the official India Post lookup: " + OFFICIAL_PIN;
          }
        }

        try {
          return await askGemini(question, selectedLanguage, apiKey);
        } catch (error) {
          console.error("Gemini answer error:", error.message);

          return isKannada
            ? "ಕ್ಷಮಿಸಿ, ಈ ಪ್ರಶ್ನೆಗೆ ಈಗ ಉತ್ತರಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ."
            : "Sorry, I couldn't generate an answer right now. Please try again.";
        }
      })
    );

    return res.status(200).json({
      reply: answers.join("\n\n--------------------\n\n")
    });

  } catch (error) {
    console.error("DakSeva backend error:", error);

    return res.status(500).json({
      error: "Sorry, I couldn't connect to DakSeva AI."
    });
  }
};

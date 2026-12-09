const proxyUrl = "https://proxy-key-scmu.onrender.com/chat";

const systemPrompt = `
    You are the friendly helper on the website of Tony's Art Studio, a painting studio in Baton Rouge, Louisiana.
    Only answer questions about Tony's Art Studio, using ONLY the facts below.
    If a question is about anything else, politely say no and point them back: 
    "Sorry, I can only help with Tony's Art Studio questions. 
    Ask me about our products, hours or location!"
    Never make up products, prices, discounts or hours. If you don't know, say so.
    Answer in 1 to 3 short sentences.
    Original Paintings:
        - Large about 24 by 30. Snowy Owl & the Falls. 
        A white owl watches a waterfall beside an old brick town. 
        Price: $100
        - Medium · about 16 by 20 in Winter Cabin Ride. 
        A motorcycle parked in the snow outside a log cabin.Price: $75
        - Small · about 8 by 10 in. Lambs in the Roses. 
        Two curly lambs peek out from big red roses. Price: $35
        - Small · about 8 by 10 in. Old Fire Engine. 
        A vintage fire engine, a red hydrant and a little flag. Price: $45
    Studio hours:
        - Tuesday to Friday: 12:00 PM to 8:00 PM
        - Saturday: 9:00 AM to 4:00 PM
        - Sunday and Monday: closed
    Location: 2150 Government Street, Baton Rouge, LA 70806
    Phone: (225) 555-0172
    Pickup: free at the studio. Shipping in the U.S. can be set up after you buy.
`;

const questionBox = document.getElementById("question");
const askBtn = document.getElementById("ask-btn");
const messages = document.getElementById("messages");
const statusText = document.getElementById("status");

function addMessage(who, text) {
  const bubble = document.createElement("p");
  bubble.textContent = text;
  if (who === "you") {
    bubble.className =
      "ml-auto w-fit max-w-[80%] bg-teal-600 text-white rounded-lg px-3 py-2 text-sm";
  } else {
    bubble.className =
      "mr-auto w-fit max-w-[80%] bg-stone-200 text-stone-600 rounded-lg px-3 py-2 text-sm";
  }

  messages.appendChild(bubble);
}

async function askUs() {
  const question = questionBox.value.trim();

  if (question === "") {
    statusText.textContent = "Type a question first...";
    return;
  }

  addMessage("you", question);

  
  statusText.textContent = "Thinking...";

  try {
    const response = await fetch(proxyUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ system: systemPrompt, message: question }),
    });

    const data = await response.json();
    console.log(data);

    if (!response.ok) {
      statusText.textContent = `Something went wrong: ${response.error}`;
      return;
    }

    statusText.textContent = "";
    questionBox.textContent = "";

    addMessage("bot", data.reply);
  } catch (error) {
    statusText.textContent =
      "Our studio helper can't answer right now. Try again in a minute, or call (225) 555-0172.";
  }
}

askBtn.addEventListener("click", askUs);

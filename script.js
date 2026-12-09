// Delpoyed proxy-key on render. It is what we fetch to
const proxyUrl = "https://proxy-key-scmu.onrender.com/chat";

// Rules for the chatbot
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

// Get HTML elements
const questionBox = document.getElementById("question");
const askBtn = document.getElementById("ask-btn");
const messages = document.getElementById("messages");
const statusText = document.getElementById("status");

// Helper function to check if the message is from the bot or the user and adds it to the messages div
// Will call it in the askUs async function for the users question and the bots reply
function addMessage(who, text) {
    // Creates a paragraph and saves it in a variable called bubble
  const bubble = document.createElement("p");

// injects the user question or bots reply
  bubble.textContent = text;
//   Checks if the who parameter is you, adds specific classes according to the who parameter
  if (who === "you") {
    bubble.className =
      "ml-auto w-fit max-w-[80%] bg-teal-600 text-white rounded-lg px-3 py-2 text-sm";
  } else {
    bubble.className =
      "mr-auto w-fit max-w-[80%] bg-stone-200 text-stone-600 rounded-lg px-3 py-2 text-sm";
  }

//   Adds the bubble to the messages div
  messages.appendChild(bubble);
}

// Async function the posts the request to the proxy-key on render
async function askUs() {
//   Gets the value from the input and trims out spaces
  const question = questionBox.value.trim();

//   Check if the input box is empty when clicking the ask button
  if (question === "") {
    statusText.textContent = "Type a question first...";
    return;
  }

//   Function call to the helper function for the users question and adds to the messages div
  addMessage("you", question);
//   Clear out the input after clicking the ask button
  questionBox.value = "";
//   Adds the Thinking status message
  statusText.textContent = "Thinking...";

// try/catch
  try {
    // Fetch to the proxy server with POST, headers and body
    const response = await fetch(proxyUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ system: systemPrompt, message: question })
    });

    // Get response data and converts to a JS value we can use with .json()
    const data = await response.json();
    console.log(data);

    // Check if the response is NOT ok. If it is not then send a message to the user
    if (!response.ok) {
      statusText.textContent = `Something went wrong: ${response.error}`;
      return;
    }

    // Clear the Thinking... status after we get the response
    statusText.textContent = "";
    

    // Function call that adds the bots reply bubble to the messages div
    addMessage("bot", data.reply);
  } catch (error) {
    statusText.textContent =
      "Our studio helper can't answer right now. Try again in a minute, or call (225) 555-0172.";
  }
}

// Attach a event listener to the ask button that calls the async function
askBtn.addEventListener("click", askUs);

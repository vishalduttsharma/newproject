let btn = document.querySelector("#btn");
let output = document.querySelector("#content");
let voice = document.querySelector("#voice");

function speak(text) {
    let text_speak = new SpeechSynthesisUtterance(text);
    text_speak.volume = 1;
    text_speak.rate = 1;
    text_speak.pitch = 0.5;
    text_speak.lang = "hi-IN";
    window.speechSynthesis.speak(text_speak);
}

function wishMe() {
    let date = new Date();
    let hours = date.getHours();

    if (hours >= 0 && hours < 12) {
        speak("Good Morning sir");
    } else if (hours >= 12 && hours < 18) {
        speak("Good Afternoon sir");
    } else {
        speak("Good Evening sir");
    }
}

window.addEventListener("load", () => {
    wishMe();
});

let SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
let recognition = new SpeechRecognition();

recognition.onresult = (event) => {
    let currentIndex = event.resultIndex;
    let transcript = event.results[currentIndex][0].transcript;
    output.innerText = transcript;
    takecommand(transcript.toLowerCase());
    console.log(event);
};

btn.addEventListener("click", () => {
    recognition.start();
    btn.style.display = "none";
    voice.style.display = "block";
});

function takecommand(message) {
    btn.style.display = "flex";
    voice.style.display = "none";

    if (message.includes("hello")) {
        speak("Hello sir");
    } 
    else if (message.includes("how are you") || message.includes("how r u")) {
        speak("I am fine sir, how can I help you");
    } 
    else if (message.includes("what is the time")) {
        let time = new Date().toLocaleTimeString();
        speak("Current time is " + time);
    } 
    else if (message.includes("what is the date")) {
        let date = new Date().toDateString();
        speak("Current date is " + date);
    } 
    else if (message.includes("tumne khana kha liya")) {
        speak("Mujhe yeh sun kar haasi aa rahi hai ki aap mujhse pooch rahe ho. Main ek machine hoon sir, khana nahi khaa sakta.");
    } 
    else if (message.includes("do you know pankaj gupta")) {
        speak("Yes, he is head of BCA department in your college and one of the best teachers.");
    } 
    else if (message.includes("do you know mayank sharma")) {
        speak("Yes, he is one of the best teachers of computer fundamentals in your college.");
    } 
    else if (message.includes("do you know sachin agarwal")) {
        speak("Yes, he is one of the best mathematics teachers in your college.");
    } 
    else if (message.includes("do you know satya prakash")) {
        speak("Yes, he is the best teacher in your college and your project head.");
    } 
    else if (message.includes("what is your name")) {
        speak("My name is Todo, I am your personal assistant.");
    } 
    else if (message.includes("who create you")) {
        speak("Vishal Dutt Sharma");
    } 
    else if (message.includes("open youtube")) {
        speak("Opening YouTube");
        window.open("https://www.youtube.com", "_blank");
    } 
    else if (message.includes("open google")) {
        speak("Opening Google");
        window.open("https://www.google.com", "_blank");
    } 
    else if (message.includes("open facebook")) {
        speak("Opening Facebook");
        window.open("https://www.facebook.com", "_blank");
    } 
    else if (message.includes("open instagram")) {
        speak("Opening Instagram");
        window.open("https://www.instagram.com", "_blank");
    } 
    else if (message.includes("open whatsapp")) {
        speak("Opening WhatsApp");
        window.open("https://web.whatsapp.com", "_blank");
    } 
    else if (message.includes("open linkedin")) {
        speak("Opening LinkedIn");
        window.open("https://www.linkedin.com", "_blank");
    } 
    else if (message.includes("open twitter")) {
        speak("Opening Twitter");
        window.open("https://twitter.com", "_blank");
    } 
    else if (message.includes("open amazon")) {
        speak("Opening Amazon");
        window.open("https://www.amazon.in", "_blank");
    } 
    else if (message.includes("open flipkart")) {
        speak("Opening Flipkart");
        window.open("https://www.flipkart.com", "_blank");
    } 
    else if (message.includes("open myntra")) {
        speak("Opening Myntra");
        window.open("https://www.myntra.com", "_blank");
    } 
    else if (message.includes("open paytm")) {
        speak("Opening Paytm");
        window.open("https://paytm.com", "_blank");
    } 
    else if (message.includes("open phonepe")) {
        speak("Opening PhonePe");
        window.open("https://www.phonepe.com", "_blank");
    } 
    else if (message.includes("open google pay")) {
        speak("Opening Google Pay");
        window.open("https://pay.google.com/intl/en_in/about/", "_blank");
    } 
    else if (message.includes("open calculator")) {
        speak("Opening calculator");
        // `calculator://` is not valid — use native calculator or skip
        alert("Calculator cannot be opened from browser.");
    } 
    else {
        speak(`This is what I found on the internet regarding ${message}`);
        window.open(`https://www.google.com/search?q=${message}`, "_blank");
    }
}

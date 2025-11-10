// let btn=document.querySelector("#btn")
// let content=document.querySelector("#content")
// let voice=document.querySelector("#Doom")
// function speak(text){
//     let text_speak=new SpeechSynthesisUtterance(text)
//     text_speak.pitch=1;
//     text_speak.rate=1;
//     text_speak.volume=1;
  
//     window.speechSynthesis.speak(text_speak)

// }
let btn = document.querySelector("#btn");
let content = document.querySelector("#content");
let voice = document.querySelector("#Doom");

function speak(text) {
  let text_speak = new SpeechSynthesisUtterance(text);
  text_speak.pitch = 1;
  text_speak.rate = 1;
  text_speak.volume = 1;

  // Get available voices
  const voices = window.speechSynthesis.getVoices();

  // Pick a male voice if available
  const maleVoice = voices.find(v =>
    v.name.toLowerCase().includes("male") ||
    v.name.toLowerCase().includes("david") ||
    v.name.toLowerCase().includes("google uk english male") ||
    v.name.toLowerCase().includes("english united states")
  );

  // Assign the voice (fallback to default if no male voice found)
  text_speak.voice = maleVoice || voices[0];

  window.speechSynthesis.speak(text_speak);
}

function wishMe() {
  let day = new Date();
  let hours = day.getHours();

  if (hours >= 0 && hours < 12) {
    speak("Good Morning Sir");
  } else if (hours >= 12 && hours < 16) {
    speak("Good Afternoon Sir");
  } else {
    speak("Good Evening Sir");
  }
}

// Wait for voices to load before using them
window.speechSynthesis.onvoiceschanged = () => {
  wishMe();
};

// function wishMe(){
//     let day=new Data()
//     let hours = day.getHours()
//     if(hours>=0 && hours<12){
//         speak("Good Morning Sir")
//     }
//     else if(hours>=12 && hours <16){
//         speak("Good Evening Sir")
//     }

// }
// window.addEventListener('load',()=>{
//     wishMe()
// })
// For Speech Recognition
let speechRecognition=window.SpeechRecognition || window.webkitSpeechRecognition
//object for sr
let recognition = new speechRecognition()
recognition.onresult=(event)=>{
    let currentIndex=event.resultIndex
    let transcript=event.results[currentIndex][0].transcript
    //dispalying content on button
    content.innerText=transcript
    takecommand(transcript.toLowerCase())
}
//adding event to button for onclick events
btn.addEventListener("click",()=>{
    recognition.start()
    btn.style.display="none"
    voice.style.display="block"
})
//Taking Commands from User
function takecommand(message){
     btn.style.display="flex"
     voice.style.display="none"
    if(message.includes("hello") || message.includes("hey") ){
        speak("hello Mr justin how can i help you??")
    }
    else if(message.includes("who are you") ){
        speak("iam Jarvis , your virtual Assistant created by Justin Samuel")
    }
    else if(message.includes("open youtube")){
        speak("opening youtube..")
        window.open("https://www.youtube.com/","_blank")
    }
     else if(message.includes("open google")){
        speak("opening google...")
        window.open("https://www.google.com/","_blank")
    }
     else if(message.includes("open facebook")){
        speak("opening facebook...")
        window.open("https://www.facebook.com/","_blank")
    }
     else if(message.includes("open instagram")){
        speak("opening instagram...")
        window.open("https://www.instagram.com/","_blank")
    }
    else if(message.includes("open calculator")){
       speak("Opening Calculator...")
       window.open("calculator://")
    }
      else if(message.includes("open whatsapp")){
       speak("Opening whatsapp...")
       window.open("whatsapp://")
    }
      else if(message.includes("time")){
      let time=new Date().toLocaleString(undefined,{hour:"numeric",minute:"numeric"})
      speak(time)
      }
      else {
        window.open(`https://wwww.google.com/search?q=${message}`)
      }
    
}
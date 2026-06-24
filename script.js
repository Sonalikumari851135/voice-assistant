     const recognition = new(window.SpeechRecognition || window.
    webkitSpeechRecognition)();
    recognition.lang = "en-US";
    const btn = document.querySelector(".btn");
    btn.addEventListener("click",()=>{
        function speak(text){
            const spk = new SpeechSynthesisUtterance(text);
            window.speechSynthesis.speak(spk);
        }
    
    function commands(command){
        if(command.includes("open youtube")){
            speak("Opening youtube");
            window.open("https://www.youtube.com", "_blank");
        }
        else if(command.includes("open facebook")){
            speak("Opening facebook");
            window.open("https://www.facebook.com");
        }
       
        else if(command.includes("open instagram")){
            speak("Opening facebook");
            window.open("	https://www.instagram.com");
        }
        else if(command.includes("open snapchat")){
            speak("Opening facebook");
            window.open("https://www.snapchat.com");
        }
        else if(command.includes("open whatsApp")){
            speak("Opening facebook");
            window.open("https://web.whatsapp.com");
        }
        else if(command.includes("how are you")){
            speak("I AM GOOD  THANKS FOR ASKING WHAT ABOUT YOU");
            
        }
        else if(command.includes("do you love me")){
            speak("I am voice Assistant. I don't have feelings. But I can help You whenever you want.");
            
        }
        else if(command.includes("who are you")){
            speak("I am a Voice Assistant. created by Shalu Sinha's group.");
           
        }
        
        else {
            speak(`Searching ${command}`);
            const searchUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(command)}`;
            window.open(searchUrl, "_blank");
           
        }

    }
    speak("hello how can i help you");

    
    setTimeout(()=>{
        recognition.start();
    },2000);
    recognition.onresult=(event)=>{
        const command = event.results[0][0].transcript.toLowerCase();
        commands(command);
    }
});

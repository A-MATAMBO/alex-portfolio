(function() {
    // Memory storage for user name
    let userMemory = JSON.parse(localStorage.getItem("alex_memory")) || {};
    function saveMemory(key, val) { userMemory[key] = val; localStorage.setItem("alex_memory", JSON.stringify(userMemory)); }
    
    // ========== TYPING ANIMATION ==========
    const typingSpan = document.getElementById("typing");
    if(typingSpan) {
        const roles = ["Web Developer","App Developer","System Builder","Graphic Designer","Tech Innovator"];
        let idx = 0, charIdx = 0, isDeleting = false;
        function typeEffect() {
            const full = roles[idx];
            typingSpan.textContent = isDeleting ? full.substring(0, charIdx--) : full.substring(0, charIdx++);
            if (!isDeleting && charIdx === full.length) { isDeleting = true; setTimeout(typeEffect, 1400); return; }
            if (isDeleting && charIdx === 0) { isDeleting = false; idx = (idx+1)%roles.length; }
            setTimeout(typeEffect, isDeleting ? 50 : 100);
        }
        typeEffect();
    }

    // ========== SCROLL REVEAL ==========
    const revealItems = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => { if (entry.isIntersecting) entry.target.classList.add('active'); });
    }, { threshold: 0.15 });
    revealItems.forEach(el => observer.observe(el));

    // ========== SEARCH FUNCTIONS ==========
    window.openSearch = function() { document.getElementById("searchBox").style.top = "0"; };
    window.closeSearch = function() { document.getElementById("searchBox").style.top = "-100%"; };
    window.searchSite = function() {
        let query = document.getElementById("searchModalInput").value.toLowerCase().trim();
        const sections = ['about','projects','artwork','contact'];
        let matched = sections.find(s => query.includes(s));
        if (matched) document.getElementById(matched)?.scrollIntoView({ behavior: 'smooth' });
        else if (query.length) alert("🔍 Try: about, projects, artwork, contact");
        closeSearch();
    };
    window.navbarSearch = function(e) {
        if (e.key === 'Enter') {
            let val = e.target.value.toLowerCase().trim();
            const sections = ['about','projects','artwork','contact'];
            let found = sections.find(s => val.includes(s));
            if (found) document.getElementById(found)?.scrollIntoView({ behavior: 'smooth' });
            e.target.value = '';
        }
    };

    // ========== VIDEO MODAL ==========
    window.openVideo = function(videoPath) {
        const modal = document.getElementById("videoModal");
        const video = document.getElementById("demoVideo");
        const source = document.getElementById("videoSource");
        source.src = videoPath;
        video.load();
        modal.style.display = "flex";
        video.play().catch(e => console.log("Autoplay prevented:", e));
    };
    window.closeVideo = function() {
        const modal = document.getElementById("videoModal");
        const video = document.getElementById("demoVideo");
        video.pause();
        video.currentTime = 0;
        modal.style.display = "none";
    };

    // ========== CONTACT FORM ==========
    window.sendContactMessage = function() {
        const name = document.getElementById("contactName").value.trim();
        const email = document.getElementById("contactEmail").value.trim();
        const msg = document.getElementById("contactMsg").value.trim();
        if (!name || !email || !msg) {
            alert("Please fill all fields before sending.");
            return;
        }
        alert(`✅ Thank you ${name}! Your message has been sent. Alex will reply within 24 hours.`);
        // Clear form
        document.getElementById("contactName").value = "";
        document.getElementById("contactEmail").value = "";
        document.getElementById("contactMsg").value = "";
    };

    // ========== CHATBOT LOGIC ==========
    let chatDiv = document.getElementById("chatMessages");
    function addBotMessage(text) {
        let msg = document.createElement("div");
        msg.className = "bot-msg";
        msg.innerText = text;
        chatDiv.appendChild(msg);
        chatDiv.scrollTop = chatDiv.scrollHeight;
        return msg;
    }
    function addUserMessage(text) {
        let msg = document.createElement("div");
        msg.className = "user-msg";
        msg.innerText = text;
        chatDiv.appendChild(msg);
        chatDiv.scrollTop = chatDiv.scrollHeight;
    }

    window.deleteChatMessages = function() {
        if (chatDiv) {
            chatDiv.innerHTML = "";
            addBotMessage("👋 Hi! I'm ChatGPTlex, Alex's AI assistant. I know Alex Matambo's entire biography and can answer any general question. Try me!");
            speakMessage("Hi, I'm ChatGPTlex, Alex's AI assistant. I know Alex's entire biography and can answer any general question. Try me.");
        }
    };

    // Universal response engine (covers Alex bio + general knowledge)
    function universalResponse(userMessage) {
        let msg = userMessage.toLowerCase().trim();
        if (msg.match(/^(hello|hi|hey|good morning|howdy|sup|greetings|yo)$/i)) return "Hello! 👋 I'm ChatGPTlex. I know everything about Alex Matambo – his school, hobbies, projects, contacts, and can answer any world question. What would you like to know?";
        if (msg.match(/how are you|how do you do|what's up|how's it going/i)) return "I'm fully operational and ready to help! Ask me about Alex's secondary school, his hobbies like praying or coding, or the current president of Malawi.";
        if (msg.match(/thank|thanks|appreciate/i)) return "You're welcome! I'm here 24/7. Ask me anything else.";
        if (msg.includes("my name is")) { let name = msg.replace("my name is", "").trim(); if(name) saveMemory("name", name); return `Nice to meet you, ${name}! I'm ChatGPTlex. Ask me any question – from Alex's education to world history.`; }
        
        // Alex Matambo specific biography
        if (msg.match(/secondary school|saint kizito|malilana|seminary|where did alex go to school/i)) return "Alex completed his secondary education at Saint Kizito Minor Seminary in Dedza, Malilana. It's a well‑known Catholic seminary that shaped his discipline and values.";
        if (msg.match(/where does alex live|where is alex from|home village|dedza|mtakataka|nkosini|kachindamoto|msunduzeni|kanzingeni|airwing|senga bay|salima/i)) return "Alex's home village is in Dedza East, Mtakataka, Nkosini area. Traditional Authority Kachindamoto, Group Village Headman Msunduzeni, Kanzingeni village. He also stays at Salima, Senga Bay.";
        if (msg.match(/born|birthplace|chipoka|ngwena/i)) return "Alex Matambo was born in Chipoka, Salima district, under Traditional Authority Ngwena, near Lake Malawi.";
        if (msg.match(/university|mzuzu|bachelor|ict|education degree|what does alex study/i)) return "Alex is currently a student at Mzuzu University, pursuing a Bachelor of Education in Information and Communication Technology (ICT). He combines teaching skills with technical development.";
        if (msg.match(/projects|what projects|built|created|hospital system|mobile apps|portfolio/i)) return "Alex's main projects: 1) Hospital Management System – smart platform for patient records. 2) Personal Portfolio website – showcasing his skills. 3) Upcoming mobile apps – innovative solutions for healthcare and education. He also builds custom websites and systems.";
        if (msg.match(/contact|phone|email|whatsapp|reach alex|how to contact alex|call|message/i)) return "You can contact Alex via phone: +265 993 428 858 or +265 894 958 320. Email: alexmatambo078@gmail.com. You can also use the WhatsApp button on this site or fill out the contact form.";
        if (msg.match(/hobby|hobbies|what does alex like|free time|interests|praying|playing|chess|music|senga bay/i)) return "Alex enjoys praying (he values his faith), playing chess, coding, reading tech blogs, listening to Malawian music, and relaxing at Senga Bay. He also loves teaching ICT concepts.";
        if (msg.match(/president of malawi|who is the president|current president|malawi leader|chakwera/i)) return "As of 2026, the President of Malawi is Dr. Lazarus Chakwera. He took office in June 2020. The Vice President is Dr. Michael Usi.";
        if (msg.match(/skills|technologies|knows|languages|proficient in|what can alex do/i)) return "Alex is skilled in HTML, CSS, JavaScript, C programming, system design, responsive web development, full‑stack concepts, and UI/UX principles.";
        if (msg.match(/alex matambo|who is alex|tell me about alex|the owner of this site/i)) return "Alex Matambo is a web developer, system builder, and ICT student from Malawi. Born in Chipoka (Salima), secondary at Saint Kizito Minor Seminary (Dedza), now at Mzuzu University. He builds hospital systems, websites, and apps. Hobbies: praying, coding, chess, and Senga Bay.";
        
        // General knowledge
        if (msg.match(/black hole|event horizon|hawking radiation/i)) return "A black hole is a region of spacetime with extreme gravity. The event horizon is the 'point of no return'. Stephen Hawking theorized black holes emit Hawking radiation due to quantum effects.";
        if (msg.match(/quantum|superposition|entanglement|schrödinger/i)) return "Quantum mechanics describes nature at the smallest scales. Superposition allows a particle to be in multiple states at once. Entanglement links particles so that measuring one instantly affects the other.";
        if (msg.match(/artificial intelligence|ai|machine learning|neural network|deep learning|llm|gpt/i)) return "Artificial intelligence (AI) mimics human cognition. Machine learning is a subset where models learn from data. Large Language Models (LLMs) like GPT generate human‑like text. I'm an AI assistant!";
        if (msg.match(/blockchain|bitcoin|cryptocurrency|ethereum|web3|nft/i)) return "Blockchain is a decentralized, immutable ledger. Bitcoin was the first cryptocurrency. Ethereum introduced smart contracts. Web3 envisions a user‑owned internet.";
        if (msg.match(/malawi|warm heart of africa|lake malawi|malawi capital|lilongwe|mzuzu|chakwera/i)) return "Malawi is a landlocked country in southeast Africa, known as the 'Warm Heart of Africa'. Capital: Lilongwe. Lake Malawi is a UNESCO World Heritage site. Current president: Dr. Lazarus Chakwera. Alex was born in Chipoka, Salima.";
        if (msg.match(/capital of (france|japan|usa|brazil|india|germany|italy|spain|uk|canada|australia)/i)) {
            let caps = { france:"Paris", japan:"Tokyo", usa:"Washington, D.C.", brazil:"Brasília", india:"New Delhi", germany:"Berlin", italy:"Rome", spain:"Madrid", uk:"London", canada:"Ottawa", australia:"Canberra" };
            for (let [key, val] of Object.entries(caps)) if(msg.includes(key)) return `The capital of ${key.charAt(0).toUpperCase()+key.slice(1)} is ${val}.`;
        }
        if (msg.match(/pythagorean theorem|pythagoras|a² \+ b²|a squared plus b squared/i)) return "The Pythagorean theorem: in a right triangle, a² + b² = c², where c is the hypotenuse.";
        if (msg.match(/world war ii|ww2|hitler|nazi|holocaust|allies|axis/i)) return "World War II (1939‑1945) was a global conflict. The Axis (Germany, Italy, Japan) fought the Allies (UK, US, USSR, China). Hitler's Nazi regime committed the Holocaust.";
        
        // Fallback
        if (msg.length > 2) {
            return "That's an interesting question! 🤔 I'm ChatGPTlex. I can answer almost anything – from Alex's secondary school (Saint Kizito), his hobbies (praying, coding), current Malawi president (Lazarus Chakwera), to science and history. Could you rephrase? Or ask something like 'What are Alex's projects?' or 'What is quantum entanglement?' I'm here to help!";
        }
        return "I'm ChatGPTlex. Ask me anything – Alex's education, contacts, president of Malawi, black holes, or your homework. What would you like to know?";
    }

    async function sendMessage() {
        let input = document.getElementById("chatInput");
        let userText = input.value.trim();
        if (!userText) return;
        addUserMessage(userText);
        input.value = "";
        const thinkingMsg = addBotMessage("🤔 ChatGPTlex is thinking...");
        setTimeout(() => {
            thinkingMsg.remove();
            let reply = universalResponse(userText);
            addBotMessage(reply);
            speakMessage(reply);
        }, 300);
    }

    function speakMessage(text) {
        if ('speechSynthesis' in window) {
            window.speechSynthesis.cancel();
            let utterance = new SpeechSynthesisUtterance(text);
            utterance.lang = 'en-US';
            utterance.rate = 0.95;
            utterance.pitch = 1.0;
            window.speechSynthesis.speak(utterance);
        }
    }

    window.startVoiceInput = function() {
        if (!('webkitSpeechRecognition' in window || 'SpeechRecognition' in window)) {
            alert("Voice recognition not supported. Please use Chrome, Edge, or Safari.");
            return;
        }
        const SpeechRecog = window.SpeechRecognition || window.webkitSpeechRecognition;
        const recognition = new SpeechRecog();
        recognition.lang = "en-US";
        recognition.interimResults = false;
        const micBtn = document.querySelector(".mic-btn");
        const originalHTML = micBtn.innerHTML;
        micBtn.innerHTML = "<i class='fas fa-microphone-slash'></i>";
        micBtn.style.background = "#ff4444";
        recognition.start();
        recognition.onresult = (event) => {
            let transcript = event.results[0][0].transcript;
            document.getElementById("chatInput").value = transcript;
            sendMessage();
            micBtn.innerHTML = originalHTML;
            micBtn.style.background = "";
        };
        recognition.onerror = () => { alert("Voice error. Please check microphone permissions."); micBtn.innerHTML = originalHTML; micBtn.style.background = ""; };
        recognition.onend = () => { micBtn.innerHTML = originalHTML; micBtn.style.background = ""; };
    };

    window.toggleChat = function() {
        const box = document.getElementById("chatbotBox");
        if (box.style.display === "flex") {
            box.style.display = "none";
        } else {
            box.style.display = "flex";
            if (chatDiv.children.length === 0) {
                addBotMessage("👋 Hi! I'm ChatGPTlex, Alex's AI assistant. I know Alex Matambo's entire biography and can answer any general question. Try me!");
                speakMessage("Hi, I'm ChatGPTlex, Alex's AI assistant. I know Alex's entire biography and can answer any general question. Try me.");
            }
        }
    };
    window.sendMessage = sendMessage;
})();
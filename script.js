document.addEventListener('DOMContentLoaded', () => {
    
    // Create soft, scattered fireflies
    const firefliesContainer = document.getElementById('fireflies');
    for (let i = 0; i < 30; i++) {
        let fly = document.createElement('div');
        fly.className = 'firefly';
        
        let size = Math.random() * 4 + 2;
        fly.style.width = size + 'px';
        fly.style.height = size + 'px';

        fly.style.left = Math.random() * 100 + 'vw';
        fly.style.top = Math.random() * 100 + 'vh';
        
        fly.style.animationDuration = (Math.random() * 5 + 5) + 's';
        fly.style.animationDelay = (Math.random() * 5) + 's';
        
        firefliesContainer.appendChild(fly);
    }

    const storyText = [
        "Tarana...",
        "I am so, so sorry, my Sona. 😔",
        "I'm an absolute idiot. I didn't take my phone outside with me.",
        "Because of my foolishness, I couldn't reply to you...",
        "And I hate the thought of keeping you waiting.",
        "My heart is always with you.",
        "Even when I'm not looking at my phone, I'm thinking of my Kuchu Puchu. ❤️",
        "I miss you so much right now. If I could, I'd hug you tightly...",
        "I would give you a million kisses to make it up to you. 💋",
        "Please don't be mad at this idiot of yours.",
        "Through highs and lows, I belong to you forever. 🫂",
        "I love you infinitely."
    ];

    const introScreen = document.getElementById('intro-screen');
    const storyContainer = document.getElementById('story-container');
    const finalAction = document.getElementById('final-action');
    const bgMusic = document.getElementById('bg-music');
    const forgiveBtn = document.getElementById('forgive-btn');

    let isPlaying = false;

    // Start Sequence
    introScreen.addEventListener('click', () => {
        if (!isPlaying) {
            isPlaying = true;
            
            // Play audio slowly fading in (if possible, else just play)
            bgMusic.currentTime = 232; // 3 mins 52s
            bgMusic.volume = 0.5;
            bgMusic.play().catch(e => console.log("Audio play failed", e));
            
            // Fade out intro
            introScreen.style.opacity = '0';
            setTimeout(() => {
                introScreen.style.display = 'none';
                startStory();
            }, 2000);
        }
    });

    function startStory() {
        let currentLineIndex = 0;

        function showNextLine() {
            if (currentLineIndex >= storyText.length) {
                // Show final button
                setTimeout(() => {
                    finalAction.classList.add('visible');
                }, 1000);
                return;
            }

            const p = document.createElement('p');
            p.className = 'story-line';
            p.innerHTML = storyText[currentLineIndex];
            storyContainer.appendChild(p);

            // Animate In
            setTimeout(() => {
                p.classList.add('visible');
            }, 100);

            // Time to keep it on screen depends on word count roughly
            let words = storyText[currentLineIndex].split(" ").length;
            let displayTime = Math.max(3000, words * 400 + 1000); // Wait minimum 3s, or scaled by length

            // Animate Out
            setTimeout(() => {
                p.classList.remove('visible');
                p.classList.add('fade-up');
                
                // Remove from DOM after transition
                setTimeout(() => {
                    p.remove();
                }, 3000);

                // Queue next line while this one fades out
                currentLineIndex++;
                showNextLine();

            }, displayTime);
        }

        // Start the loop
        showNextLine();
    }

    // Forgive Button Interaction
    forgiveBtn.addEventListener('click', () => {
        forgiveBtn.innerHTML = "Thank you, I love you 💕";
        forgiveBtn.style.background = "rgba(255, 143, 163, 0.4)";
        forgiveBtn.style.borderColor = "#ff4d6d";

        // Burst of huge glowing particles
        for(let i=0; i<40; i++) {
            createExplodingHeart();
        }
    });

    function createExplodingHeart() {
        const h = document.createElement('div');
        h.innerHTML = ['❤️', '✨', '💖', '💋'][Math.floor(Math.random() * 4)];
        h.style.position = 'fixed';
        h.style.left = '50%';
        h.style.top = '80%';
        h.style.fontSize = (Math.random() * 25 + 15) + 'px';
        h.style.pointerEvents = 'none';
        h.style.zIndex = '1000';
        h.style.transform = 'translate(-50%, -50%)';
        
        let angle = Math.random() * Math.PI * 2;
        let velocity = Math.random() * 15 + 5;
        let vx = Math.cos(angle) * velocity;
        let vy = Math.sin(angle) * velocity - 5; // initial upward bias

        document.body.appendChild(h);

        let x = window.innerWidth / 2;
        let y = window.innerHeight * 0.8;
        let op = 1;

        function animateHeart() {
            x += vx;
            y += vy;
            vy += 0.2; // gravity down
            op -= 0.01;

            h.style.left = x + 'px';
            h.style.top = y + 'px';
            h.style.opacity = op;
            h.style.transform = `translate(-50%, -50%) rotate(${x}deg)`;

            if (op > 0) {
                requestAnimationFrame(animateHeart);
            } else {
                h.remove();
            }
        }
        requestAnimationFrame(animateHeart);
    }
});

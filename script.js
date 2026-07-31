let isAnimating = false;
let candleBlown = false;

// 1. First Screen Animation
function playAnimationsAndOpenBook() {
    if (isAnimating) return;
    isAnimating = true;

    let cover = document.getElementById('bookCoverView');
    let overlay = document.getElementById('animationOverlay');
    let animIcon = document.getElementById('animIcon');
    let audio = document.getElementById('voiceAudio');
    let page = document.getElementById('bookPageView');
    let text = document.getElementById('letterText');

    cover.style.display = 'none';
    overlay.style.display = 'flex';

    // Step 1: Wink Animation
    animIcon.innerHTML = '<img src="wink.gif" style="width: 150px; border-radius: 50%;">';
    animIcon.style.animation = 'popIn 0.5s forwards';

    // Step 2: 1 Second baad Kiss Emoji Animation aur Audio
    setTimeout(() => {
        animIcon.style.animation = 'none'; 
        void animIcon.offsetWidth; // Refresh animation
        
        animIcon.innerHTML = '💋';
        animIcon.style.opacity = '1';
        animIcon.style.animation = 'kissPop 1.5s forwards';
        
        audio.play().catch(e => console.log("Audio play error:", e));
    }, 1000);

    // Step 3: Overlay hide and show Book
    setTimeout(() => {
        overlay.style.display = 'none';
        page.style.display = 'block';
        setTimeout(() => { text.classList.add('show'); }, 200);
    }, 3000);
}

// 2. Double Tap to go to Cake Page
function goToCakePage(event) {
    event.stopPropagation();
    let letterPage = document.getElementById('bookPageView');
    let cakePage = document.getElementById('cakePageView');

    letterPage.style.display = 'none';
    cakePage.style.display = 'block';
}

// 3. Wipe/Touch to blow candle
function blowCandle() {
    if (candleBlown) return;
    candleBlown = true; 

    // Voice Audio ko band karna
    let voiceAudio = document.getElementById('voiceAudio');
    voiceAudio.pause();
    voiceAudio.currentTime = 0;

    // Candle bujhana
    document.getElementById('candleFlame').style.display = 'none';
    document.getElementById('wipeText').innerHTML = 'Happy Girlfriend Day! ❤️';
    
    // Love Audio play karna
    let loveAudio = document.getElementById('loveAudio');
    loveAudio.play();

    loveAudio.onended = function() {
        let fader = document.getElementById('blackFader');
        fader.style.display = 'block';
        
        setTimeout(() => {
            fader.style.opacity = '1';
            
            setTimeout(() => {
                document.getElementById('mainScreen').style.display = 'none';
                document.getElementById('spotifyPageView').style.display = 'flex';
                
                fader.style.opacity = '0';
                setTimeout(() => { fader.style.display = 'none'; }, 300);
            }, 300); 
        }, 50);
    };
}

// 4. Spotify Player Logic
let isPlaying = false;
let spotifyAudio = document.getElementById('spotifyAudio');

function togglePlay() {
    let playBtn = document.getElementById('playBtn');
    
    if (isPlaying) {
        spotifyAudio.pause();
        playBtn.innerHTML = '▶️';
    } else {
        spotifyAudio.play();
        playBtn.innerHTML = '⏸️';
    }
    isPlaying = !isPlaying;
}

spotifyAudio.ontimeupdate = function() {
    let percentage = (spotifyAudio.currentTime / spotifyAudio.duration) * 100;
    document.getElementById('progressFill').style.width = percentage + '%';
};

// 5. HEART ZOOM ANIMATION (Jab Spotify gaana khatam hoga)
spotifyAudio.onended = function() {
    // Background black ho jayega aur ek dil aayega
    let heartScreen = document.getElementById('heartEndScreen');
    let endHeart = document.getElementById('endHeart');
    
    heartScreen.style.display = 'flex'; // End screen show karna

    // 0.1 second baad dil ko zoom in karna shuru karo
    setTimeout(() => {
        endHeart.style.transform = 'scale(150)'; // 150 guna bada!
    }, 100);
};// 5. HEART ZOOM ANIMATION (Jab Spotify gaana khatam hoga)
spotifyAudio.onended = function() {
    let heartScreen = document.getElementById('heartEndScreen');
    let endHeart = document.getElementById('endHeart');
    let finalMsg = document.getElementById('finalRomanticText'); // Naya text element
    
    heartScreen.style.display = 'flex'; // End screen show karna

    // 0.1 second baad dil ko zoom in karna shuru karo
    setTimeout(() => {
        endHeart.style.transform = 'scale(150)'; // 150 guna bada!
    }, 100);

    // 2.6 seconds baad (jab dil poora zoom ho jaye), Text ko fade in karo
    setTimeout(() => {
        finalMsg.style.opacity = '1';
    }, 2600);
};
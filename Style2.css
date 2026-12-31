@import url('https://fonts.googleapis.com/css2?family=Great+Vibes&family=Playfair+Display:wght@400;500;600;700&family=Poppins:wght@300;400;500;600&display=swap');

:root {
    --rose: #e83e78;
    --deep-rose: #a91d55;
    --pink: #ff75a5;
    --text: #74334f;
    --white: #fff;
}

* {
    box-sizing: border-box;
}

html {
    scroll-behavior: smooth;
}

body {
    margin: 0;
    min-height: 100vh;
    min-height: 100svh;
    padding: 45px 18px 100px;

    display: flex;
    align-items: center;
    justify-content: center;

    overflow-x: hidden;
    position: relative;

    font-family: 'Poppins', sans-serif;
    color: var(--text);

    background: linear-gradient(
        135deg,
        #ffe1ea,
        #ffd0e4,
        #eed9ff,
        #ffe8f0
    );

    background-size: 400% 400%;
    animation: romanticBackground 16s ease infinite;
}

body::before,
body::after {
    content: "";
    position: fixed;
    width: 380px;
    height: 380px;
    border-radius: 50%;
    filter: blur(85px);
    opacity: 0.35;
    pointer-events: none;
    z-index: 0;
}

body::before {
    top: -150px;
    left: -130px;
    background: #ff78ad;
}

body::after {
    right: -130px;
    bottom: -150px;
    background: #bd8cff;
}

/* Main card */

.container {
    width: 100%;
    max-width: 670px;
    padding: 55px 45px;
    position: relative;
    z-index: 2;
    text-align: center;

    background: rgba(255, 255, 255, 0.68);
    border: 1px solid rgba(255, 255, 255, 0.9);
    border-radius: 34px;

    box-shadow:
        0 20px 65px rgba(165, 45, 95, 0.17),
        inset 0 0 30px rgba(255, 255, 255, 0.35);

    backdrop-filter: blur(18px);
    -webkit-backdrop-filter: blur(18px);

    animation: cardEntrance 1.1s ease both;
}

.container::before {
    content: "";
    position: absolute;
    top: 0;
    left: 15%;
    width: 70%;
    height: 3px;

    background: linear-gradient(
        90deg,
        transparent,
        #ff70a6,
        #fff,
        #ff70a6,
        transparent
    );
}

/* Typography */

.eyebrow {
    font-size: 12px;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 3px;
    color: #c04d7c;
}

h1,
h2 {
    font-family: 'Great Vibes', cursive;
    font-weight: 400;
    color: var(--deep-rose);
}

h1 {
    font-size: clamp(48px, 8vw, 75px);
    line-height: 1.2;
    margin: 18px 0 25px;
    text-shadow: 0 5px 20px rgba(255, 110, 165, 0.25);
}

h2 {
    font-size: clamp(38px, 7vw, 54px);
    margin: 10px 0 18px;
}

.message,
.secret-message p {
    font-family: 'Playfair Display', serif;
    font-size: 18px;
    line-height: 1.95;
    margin: 0 auto 28px;
    max-width: 530px;
}

.signature {
    font-family: 'Great Vibes', cursive;
    font-size: 31px;
    color: var(--rose);
    margin: 10px 0 30px;
}

/* Gift */

.gift {
    font-size: 90px;
    display: inline-block;
    animation: giftFloat 3s ease-in-out infinite;
    filter: drop-shadow(0 10px 15px rgba(255, 65, 130, 0.2));
}

/* Buttons */

.btn {
    display: inline-flex;
    justify-content: center;
    align-items: center;
    gap: 8px;

    min-height: 56px;
    padding: 16px 32px;

    border: 0;
    border-radius: 50px;
    cursor: pointer;

    background: linear-gradient(
        135deg,
        #ff85b2,
        #f43f83,
        #d92768
    );

    color: #fff;
    text-decoration: none;
    font-family: 'Poppins', sans-serif;
    font-size: 15px;
    font-weight: 600;

    box-shadow: 0 10px 28px rgba(232, 62, 120, 0.3);

    transition:
        transform 0.3s ease,
        box-shadow 0.3s ease;
}

.btn:hover {
    transform: translateY(-4px);
    box-shadow: 0 16px 35px rgba(232, 62, 120, 0.42);
}

.btn:active {
    transform: scale(0.97);
}

.btn:disabled {
    opacity: 0.8;
    cursor: default;
}

.btn:focus-visible,
.music-toggle:focus-visible,
.back-link:focus-visible {
    outline: 3px solid #8b174b;
    outline-offset: 4px;
}

/* Music button */

.music-toggle {
    position: fixed;
    bottom: 22px;
    right: 22px;
    z-index: 20;

    padding: 13px 20px;
    border: 1px solid rgba(255, 255, 255, 0.8);
    border-radius: 50px;

    background: rgba(255, 255, 255, 0.9);
    color: var(--deep-rose);

    font-family: 'Poppins', sans-serif;
    font-size: 13px;
    font-weight: 600;

    box-shadow: 0 8px 25px rgba(165, 45, 95, 0.2);
    cursor: pointer;

    transition: transform 0.25s ease;
}

.music-toggle:hover {
    transform: translateY(-3px);
}

/* Floating hearts */

#hearts-container,
#confetti-container {
    position: fixed;
    inset: 0;
    overflow: hidden;
    pointer-events: none;
    z-index: 1;
}

#confetti-container {
    z-index: 5;
}

.floating-heart {
    position: absolute;
    bottom: -60px;
    pointer-events: none;
    animation: floatHeart linear forwards;
}

/* Birthday cake */

.cake-section {
    margin: 30px 0;
    padding: 25px 10px;
    border-radius: 25px;
    background: rgba(255, 235, 244, 0.65);
}

.cake-scene {
    width: 260px;
    height: 240px;
    margin: 0 auto;
    position: relative;
}

.cake {
    position: absolute;
    left: 30px;
    bottom: 25px;
    width: 200px;
    height: 110px;
    z-index: 2;
}

.cake-layer {
    position: absolute;
    left: 0;
    width: 200px;
    height: 55px;
    border-radius: 12px;
    background: linear-gradient(
        90deg,
        #f18ab0,
        #ffbdd2,
        #f18ab0
    );
    border: 2px solid #e8759e;
}

.cake-layer-top {
    top: 0;
}

.cake-layer-bottom {
    bottom: 0;
    background: linear-gradient(
        90deg,
        #f6a5c0,
        #ffd2df,
        #f6a5c0
    );
}

.cake-top {
    position: absolute;
    top: -16px;
    left: 0;
    width: 200px;
    height: 40px;
    border-radius: 50%;
    background: #fff0f5;
    border: 3px solid #ffb2cf;
    z-index: 4;
}











































.flame {
    position: absolute;
    bottom: 100%;
    left: 50%;
    width: 17px;
    height: 25px;
    margin-bottom: 4px;

    background: linear-gradient(
        #fff2a2,
        #ff9e42,
        #ff7429
    );
    border-radius: 50% 50% 45% 45%;
    transform: translateX(-50%);
    transform-origin: bottom center;
    box-shadow: 0 0 20px #ffba47;
    animation: flameFlicker 0.6s ease-in-out infinite alternate;
}

.cake-scene.blown .flame {
    display: none;
}

.cake-instruction {
    font-family: 'Playfair Display', serif;
    font-size: 17px;
    margin: 8px 0 20px;
}

/* Revealed message */

.secret-message {
    margin-top: 30px;
    padding: 25px 20px;
    border-radius: 24px;

    background: rgba(255, 231, 242, 0.8);
    border: 1px solid #ffd1e4;

    animation: cardEntrance 0.8s ease both;
}

.secret-message[hidden] {
    display: none;
}

.secret-message p {
    font-size: 17px;
}

.back-link {
    display: inline-block;
    margin-top: 25px;
    color: var(--deep-rose);
    font-size: 13px;
    font-weight: 500;
    text-decoration: none;
}

.back-link:hover {
    text-decoration: underline;
}

/* Confetti */

.confetti {
    position: absolute;
    top: -25px;
    width: 10px;
    height: 16px;
    animation: confettiFall linear forwards;
}

/* Animations */

@keyframes romanticBackground {
    0%, 100% {
        background-position: 0% 50%;
    }

    50% {
        background-position: 100% 50%;
    }
}

@keyframes cardEntrance {
    from {
        opacity: 0;
        transform: translateY(35px) scale(0.97);
    }

    to {
        opacity: 1;
        transform: translateY(0) scale(1);
    }
}

@keyframes giftFloat {
    0%, 100% {
        transform: translateY(0) rotate(-4deg);
    }

    50% {
        transform: translateY(-14px) rotate(5deg);
    }
}

@keyframes floatHeart {
    0% {
        transform: translate(0, 0) rotate(0deg);
        opacity: 0;
    }

    10% {
        opacity: 0.85;
    }

    85% {
        opacity: 0.7;
    }

    100% {
        transform:
            translate(var(--drift), -115vh)
            rotate(30deg);
        opacity: 0;
    }
}



@keyframes flameFlicker {
    from {
        transform: translateX(-50%) scale(0.9) rotate(-5deg);
    }

    to {
        transform: translateX(-50%) scale(1.1) rotate(5deg);
    }
}

@keyframes confettiFall {
    from {
        transform: translateY(0) rotate(0deg);
        opacity: 1;
    }

    to {
        transform: translateY(115vh) rotate(720deg);
        opacity: 0;
    }
}

/* Mobile */

@media (max-width: 600px) {
    body {
        padding: 25px 14px 90px;
    }

    .container {
        padding: 40px 22px;
        border-radius: 27px;
    }

    .gift {
        font-size: 75px;
    }

    h1 {
        font-size: 50px;
    }

    .message {
        font-size: 16px;
        line-height: 1.85;
    }

    .signature {
        font-size: 27px;
    }

    .btn {
        padding: 15px 23px;
        font-size: 13px;
    }

    .music-toggle {
        bottom: 14px;
        right: 14px;
    }
}

@media (prefers-reduced-motion: reduce) {
    *,
    *::before,
    *::after {
        animation-duration: 0.01ms !important;
        animation-iteration-count: 1 !important;
        transition-duration: 0.01ms !important;
    }
}

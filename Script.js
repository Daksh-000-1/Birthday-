document.addEventListener("DOMContentLoaded", () => {

    "use strict";

    const song = document.getElementById("song");
    const musicToggle = document.getElementById("music-toggle");

    const heartsContainer =
        document.getElementById("hearts-container");

    const confettiContainer =
        document.getElementById("confetti-container");

    const surpriseButton =
        document.getElementById("surprise-btn");

    const blowButton =
        document.getElementById("blow-btn");

    const cakeScene =
        document.getElementById("cake-scene");

    const secretMessage =
        document.getElementById("secret-message");

    const cakeInstruction =
        document.getElementById("cake-instruction");

    const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;


    /* ===================================
       🎵 AUTOMATIC BACKGROUND MUSIC
    =================================== */

    if (song) {

        song.volume = 1.0;
        song.loop = true;
        song.autoplay = true;
        song.preload = "auto";

        async function playMusic() {
            if (!song.paused) return;

            try {
                await song.play();

                console.log("💗 Music started successfully!");

                if (musicToggle) {
                    musicToggle.textContent = "⏸️ Pause Music";
                }

            } catch (error) {

                console.warn(
                    "Automatic music playback failed:",
                    error.name,
                    error.message
                );

                if (error.name === "NotAllowedError") {
                    console.log(
                        "Browser requires user interaction before playing audio."
                    );
                }

            }
        }

        // Attempt to play immediately after DOM loads
        playMusic();

        // Retry when audio is ready
        song.addEventListener("canplay", () => {
            if (song.paused) {
                playMusic();
            }
        }, { once: true });

        // Retry when the entire page finishes loading
        if (document.readyState === "complete") {
            playMusic();
        } else {
            window.addEventListener("load", playMusic, {
                once: true
            });
        }

        // Retry when visitor returns to the page
        document.addEventListener("visibilitychange", () => {
            if (!document.hidden && song.paused) {
                playMusic();
            }
        });

        // Keep the existing music button functional
        if (musicToggle) {

            musicToggle.addEventListener("click", async () => {

                if (song.paused) {
                    await playMusic();
                } else {
                    song.pause();
                }

            });

            song.addEventListener("play", () => {
                musicToggle.textContent = "⏸️ Pause Music";
            });

            song.addEventListener("pause", () => {
                musicToggle.textContent = "▶️ Play Music";
            });

        }

    }


    /* ===================================
       💗 FLOATING HEARTS
    =================================== */

    const heartEmojis = [
        "💗", "💖", "💕", "💞", "💓", "💝"
    ];

    function createHeart() {

        if (!heartsContainer || reduceMotion) return;

        const heart = document.createElement("span");

        heart.className = "floating-heart";

        heart.textContent = heartEmojis[
            Math.floor(Math.random() * heartEmojis.length)
        ];

        heart.style.left =
            Math.random() * 100 + "%";

        heart.style.fontSize =
            (15 + Math.random() * 23) + "px";

        const duration = 7 + Math.random() * 5;

        heart.style.animationDuration =
            duration + "s";

        heart.style.setProperty(
            "--drift",
            ((Math.random() - 0.5) * 180) + "px"
        );

        heartsContainer.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, duration * 1000 + 100);

    }

    if (heartsContainer && !reduceMotion) {

        for (let i = 0; i < 10; i++) {
            setTimeout(createHeart, i * 180);
        }

        setInterval(createHeart, 700);

    }


    /* ===================================
       🚪 HOME PAGE TRANSITION
    =================================== */

    if (surpriseButton) {

        surpriseButton.addEventListener("click", event => {

            const destination =
                surpriseButton.getAttribute("href");

            // Prevent navigating to an invalid path.
            if (!destination) {
                event.preventDefault();

                console.error(
                    "Birthday page link is missing."
                );

                return;
            }

            if (reduceMotion) return;

            event.preventDefault();

            surpriseButton.textContent =
                "A Little Magic Awaits... 💗";

            const card =
                document.querySelector(".home-card");

            if (card) {

                card.style.transition =
                    "opacity 0.7s ease, transform 0.7s ease";

                card.style.opacity = "0";

                card.style.transform = "scale(1.05)";

            }

            setTimeout(() => {
                window.location.href = destination;
            }, 750);

        });

    }


    /* ===================================
       🎉 CONFETTI CELEBRATION
    =================================== */

    function launchConfetti() {

        if (!confettiContainer || reduceMotion) return;

        const colors = [
            "#ff5c9a",
            "#ffd166",
            "#b388ff",
            "#ff85b2",
            "#ffffff",
            "#78fbd3"
        ];

        for (let i = 0; i < 110; i++) {

            const piece =
                document.createElement("span");

            piece.className = "confetti";

            piece.style.left =
                Math.random() * 100 + "%";

            piece.style.backgroundColor =
                colors[
                    Math.floor(
                        Math.random() * colors.length
                    )
                ];

            piece.style.animationDuration =
                (3 + Math.random() * 3) + "s";

            piece.style.animationDelay =
                (Math.random() * 1.5) + "s";

            piece.style.width =
                (6 + Math.random() * 7) + "px";

            confettiContainer.appendChild(piece);

            setTimeout(() => {
                piece.remove();
            }, 8000);

        }

    }


    /* ===================================
       🕯️ BLOW OUT BIRTHDAY CANDLES
    =================================== */

    if (blowButton && cakeScene && secretMessage) {

        blowButton.addEventListener("click", () => {

            cakeScene.classList.add("blown");

            blowButton.textContent =
                "Your Wish Is on Its Way! 💝";

            blowButton.disabled = true;

            if (cakeInstruction) {

                cakeInstruction.textContent =
                    "May all your beautiful wishes come true! 🌠";

            }

            launchConfetti();

            setTimeout(() => {

                secretMessage.hidden = false;

                secretMessage.scrollIntoView({
                    behavior: reduceMotion
                        ? "auto"
                        : "smooth",

                    block: "nearest"
                });

            }, reduceMotion ? 0 : 650);

        });

    }

});

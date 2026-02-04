import anime from 'https://unpkg.com/animejs@3.2.1/lib/anime.es.js';

// Helper function to get a random number
const getRandomNumber = (num) => {
    return Math.floor(Math.random() * (num + 1));
};

// Helper function for anime.js animations
const animateMove = (element, prop, pixels) =>
    anime({
        targets: element,
        [prop]: `${pixels}px`,
        easing: "easeOutCirc",
        duration: 500,
    });

// Mobile logic: window width is less than 500px
if (window.innerWidth < 500) {
    document.getElementById("noButton").addEventListener("click", function () {
          var yesButton = document.querySelector(
            'button[onclick*="thankyou.html"]'
          );
          var currentFontSize = parseInt(
            window.getComputedStyle(yesButton).fontSize
          );
          yesButton.style.fontSize = currentFontSize + 10 + "px"; // Increase font size by 5px
        });
}
// Desktop logic: window width is 500px or greater
else {
    const noButton = document.getElementById("noButton");
    
    // Crucial: Set position to absolute so top/left properties can be animated
    // Also set z-index to ensure it appears above other elements if it moves over them
    noButton.style.position = 'absolute';
    noButton.style.zIndex = '1000'; // Ensure it's on top

    noButton.addEventListener("mouseover", function() {
        console.log("mouseover - desktop runaway");
        // Calculate new random position for the button
        const top = getRandomNumber(window.innerHeight - this.offsetHeight);
        const left = getRandomNumber(window.innerWidth - this.offsetWidth);

        // Animate the button to the new position
        animateMove(this, "top", top).play();
        animateMove(this, "left", left).play();
    });
}

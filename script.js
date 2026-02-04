import anime from 'https://unpkg.com/animejs@3.2.1/lib/anime.es.js';

const getRandomNumber = (num) => {
    return Math.floor(Math.random() * (num + 1));
};

const animateMove = (element, prop, pixels) =>
    anime({
        targets: element,
        [prop]: `${pixels}px`,
        easing: "easeOutCirc",
        duration: 500,
    });

if (window.innerWidth < 500) {
    document.getElementById("noButton").addEventListener("click", function () {
          var yesButton = document.querySelector(
            'button[onclick*="thankyou.html"]'
          );
          var currentFontSize = parseInt(
            window.getComputedStyle(yesButton).fontSize
          );
          yesButton.style.fontSize = currentFontSize + 10 + "px";
        });
}

else {
    const noButton = document.getElementById("noButton");
    
    noButton.style.position = 'absolute';
    noButton.style.zIndex = '1000'; 

    noButton.addEventListener("mouseover", function() {
        console.log("mouseover - desktop runaway");
        const top = getRandomNumber(window.innerHeight - this.offsetHeight);
        const left = getRandomNumber(window.innerWidth - this.offsetWidth);

        animateMove(this, "top", top).play();
        animateMove(this, "left", left).play();
    });
}

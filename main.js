const left = document.getElementById('left');
const right = document.getElementById('right');
const front = document.getElementById('front');
const back = document.getElementById('back');
const gammaMeter = document.getElementById('gammaMeter');
const betaMeter = document.getElementById('betaMeter');
const alphaMeter = document.getElementById('alphaMeter');

window.addEventListener('deviceorientation', (e) => {
        const { alpha, beta, gamma } = e;
        
        if (e.gamma < -20) {
                left.style.backgroundColor = 'red';
        } else {
                left.style.backgroundColor = '';
        }

        if (e.gamma > 20) {
                right.style.backgroundColor = 'red';
        } else {
                right.style.backgroundColor = '';
        }

        if (e.beta < -20) {
                front.style.backgroundColor = 'red';
        } else {
                front.style.backgroundColor = '';
        }

        if (e.beta > 20) {
                back.style.backgroundColor = 'red';
        } else {
                back.style.backgroundColor = '';
        }
        
        line2.style.transform = `translateX(-50%) rotate(${-e.alpha}deg)`;

        gammaMeter.textContent = `Gamma: ${e.gamma}`;
        betaMeter.textContent = `Beta: ${e.beta}`;
        alphaMeter.textContent = `Alpha: ${e.alpha}`;
});

window.addEventListener('deviceorientationabsolute', (e) => {

        const degrees = e.webkitCompassHeading ?? e.alpha;

        line.style.transform = `translateX(-50%) rotate(${degrees}deg)`;
});
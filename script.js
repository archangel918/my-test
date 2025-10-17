const solarSystem = document.querySelector('.solar-system');

const planets = [
    { name: 'mercury', color: '#a9a9a9', size: 10, orbitRadius: 60, speed: 0.02 },
    { name: 'venus', color: '#e6e6e6', size: 20, orbitRadius: 90, speed: 0.015 },
    { name: 'earth', color: '#6aadd6', size: 22, orbitRadius: 130, speed: 0.01 },
    { name: 'mars', color: '#c1440e', size: 15, orbitRadius: 170, speed: 0.008 },
    { name: 'jupiter', color: '#d8ca9d', size: 40, orbitRadius: 230, speed: 0.005 },
    { name: 'saturn', color: '#ead6b8', size: 35, orbitRadius: 290, speed: 0.004 },
    { name: 'uranus', color: '#b5d8e6', size: 28, orbitRadius: 350, speed: 0.003 },
    { name: 'neptune', color: '#3f54ba', size: 26, orbitRadius: 400, speed: 0.002 }
];

const orbitElements = [];

planets.forEach(planet => {
    const planetElement = document.createElement('div');
    planetElement.classList.add('planet', planet.name);
    planetElement.style.width = `${planet.size}px`;
    planetElement.style.height = `${planet.size}px`;
    planetElement.style.backgroundColor = planet.color;

    const orbitElement = document.createElement('div');
    orbitElement.classList.add('orbit');
    orbitElement.style.width = `${planet.orbitRadius * 2}px`;
    orbitElement.style.height = `${planet.orbitRadius * 2}px`;

    orbitElement.appendChild(planetElement);
    solarSystem.appendChild(orbitElement);
    orbitElements.push(orbitElement);
});

let angle = 0;
function animate() {
    angle += 0.1;
    planets.forEach((planet, index) => {
        const orbit = orbitElements[index];
        orbit.style.transform = `translate(-50%, -50%) rotate(${angle * planet.speed * 100}deg)`;
    });
    requestAnimationFrame(animate);
}

animate();
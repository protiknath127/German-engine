// Simulating data you would get from a Car API
const carData = [
    {
        brand: "Porsche",
        model: "911 Carrera",
        specs: "379 HP | Porsche 911 camera options include official Porsche Tequipment dashcams for recording drives, as well as aftermarket backup camera kits (e.g., Beat-Sonic, Emerald Integrations) for older 991/997 models lacking them. These solutions offer high-definition video, app connectivity, and seamless integration with the Porsche Communication Management (PCM) screen | 0-60 in 4.0s",
        image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=800&q=80"
    },
    {
        brand: "BMW",
        model: "M4 Competition",
        specs: "The 2025 BMW M4 Competition is a high-performance luxury coupe (and convertible) featuring a 3.0L twin-turbo I6 engine producing up to 523 horsepower (in newer models), an 8-speed automatic transmission, and available M xDrive all-wheel drive. It offers faster acceleration (0-60 mph in ~3 seconds) and enhanced, tighter handling compared to the standard M4.",
        image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=800&q=80"
    },
    {
        brand: "Mercedes-Benz",
        model: "AMG GT",
        specs: "The Mercedes-AMG GT is a series of 2-door sports cars produced by German automobile manufacturer Mercedes-AMG. The car was introduced on 9 September 2014 and was officially unveiled to the public in October 2014 at the Paris Motor Show.[1] While not directly replacing the SLS AMG (competing in a different segment), it is the second sports car developed entirely in-house by Mercedes-AMG. The Mercedes-AMG GT went on sale in two variants (GT and GT S) in March 2015, while a GT3 racing variant of the car was introduced in 2015. A high performance variant called the GT R was introduced in 2016.",
        image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=800&q=80"
    },
    {
        brand: "Audi",
        model: "RS e-tron GT",
        specs: "The new Audi RS e-tron GT performance 6 is the most powerful production vehicle from Audi with an impressive maximum system output of up to 680 kW (925 PS). The electric Gran Turismo offers exclusive features such as the RS performance mode or the push-to-pass function.",
        image: "https://images.unsplash.com/photo-1614200187524-dc4b892acf16?auto=format&fit=crop&w=800&q=80"
    }
];

const showroom = document.getElementById('showroom');

function loadCars() {
    carData.forEach(car => {
        const card = document.createElement('div');
        card.className = 'card';
        
        card.innerHTML = `
            <img src="${car.image}" alt="${car.model}">
            <div class="card-content">
                <span class="brand-badge">${car.brand}</span>
                <h2>${car.model}</h2>
                <p>${car.specs}</p>
            </div>
        `;
        
        showroom.appendChild(card);
    });
}

// Run the function when the page loads
window.onload = loadCars;
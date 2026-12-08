const carsData = [
    {
        id: 1,
        page: "car8.html",
        image: "911f.png",
        photoCount: 5,
        condition: "Recon",
        price: "RM 1,850,000",
        title: "2025 Porsche 911 4.0 GT3 Coupe - TRACK SPEC, FULL CARBON",
        dealerText: "SCAR PREMIUM SDN BHD - Your Trusted Car Dealer AWARDED PLATINUM BANK DEALER..."
    },
    {
        id: 2,
        page: "car1.html",
        image: "bmw-front.png",
        photoCount: 5,
        condition: "Recon",
        price: "RM 568,000",
        title: "2022 BMW M4 3.0 Competition - BMW PREMIUM SELECTION",
        dealerText: "SCAR PREMIUM SDN BHD - Your Trusted Car Dealer AWARDED PLATINUM BANK DEALER..."
    },
    {
        id: 3,
        page: "car7.html",
        image: "CT5F.png",
        photoCount: 5,
        condition: "Recon",
        price: "RM 318,000",
        title: "2025 Cadillac 2.0 CT5 - RARE UNIT, BOSE",
        dealerText: "SCAR PREMIUM SDN BHD - Your Trusted Car Dealer AWARDED PLATINUM BANK DEALER..."
    },
    {
        id: 4,
        page: "car4.html",
        image: "IS-f.png",
        photoCount: 6,
        condition: "Recon",
        price: "RM 258,000",
        title: "2022 Lexus IS350 2.0 F Sport - 5 YEARS WARRANTY, LOW MILEAGE",
        dealerText: "SCAR PREMIUM SDN BHD - Your Trusted Car Dealer AWARDED PLATINUM BANK DEALER..."
    },
    {
        id: 5,
        page: "car2.html",
        image: "LC-f.png",
        photoCount: 6,
        condition: "Recon",
        price: "RM 688,000",
        title: "2023 Toyota Land Cruiser 300 ZX SUV - MODELLISTA, 360 CAM",
        dealerText: "SCAR PREMIUM SDN BHD - Your Trusted Car Dealer AWARDED PLATINUM BANK DEALER..."
    },
    {
        id: 6,
        page: "car6.html",
        image: "Q8F.jpg",
        photoCount: 19,
        condition: "Recon",
        price: "RM 1,180,000",
        title: "2025 Audi RS Q8 4.0 - CERAMIC BRAKE - B&O SOUND",
        dealerText: "SCAR PREMIUM SDN BHD - Your Trusted Car Dealer AWARDED PLATINUM BANK DEALER..."
    },
    {
        id: 7,
        page: "car3.html",
        image: "RRD-f.png",
        photoCount: 5,
        condition: "Recon",
        price: "RM 458,000",
        title: "2023 Land Rover Defender 90 2.0 P300 - WHITE STEEL WHEELS",
        dealerText: "SCAR PREMIUM SDN BHD - Your Trusted Car Dealer AWARDED PLATINUM BANK DEALER..."
    },
    {
        id: 8,
        page: "car5.html",
        image: "SF.png",
        photoCount: 5,
        condition: "Recon",
        price: "RM 798,000",
        title: "2025 Mercedes-Benz S 450 3.0 L AMG Line - REAR EXECUTIVE SEAT",
        dealerText: "SCAR PREMIUM SDN BHD - Your Trusted Car Dealer AWARDED PLATINUM BANK DEALER..."
    }
];

const carListEl = document.getElementById("car-list");

if (carListEl) {
    carListEl.innerHTML = carsData.map(car => `
        <div class="car-card" onclick="window.location.href='${car.page}'" style="cursor: pointer;">
            <div class="card-left">
                <div class="image-wrapper">
                    <img src="${car.image}" alt="${car.title}">
                    <div class="photo-count">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path>
                            <circle cx="12" cy="13" r="4"></circle>
                        </svg>
                        <span>${car.photoCount}</span>
                    </div>
                    <div class="condition-badge">${car.condition}</div>
                </div>
            </div>

            <div class="card-right">
                <a href="${car.page}" class="car-title" onclick="event.stopPropagation();">${car.title}</a>
                <p class="dealer-desc">${car.dealerText}</p>
            </div>
        </div>
    `).join("");
}
const carsData = [
    {
        id: 1,
        image: "911f.png",
        gallery: ["911f.png"],
        photoCount: 5,
        condition: "Recon",
        price: "RM 1,850,000",
        year: "2025",
        mileage: "1,200 km",
        engine: "4.0L Naturally Aspirated Flat-6",
        transmission: "7-Speed PDK",
        title: "2025 Porsche 911 4.0 GT3 Coupe - TRACK SPEC, FULL CARBON",
        dealerText: "SCAR PREMIUM SDN BHD - Your Trusted Car Dealer AWARDED PLATINUM BANK DEALER. Unregistered UK Spec, Weissach Package, Carbon Ceramic Brakes (PCCB), Front Axle Lift, Full Bucket Seats."
    },
    {
        id: 2,
        image: "bmw-front.png",
        gallery: ["bmw-front.png"],
        photoCount: 5,
        condition: "Recon",
        price: "RM 568,000",
        year: "2022",
        mileage: "14,500 km",
        engine: "3.0L M TwinPower Turbo Inline-6",
        transmission: "8-Speed M Steptronic",
        title: "2022 BMW M4 3.0 Competition - BMW PREMIUM SELECTION",
        dealerText: "SCAR PREMIUM SDN BHD - Your Trusted Car Dealer AWARDED PLATINUM BANK DEALER. M Carbon Exterior Package, Harman Kardon Surround Sound, M Compound Brakes, Head-Up Display."
    },
    {
        id: 3,
        image: "CT5F.png",
        gallery: ["CT5F.png"],
        photoCount: 5,
        condition: "Recon",
        price: "RM 318,000",
        year: "2025",
        mileage: "800 km",
        engine: "2.0L Twin-Scroll Turbocharged",
        transmission: "10-Speed Automatic",
        title: "2025 Cadillac 2.0 CT5 - RARE UNIT, BOSE",
        dealerText: "SCAR PREMIUM SDN BHD - Your Trusted Car Dealer AWARDED PLATINUM BANK DEALER. Rare Sport Luxury Sedan, 15-Speaker Bose Performance Series Audio, Magnetic Ride Control, Ultraview Sunroof."
    },
    {
        id: 4,
        image: "IS-f.png",
        gallery: ["IS-f.png"],
        photoCount: 6,
        condition: "Recon",
        price: "RM 258,000",
        year: "2022",
        mileage: "18,000 km",
        engine: "2.0L Turbocharged Inline-4",
        transmission: "8-Speed Sport Direct-Shift",
        title: "2022 Lexus IS350 2.0 F Sport - 5 YEARS WARRANTY, LOW MILEAGE",
        dealerText: "SCAR PREMIUM SDN BHD - Your Trusted Car Dealer AWARDED PLATINUM BANK DEALER. Japan Spec Grade 5A, F Sport Adaptive Variable Suspension, 3-Beam LED Headlamps, Ventilated Leather Seats."
    },
    {
        id: 5,
        image: "LC-f.png",
        gallery: ["LC-f.png"],
        photoCount: 6,
        condition: "Recon",
        price: "RM 688,000",
        year: "2023",
        mileage: "9,800 km",
        engine: "3.5L V6 Twin-Turbo",
        transmission: "10-Speed Direct Shift-10AT",
        title: "2023 Toyota Land Cruiser 300 ZX SUV - MODELLISTA, 360 CAM",
        dealerText: "SCAR PREMIUM SDN BHD - Your Trusted Car Dealer AWARDED PLATINUM BANK DEALER. Full Modellista Bodykit, 360-Degree Surround Camera, Rear Entertainment System, Cool Box, Sunroof."
    },
    {
        id: 6,
        image: "Q8F.jpg",
        gallery: ["Q8F.jpg"],
        photoCount: 19,
        condition: "Recon",
        price: "RM 1,180,000",
        year: "2025",
        mileage: "1,500 km",
        engine: "4.0L V8 TFSI Mild-Hybrid",
        transmission: "8-Speed Tiptronic Quattro",
        title: "2025 Audi RS Q8 4.0 - CERAMIC BRAKE - B&O SOUND",
        dealerText: "SCAR PREMIUM SDN BHD - Your Trusted Car Dealer AWARDED PLATINUM BANK DEALER. RS Ceramic Brake System, Bang & Olufsen 3D Advanced Sound System, HD Matrix LED, 23-inch Forged Wheels."
    },
    {
        id: 7,
        image: "RRD-f.png",
        gallery: ["RRD-f.png"],
        photoCount: 5,
        condition: "Recon",
        price: "RM 458,000",
        year: "2023",
        mileage: "11,200 km",
        engine: "2.0L P300 Ingenium Turbo",
        transmission: "8-Speed Automatic AWD",
        title: "2023 Land Rover Defender 90 2.0 P300 - WHITE STEEL WHEELS",
        dealerText: "SCAR PREMIUM SDN BHD - Your Trusted Car Dealer AWARDED PLATINUM BANK DEALER. Classic 18-inch White Steel Wheels, Air Suspension Pack, ClearSight Interior Rear View Mirror, Meridian Sound."
    },
    {
        id: 8,
        image: "SF.png",
        gallery: ["SF.png"],
        photoCount: 5,
        condition: "Recon",
        price: "RM 798,000",
        year: "2025",
        mileage: "950 km",
        engine: "3.0L Inline-6 Turbo + EQ Boost",
        transmission: "9G-TRONIC Automatic",
        title: "2025 Mercedes-Benz S 450 3.0 L AMG Line - REAR EXECUTIVE SEAT",
        dealerText: "SCAR PREMIUM SDN BHD - Your Trusted Car Dealer AWARDED PLATINUM BANK DEALER. AMG Line Exterior, Chauffeur Package with Rear Executive Reclining Seats, Burmester 3D Surround Sound, Panoramic Roof."
    }
];

const carListEl = document.getElementById("car-list");

if (carListEl) {
    carListEl.innerHTML = carsData.map(car => `
        <div class="car-card" onclick="window.location.href='car-detail.html?id=${car.id}'" style="cursor: pointer;">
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
                <a href="car-detail.html?id=${car.id}" class="car-title" onclick="event.stopPropagation();">${car.title}</a>
                <div class="car-price">${car.price}</div>
                <p class="dealer-desc">${car.dealerText}</p>
            </div>
        </div>
    `).join("");
}
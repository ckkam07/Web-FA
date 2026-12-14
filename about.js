document.addEventListener("DOMContentLoaded", () => {
    const STORAGE_KEY = "scar_buyer_reviews_v1";
    const MAX_CHARS = 250;

    const defaultReviews = [
        {
            name: "Daniel Tan",
            car: "Purchased 2025 Porsche 911 GT3 Coupe",
            rating: 5,
            comment: "The Japan auction sheet transparency gave me complete confidence. The 2025 Porsche 911 GT3 was delivered exactly as graded with zero hidden costs."
        },
        {
            name: "Ahmad Faris",
            car: "Purchased 2022 BMW M4 Competition",
            rating: 5,
            comment: "Seamless service from port customs clearance to doorstep delivery. The sourcing team gave weekly updates throughout shipment. Highly recommended!"
        },
        {
            name: "Jason Lim",
            car: "Purchased 2025 Cadillac 2.0 CT5",
            rating: 5,
            comment: "SCAR handled the entire JPJ registration and PUSPAKOM check with total transparency. The car arrived in pristine condition. Truly premium service!"
        }
    ];

    const reviewsGrid = document.getElementById("reviewsGrid");
    const averageRatingText = document.getElementById("averageRatingText");
    const reviewCountText = document.getElementById("reviewCountText");

    const reviewForm = document.getElementById("reviewForm");
    const nameInput = document.getElementById("reviewerName");
    const carInput = document.getElementById("purchasedCar");
    const ratingInput = document.getElementById("reviewRating");
    const commentInput = document.getElementById("reviewComment");
    const charCountDisplay = document.getElementById("charCountDisplay");
    const feedbackEl = document.getElementById("reviewFormFeedback");
    const starButtons = document.querySelectorAll("#starRatingInput .star-btn");
    const selectedRatingLabel = document.getElementById("selectedRatingLabel");

    function loadReviews() {
        try {
            const saved = localStorage.getItem(STORAGE_KEY);
            if (saved) {
                const parsed = JSON.parse(saved);
                if (Array.isArray(parsed) && parsed.length > 0) {
                    return parsed;
                }
            }
        } catch (err) {
            console.warn("Unable to read saved reviews:", err);
        }
        return [...defaultReviews];
    }

    function saveReviews(reviews) {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(reviews));
        } catch (err) {
            console.warn("Unable to save reviews:", err);
        }
    }

    function getInitials(name) {
        const parts = name.trim().split(/\s+/);
        if (parts.length === 1) {
            return parts[0].slice(0, 2).toUpperCase();
        }
        return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    }

    function escapeHTML(str) {
        const div = document.createElement("div");
        div.textContent = str;
        return div.innerHTML;
    }

    function buildStarsHTML(rating) {
        let html = "";
        for (let i = 1; i <= 5; i++) {
            if (i <= rating) {
                html += "&#9733;";
            } else {
                html += '<span class="star-empty">&#9733;</span>';
            }
        }
        return html;
    }

    function renderReviews(reviews) {
        if (!reviewsGrid) return;

        reviewsGrid.innerHTML = reviews.map((item) => {
            const safeName = escapeHTML(item.name);
            const safeCar = escapeHTML(item.car || "Verified SCAR Member");
            const safeComment = escapeHTML(item.comment);
            const initials = escapeHTML(getInitials(item.name));

            return `
                <article class="content-card review-card">
                    <div>
                        <div class="review-stars" aria-label="${item.rating} out of 5 stars">${buildStarsHTML(item.rating)}</div>
                        <span class="review-tag">Verified Purchase</span>
                        <p class="review-quote">&ldquo;${safeComment}&rdquo;</p>
                    </div>
                    <div class="review-author">
                        <div class="author-avatar" aria-hidden="true">${initials}</div>
                        <div class="author-info">
                            <strong class="author-name">${safeName}</strong>
                            <span class="author-car">${safeCar}</span>
                            <span class="verified-pill">&#10003; Verified Sourced</span>
                        </div>
                    </div>
                </article>
            `;
        }).join("");

        const total = reviews.reduce((sum, r) => sum + Number(r.rating || 5), 0);
        const avg = (total / reviews.length).toFixed(1);

        if (averageRatingText) {
            averageRatingText.textContent = `${avg} out of 5`;
        }
        if (reviewCountText) {
            reviewCountText.textContent = `Based on ${reviews.length} verified review${reviews.length > 1 ? "s" : ""}`;
        }
    }

    function updateStarSelection(value) {
        const numericVal = Number(value);
        ratingInput.value = numericVal;
        if (selectedRatingLabel) {
            selectedRatingLabel.textContent = `${numericVal} / 5`;
        }
        starButtons.forEach((btn) => {
            const btnVal = Number(btn.dataset.value);
            btn.classList.toggle("active", btnVal <= numericVal);
        });
    }

    function updateCharCounter() {
        const len = commentInput.value.length;
        charCountDisplay.textContent = `${len} / ${MAX_CHARS} characters`;
        charCountDisplay.classList.remove("is-near-limit", "is-at-limit");

        if (len >= MAX_CHARS) {
            charCountDisplay.classList.add("is-at-limit");
        } else if (len >= MAX_CHARS - 40) {
            charCountDisplay.classList.add("is-near-limit");
        }
    }

    starButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            updateStarSelection(btn.dataset.value);
        });
    });

    if (commentInput) {
        commentInput.addEventListener("input", updateCharCounter);
        updateCharCounter();
    }

    let reviews = loadReviews();
    renderReviews(reviews);

    if (reviewForm) {
        reviewForm.addEventListener("submit", (e) => {
            e.preventDefault();
            feedbackEl.textContent = "";
            feedbackEl.className = "form-feedback";

            const name = nameInput.value.trim();
            const carRaw = carInput.value.trim();
            const rating = Number(ratingInput.value) || 5;
            const comment = commentInput.value.trim();

            if (!name) {
                feedbackEl.textContent = "Please enter your name.";
                feedbackEl.classList.add("is-error");
                nameInput.focus();
                return;
            }

            if (comment.length < 10) {
                feedbackEl.textContent = "Please write at least 10 characters for your review.";
                feedbackEl.classList.add("is-error");
                commentInput.focus();
                return;
            }

            const newReview = {
                name,
                car: carRaw ? `Purchased ${carRaw}` : "Verified SCAR Buyer",
                rating,
                comment
            };

            reviews.unshift(newReview);
            saveReviews(reviews);
            renderReviews(reviews);

            reviewForm.reset();
            updateStarSelection(5);
            updateCharCounter();

            feedbackEl.textContent = "Thank you! Your review has been published.";
            feedbackEl.classList.add("is-success");
        });
    }
});
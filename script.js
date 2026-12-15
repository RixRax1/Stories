// Store each performance's ID, title and ticket price.
// The IDs match the dropdown values and the buttons' data-performance-id.
const performances = [
  {
    id: "the-last-letter",
    title: "The Last Letter",
    price: 350,
  },
  {
    id: "a-perfect-disaster",
    title: "A Perfect Disaster",
    price: 290,
  },
  {
    id: "between-the-lights",
    title: "Between the Lights",
    price: 450,
  },
  {
    id: "midnight-melody",
    title: "Midnight Melody",
    price: 390,
  },
  {
    id: "the-wrong-guest",
    title: "The Wrong Guest",
    price: 310,
  },
  {
    id: "echoes-of-home",
    title: "Echoes of Home",
    price: 340,
  },
];

// Get the booking form fields.
const performanceSelect = document.getElementById("performance");
const ticketCountInput = document.getElementById("ticket-count");
const customerNameInput = document.getElementById("customer-name");
const customerEmailInput = document.getElementById("customer-email");
const bookingForm = document.getElementById("booking-form");

// Get the elements used to display the summary and confirmation.
const summaryPerformance = document.getElementById("summary-performance");
const summaryTickets = document.getElementById("summary-tickets");
const summaryTotal = document.getElementById("summary-total");
const bookingConfirmation = document.getElementById("booking-confirmation");
const newBookingButton = document.getElementById("new-booking-button");

// Get the performance cards, booking buttons and scroll controls.
const bookingButtons = document.querySelectorAll(".performance-card button");
const performanceCards = document.querySelectorAll(".performance-card");
const bookingSection = document.getElementById("booking");
const performanceList = document.getElementById("performance-list");
const previousPerformanceButton = document.getElementById(
  "previous-performance",
);
const nextPerformanceButton = document.getElementById("next-performance");

// Scroll approximately one card at a time.
// A direction of 1 moves right; -1 moves left.
function scrollPerformances(direction) {
  const firstCard = performanceList.querySelector(".performance-card");

  // Measure the rendered card and CSS gap instead of using a fixed distance.
  const cardWidth = firstCard.getBoundingClientRect().width;
  const gap = parseFloat(getComputedStyle(performanceList).columnGap);
  const scrollDistance = cardWidth + gap;

  performanceList.scrollBy({
    left: scrollDistance * direction,
    behavior: "smooth",
  });
}

// Update the summary using the current performance and ticket count.
function updateSummary() {
  const selectedId = performanceSelect.value;

  // Input values are strings, so convert the ticket count to a number.
  const ticketCount = Number(ticketCountInput.value);

  // Find the performance whose ID matches the selected dropdown value.
  const selectedPerformance = performances.find(function (performance) {
    return performance.id === selectedId;
  });

  if (selectedPerformance) {
    summaryPerformance.textContent = selectedPerformance.title;
  } else {
    summaryPerformance.textContent = "No performance selected";
  }

  // Stop before calculating a price if the ticket count is invalid.
  if (!Number.isInteger(ticketCount) || ticketCount < 1 || ticketCount > 10) {
    summaryTickets.textContent = "Please enter 1-10 whole tickets";
    summaryTotal.textContent = "Total: -";
    return;
  }

  summaryTickets.textContent = "Tickets: " + ticketCount;

  // Only calculate a total when a performance has been selected.
  if (selectedPerformance) {
    const totalPrice = selectedPerformance.price * ticketCount;

    summaryTotal.textContent = "Total: " + totalPrice + " NOK";
  } else {
    summaryTotal.textContent = "Total: 0 NOK";
  }
}

// Validate the booking and display a confirmation on the page.
function handleBooking(event) {
  // Prevent normal form submission so the page does not reload.
  event.preventDefault();

  // Remove surrounding whitespace from the customer details.
  const customerName = customerNameInput.value.trim();
  const customerEmail = customerEmailInput.value.trim();
  const ticketCount = Number(ticketCountInput.value);

  const selectedPerformance = performances.find(function (performance) {
    return performance.id === performanceSelect.value;
  });

  // Each failed check displays a message and stops the function.
  if (!selectedPerformance) {
    bookingConfirmation.textContent = "Please select a performance.";
    return;
  }

  // Check the number of tickets
  if (!Number.isInteger(ticketCount) || ticketCount < 1 || ticketCount > 10) {
    bookingConfirmation.textContent =
      "Please enter between 1 and 10 whole tickets.";
    return;
  }

  // This also rejects names that contain only spaces.
  if (customerName === "" || customerEmail === "") {
    bookingConfirmation.textContent =
      "Please enter your name and email address.";
    return;
  }

  const totalPrice = selectedPerformance.price * ticketCount;

  // Use textContent to display the customer input as plain text.
  // This confirms the booking locally.
  bookingConfirmation.textContent = `Your booking is confirmed! Thank you, ${customerName}.
    Performance: ${selectedPerformance.title}. Tickets: ${ticketCount}.
    Total: ${totalPrice} NOK. Email: ${customerEmail}.`;
  newBookingButton.hidden = false;
}

// Restore the form and summary so the user can make another booking.
function startNewBooking() {
  bookingForm.reset();

  bookingConfirmation.textContent = "";
  newBookingButton.hidden = true;

  // Resetting the form does not automatically update the summary.
  updateSummary();

  // Return keyboard focus to the first booking field.
  performanceSelect.focus();
}

// Update the summary when the user changes a form value.
performanceSelect.addEventListener("change", updateSummary);
ticketCountInput.addEventListener("input", updateSummary);

// Handle submission and the request to start a new booking.
bookingForm.addEventListener("submit", handleBooking);
newBookingButton.addEventListener("click", startNewBooking);

// Connect the arrow buttons to their scroll directions.
previousPerformanceButton.addEventListener("click", function () {
  scrollPerformances(-1);
});

nextPerformanceButton.addEventListener("click", function () {
  scrollPerformances(1);
});

// Connect each card's booking button to the booking form.
bookingButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    const performanceId = button.dataset.performanceId;

    performanceSelect.value = performanceId;

    // Changing a value in JavaScript does not trigger a change event.
    updateSummary();

    bookingSection.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  });
});

// Toggle the CSS class that lifts the card and zooms its image.
performanceCards.forEach(function (card) {
  card.addEventListener("mouseenter", function () {
    card.classList.add("is-hovered");
  });

  card.addEventListener("mouseleave", function () {
    card.classList.remove("is-hovered");
  });
});

// Synchronize the summary with the form when the page loads.
updateSummary();

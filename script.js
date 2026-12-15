// Store information about the performance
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

// Get elements from the page
const performanceSelect = document.getElementById("performance");
const summaryPerformance = document.getElementById("summary-performance");
const ticketCountInput = document.getElementById("ticket-count");
const summaryTickets = document.getElementById("summary-tickets");
const summaryTotal = document.getElementById("summary-total");
const bookingButtons = document.querySelectorAll(".performance-card button");
const bookingSection = document.getElementById("booking");
const bookingForm = document.getElementById("booking-form");
const customerNameInput = document.getElementById("customer-name");
const customerEmailInput = document.getElementById("customer-email");
const bookingConfirmation = document.getElementById("booking-confirmation");
const newBookingButton = document.getElementById("new-booking-button");
const performanceList = document.getElementById("performance-list");
const previousPerformanceButton = document.getElementById(
  "previous-performance",
);
const nextPerformanceButton = document.getElementById("next-performance");
const performanceCards = document.querySelectorAll(".performance-card");

function scrollPerformances(direction) {
  const firstCard = performanceList.querySelector(".performance-card");

  const cardWidth = firstCard.getBoundingClientRect().width;
  const gap = parseFloat(getComputedStyle(performanceList).columnGap);
  const scrollDistance = cardWidth + gap;

  performanceList.scrollBy({
    left: scrollDistance * direction,
    behavior: "smooth",
  });
}

function updateSummary() {
  const selectedId = performanceSelect.value;
  const ticketCount = Number(ticketCountInput.value);

  const selectedPerformance = performances.find(function (performance) {
    return performance.id === selectedId;
  });

  if (selectedPerformance) {
    summaryPerformance.textContent = selectedPerformance.title;
  } else {
    summaryPerformance.textContent = "No performance selected";
  }

  if (!Number.isInteger(ticketCount) || ticketCount < 1 || ticketCount > 10) {
    summaryTickets.textContent = "Please enter 1-10 whole tickets";
    summaryTotal.textContent = "Total: -";
    return;
  }

  summaryTickets.textContent = "Tickets: " + ticketCount;

  if (selectedPerformance) {
    const totalPrice = selectedPerformance.price * ticketCount;

    summaryTotal.textContent = "Total: " + totalPrice + " NOK";
  } else {
    summaryTotal.textContent = "Total: 0 NOK";
  }
}

function handleBooking(event) {
  // Stop the page from reloading
  event.preventDefault();

  // Read the form values
  const customerName = customerNameInput.value.trim();
  const customerEmail = customerEmailInput.value.trim();
  const ticketCount = Number(ticketCountInput.value);

  const selectedPerformance = performances.find(function (performance) {
    return performance.id === performanceSelect.value;
  });

  // Check that a performance was found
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

  // Check the customer details
  if (customerName === "" || customerEmail === "") {
    bookingConfirmation.textContent =
      "Please enter your name and email address.";
    return;
  }

  const totalPrice = selectedPerformance.price * ticketCount;

  // Show the booking confirmation
  bookingConfirmation.textContent = `Your booking is confirmed! Thank you, ${customerName}.
    Performance: ${selectedPerformance.title}. Tickets: ${ticketCount}.
    Total: ${totalPrice} NOK. Email: ${customerEmail}.`;
  newBookingButton.hidden = false;
}

function startNewBooking() {
  // Restore the forms default values
  bookingForm.reset();

  // Clear the confirmation and hide the button
  bookingConfirmation.textContent = "";
  newBookingButton.hidden = true;

  // Update the summary to match the reset form
  updateSummary();

  // Move keyboard focus to the performance selection
  performanceSelect.focus();
}

performanceSelect.addEventListener("change", updateSummary);
ticketCountInput.addEventListener("input", updateSummary);
bookingForm.addEventListener("submit", handleBooking);
newBookingButton.addEventListener("click", startNewBooking);
previousPerformanceButton.addEventListener("click", function () {
  scrollPerformances(-1);
});

nextPerformanceButton.addEventListener("click", function () {
  scrollPerformances(1);
});

bookingButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    const performanceId = button.dataset.performanceId;

    performanceSelect.value = performanceId;

    updateSummary();

    bookingSection.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  });
});

// makes card hover
performanceCards.forEach(function (card) {
  card.addEventListener("mouseenter", function () {
    card.classList.add("is-hovered");
  });

  card.addEventListener("mouseleave", function () {
    card.classList.remove("is-hovered");
  });
});

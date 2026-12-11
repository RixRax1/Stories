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
    price: 250,
  },
];

// Get elements from the page
const performanceSelect = document.getElementById("performance");
const summaryPerformance = document.getElementById("summary-performance");
const ticketCountInput = document.getElementById("ticket-count");
const summaryTickets = document.getElementById("summary-tickets");
const summaryTotal = document.getElementById("summary-total");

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

performanceSelect.addEventListener("change", updateSummary);
ticketCountInput.addEventListener("input", updateSummary);

// Set the summary when the page opens
updateSummary();

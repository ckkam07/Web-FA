// open the print dialog so the CV can be saved as a PDF
const printBtn = document.getElementById("printBtn");

printBtn.addEventListener("click", function () {
  window.print();
});

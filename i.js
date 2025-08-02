const form = document.getElementById("idForm");
const nameOutput = document.getElementById("nameOutput");
const idOutput = document.getElementById("idOutput");
const courseOutput = document.getElementById("courseOutput");
const photoPreview = document.getElementById("photoPreview");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  nameOutput.textContent = document.getElementById("nameInput").value;
  idOutput.textContent = document.getElementById("idInput").value;
  courseOutput.textContent = document.getElementById("courseInput").value;

  const photoInput = document.getElementById("photoInput");
  if (photoInput.files && photoInput.files[0]) {
    const reader = new FileReader();
    reader.onload = function (e) {
      photoPreview.src = e.target.result;
    };
    reader.readAsDataURL(photoInput.files[0]);
  }
});
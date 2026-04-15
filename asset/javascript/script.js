const submitBtn = document.getElementById("submitBtn");
const toast = document.getElementById("toast");
const form = document.getElementById("ppdbForm");

function showToast(message, type) {
  toast.textContent = message;
  toast.className = "";
  toast.classList.add("show", type);

  setTimeout(() => {
    toast.classList.remove("show");
  }, 3000);
}

if (submitBtn) {
  submitBtn.addEventListener("click", function () {
    const nama = document.getElementById("nama").value.trim();
    const nik = document.getElementById("nik").value.trim();
    const jalur = document.getElementById("jalur").value;

    if (nama === "" || nik === "" || jalur === "") {
      showToast("Semua data wajib diisi terlebih dahulu.", "error");
      return;
    }

    if (!/^\d{16}$/.test(nik)) {
      showToast("NIK harus terdiri dari tepat 16 digit angka.", "error");
      return;
    }

    showToast("Pendaftaran berhasil dikirim.", "success");
    form.reset();
  });
}
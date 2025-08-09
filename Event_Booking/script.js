const form = document.getElementById("bookingForm");

const nameInput = document.getElementById("name");
const phoneInput = document.getElementById("phone");
const typeSelect = document.getElementById("type");
const amountInput = document.getElementById("amount");

const nameError = document.getElementById("nameError");
const phoneError = document.getElementById("phoneError");
const typeError = document.getElementById("typeError");
const amountError = document.getElementById("amountError");

const modal = document.getElementById("modal");
const modalMessage = document.getElementById("modalMessage");
const closeModalBtn = document.getElementById("closeModal");

// Clear all errors
function clearErrors() {
  [nameError, phoneError, typeError, amountError].forEach(el => {
    el.textContent = "";
    el.classList.add("hidden");
  });
}

// Validate phone number format (0 + 9 digits)
function validPhone(phone) {
  return /^0\d{9}$/.test(phone);
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  clearErrors();

  let valid = true;

  // Validate name
  if (!nameInput.value.trim()) {
    nameError.textContent = "กรุณากรอกชื่อ-นามสกุล";
    nameError.classList.remove("hidden");
    valid = false;
  }

  // Validate phone
  if (!phoneInput.value.trim()) {
    phoneError.textContent = "กรุณากรอกเบอร์โทรศัพท์";
    phoneError.classList.remove("hidden");
    valid = false;
  } else if (!validPhone(phoneInput.value.trim())) {
    phoneError.textContent = "รูปแบบเบอร์โทรศัพท์ไม่ถูกต้อง (ต้องขึ้นต้นด้วย 0 ตามด้วยเลข 9 หลัก)";
    phoneError.classList.remove("hidden");
    valid = false;
  }

  // Validate type
  if (!typeSelect.value) {
    typeError.textContent = "กรุณาเลือกประเภทตั๋ว";
    typeError.classList.remove("hidden");
    valid = false;
  }

  // Validate amount
  const amount = Number(amountInput.value);
  if (!amountInput.value.trim()) {
    amountError.textContent = "กรุณากรอกจำนวนตั๋ว";
    amountError.classList.remove("hidden");
    valid = false;
  } else if (amount < 1 || amount > 5) {
    amountError.textContent = "จำนวนตั๋วต้องอยู่ระหว่าง 1 - 5 ใบ";
    amountError.classList.remove("hidden");
    valid = false;
  }

  if (!valid) return;

  // Show modal with message
  modalMessage.textContent = `คุณได้จองตั๋วประเภท "${typeSelect.value}" จำนวน ${amount} ใบเรียบร้อยแล้วค่ะ`;
  modal.classList.add("active");
});

closeModalBtn.addEventListener("click", () => {
  modal.classList.remove("active");
});
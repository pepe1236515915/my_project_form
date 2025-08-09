// ดึง element ต่างๆ
const form = document.getElementById("healthForm");
const ageInput = document.getElementById("age");
const genderInputs = document.querySelectorAll('input[name="gender"]');
const weightInput = document.getElementById("weight");
const heightInput = document.getElementById("height");
const hasDiseaseCheckbox = document.getElementById("hasDisease");
const diseaseDetailTextarea = document.getElementById("diseaseDetail");

const resultModal = document.getElementById("resultModal");
const resultText = document.getElementById("resultText");

// ฟังก์ชันแสดง error
function setError(fieldId, msg) {
  const el = document.getElementById(fieldId);
  if (!el) return;
  const errorEl = el.parentElement.querySelector(".error");
  if (errorEl) {
    errorEl.textContent = msg;
  }
}

// ฟังก์ชันลบ error
function clearErrors() {
  const errors = form.querySelectorAll(".error");
  errors.forEach(e => (e.textContent = ""));
}

// ฟังก์ชันเช็คเพศ
function getSelectedGender() {
  for (const g of genderInputs) {
    if (g.checked) return g.value;
  }
  return null;
}

// ฟังก์ชันซ่อน/แสดง textarea รายละเอียดโรค
hasDiseaseCheckbox.addEventListener("change", () => {
  diseaseDetailTextarea.style.display = hasDiseaseCheckbox.checked ? "block" : "none";
});

// ฟังก์ชันปิด modal
function closeModal() {
  resultModal.style.display = "none";
}

// ฟังก์ชันคำนวณและตรวจสอบข้อมูล
form.addEventListener("submit", (e) => {
  e.preventDefault();
  clearErrors();

  let valid = true;

  // อายุ
  const age = Number(ageInput.value);
  if (!age || age < 15 || age > 60) {
    setError("age", "อายุต้องอยู่ระหว่าง 15–60 ปี");
    valid = false;
  }

  // เพศ
  const gender = getSelectedGender();
  if (!gender) {
    // ใส่ error ที่กล่อง radio ตัวแรก
    setError(genderInputs[0].name, "กรุณาเลือกเพศ");
    valid = false;
  }

  // น้ำหนัก
  const weight = Number(weightInput.value);
  if (!weight || weight <= 0) {
    setError("weight", "น้ำหนักต้องมากกว่า 0");
    valid = false;
  }

  // ส่วนสูง
  const height = Number(heightInput.value);
  if (!height || height <= 0) {
    setError("height", "ส่วนสูงต้องมากกว่า 0");
    valid = false;
  }

  // ถ้ามีโรคประจำตัว ต้องกรอก textarea
  if (hasDiseaseCheckbox.checked) {
    const detail = diseaseDetailTextarea.value.trim();
    if (!detail) {
      setError("diseaseDetail", "กรุณาระบุโรคประจำตัว");
      valid = false;
    }
  }

  if (!valid) return;

  // คำนวณ BMI
  const bmi = weight / ((height / 100) ** 2);
  let category = "";
  if (bmi < 18.5) category = "น้ำหนักน้อย";
  else if (bmi < 24.9) category = "ปกติ";
  else if (bmi < 29.9) category = "น้ำหนักเกิน";
  else category = "อ้วน";

  resultText.textContent = `ค่า BMI ของคุณคือ ${bmi.toFixed(2)} (${category})`;
  resultModal.style.display = "flex";
});

// ปุ่มปิด modal
document.querySelector("#resultModal button").addEventListener("click", closeModal);

// ปิด modal ด้วย ESC
window.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && resultModal.style.display === "flex") {
    closeModal();
  }
});
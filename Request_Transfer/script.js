// ตัวแปรเก็บข้อมูลที่เลือกใน checkbox
let selectedValues = {
    gender: '',
    curriculum: '',
    studySystem: '',
    approve1: '',
    approve2: ''
};

// ฟังก์ชันสำหรับ checkbox
function toggleCheckbox(element, group) {
    // ลบ class checked จาก checkbox อื่นในกลุ่มเดียวกัน
    if (group) {
        const checkboxes = document.querySelectorAll(`[onclick*="${group}"]`);
        checkboxes.forEach(cb => cb.classList.remove('checked'));
    }
    
    // เพิ่ม class checked ให้ checkbox ที่เลือก
    element.classList.add('checked');
    
    // เก็บค่าที่เลือก
    selectedValues[group] = element.getAttribute('data-value');
    
    // ล้างข้อความ error
    const errorElement = document.getElementById(group + '-error');
    if (errorElement) {
        errorElement.textContent = '';
        // ลบ class error จาก checkbox
        const checkboxes = document.querySelectorAll(`[onclick*="${group}"]`);
        checkboxes.forEach(cb => cb.classList.remove('error'));
    }
}

// ฟังก์ชันแสดงข้อความ error
function showError(elementId, message) {
    const element = document.getElementById(elementId);
    const errorElement = document.getElementById(elementId + '-error');
    
    if (element && errorElement) {
        element.classList.add('error');
        element.classList.remove('valid');
        errorElement.textContent = message;
        return false;
    }
    return false;
}

// ฟังก์ชันแสดงข้อความ success
function showSuccess(elementId) {
    const element = document.getElementById(elementId);
    const errorElement = document.getElementById(elementId + '-error');
    
    if (element && errorElement) {
        element.classList.remove('error');
        element.classList.add('valid');
        errorElement.textContent = '';
        return true;
    }
    return true;
}

// ฟังก์ชันตรวจสอบ checkbox group
function validateCheckboxGroup(groupName, errorMessage) {
    if (!selectedValues[groupName]) {
        const errorElement = document.getElementById(groupName + '-error');
        if (errorElement) {
            errorElement.textContent = errorMessage;
            // เพิ่ม class error ให้ checkbox
            const checkboxes = document.querySelectorAll(`[onclick*="${groupName}"]`);
            checkboxes.forEach(cb => cb.style.borderColor = '#dc3545');
        }
        return false;
    } else {
        const errorElement = document.getElementById(groupName + '-error');
        if (errorElement) {
            errorElement.textContent = '';
            // ลบ class error จาก checkbox
            const checkboxes = document.querySelectorAll(`[onclick*="${groupName}"]`);
            checkboxes.forEach(cb => cb.style.borderColor = '#000');
        }
        return true;
    }
}

// ฟังก์ชันตรวจสอบวันที่
function validateDate(day, month, year) {
    const dayVal = parseInt(day);
    const yearVal = parseInt(year);
    
    if (isNaN(dayVal) || dayVal < 1 || dayVal > 31) {
        return { valid: false, field: 'day1', message: 'วันที่ต้องเป็นตัวเลข 1-31' };
    }
    
    if (!month.trim()) {
        return { valid: false, field: 'month1', message: 'กรุณาระบุเดือน' };
    }
    
    if (isNaN(yearVal) || yearVal < 2500 || yearVal > 2600) {
        return { valid: false, field: 'year1', message: 'ปี พ.ศ. ต้องอยู่ระหว่าง 2500-2600' };
    }
    
    return { valid: true };
}

// ฟังก์ชันตรวจสอบรหัสนักศึกษา
function validateStudentId(id) {
    if (!/^[0-9]{11}$/.test(id)) {
        return { valid: false, message: 'รหัสนักศึกษาต้องเป็นตัวเลข 11 หลัก' };
    }
    return { valid: true };
}

// ฟังก์ชันตรวจสอบเบอร์โทรศัพท์
function validatePhone(phone) {
    if (!/^[0-9]{7}$/.test(phone)) {
        return { valid: false, message: 'เบอร์โทรศัพท์ต้องเป็นตัวเลข 7 หลัก' };
    }
    return { valid: true };
}

// ฟังก์ชันตรวจสอบระบบการศึกษา
function validateSystem(system) {
    const validSystems = ['ปกติ', 'สมทบ'];
    if (!validSystems.includes(system)) {
        return { valid: false, message: 'ระบบต้องเป็น "ปกติ" หรือ "สมทบ" เท่านั้น' };
    }
    return { valid: true };
}

// ฟังก์ชันตรวจสอบความถูกต้องของฟอร์ม
function validateForm() {
    let isValid = true;
    let firstErrorElement = null;

    // ตรวจสอบวันที่
    const day = document.getElementById('day1').value.trim();
    const month = document.getElementById('month1').value.trim();
    const year = document.getElementById('year1').value.trim();
    
    const dateValidation = validateDate(day, month, year);
    if (!dateValidation.valid) {
        showError(dateValidation.field, dateValidation.message);
        isValid = false;
        if (!firstErrorElement) firstErrorElement = document.getElementById(dateValidation.field);
    } else {
        showSuccess('day1');
        showSuccess('month1');
        showSuccess('year1');
    }

    // ตรวจสอบคณะใหม่
    const newFaculty = document.getElementById('newFaculty').value.trim();
    if (!newFaculty) {
        showError('newFaculty', 'กรุณาระบุชื่อคณะที่จะโอนย้ายไป');
        isValid = false;
        if (!firstErrorElement) firstErrorElement = document.getElementById('newFaculty');
    } else {
        showSuccess('newFaculty');
    }
    
    // ตรวจสอบสถานที่เขียน
    const location = document.getElementById('location').value.trim();
    if (!location) {
        showError('location', 'กรุณาระบุสถานที่');
        isValid = false;
        if (!firstErrorElement) firstErrorElement = document.getElementById('location');
    } else {
        showSuccess('location');
    }
    
    // ตรวจสอบเพศ
    if (!validateCheckboxGroup('gender', 'กรุณาเลือกเพศ')) {
        isValid = false;
    }

    // ตรวจสอบชื่อ-นามสกุล
    const fullName = document.getElementById('fullName').value.trim();
    if (!fullName) {
        showError('fullName', 'กรุณากรอกชื่อ-นามสกุล');
        isValid = false;
        if (!firstErrorElement) firstErrorElement = document.getElementById('fullName');
    } else if (fullName.length < 3) {
        showError('fullName', 'ชื่อ-นามสกุลต้องมีอย่างน้อย 3 ตัวอักษร');
        isValid = false;
        if (!firstErrorElement) firstErrorElement = document.getElementById('fullName');
    } else {
        showSuccess('fullName');
    }

    // ตรวจสอบรหัสนักศึกษา
    const studentId = document.getElementById('studentId').value.trim();
    if (!studentId) {
        showError('studentId', 'กรุณากรอกรหัสนักศึกษา');
        isValid = false;
        if (!firstErrorElement) firstErrorElement = document.getElementById('studentId');
    } else {
        const studentIdValidation = validateStudentId(studentId);
        if (!studentIdValidation.valid) {
            showError('studentId', studentIdValidation.message);
            isValid = false;
            if (!firstErrorElement) firstErrorElement = document.getElementById('studentId');
        } else {
            showSuccess('studentId');
        }
    }

    // ตรวจสอบเบอร์โทรศัพท์
    const phone = document.getElementById('phone').value.trim();
    if (!phone) {
        showError('phone', 'กรุณากรอกเบอร์โทรศัพท์');
        isValid = false;
        if (!firstErrorElement) firstErrorElement = document.getElementById('phone');
    } else {
        const phoneValidation = validatePhone(phone);
        if (!phoneValidation.valid) {
            showError('phone', phoneValidation.message);
            isValid = false;
            if (!firstErrorElement) firstErrorElement = document.getElementById('phone');
        } else {
            showSuccess('phone');
        }
    }

    // ตรวจสอบระบบการศึกษา
    const system = document.getElementById('system').value.trim();
    if (!system) {
        showError('system', 'กรุณาระบุระบบการศึกษา');
        isValid = false;
        if (!firstErrorElement) firstErrorElement = document.getElementById('system');
    } else {
        const systemValidation = validateSystem(system);
        if (!systemValidation.valid) {
            showError('system', systemValidation.message);
            isValid = false;
            if (!firstErrorElement) firstErrorElement = document.getElementById('system');
        } else {
            showSuccess('system');
        }
    }

    // ตรวจสอบหลักสูตร
    if (!validateCheckboxGroup('curriculum', 'กรุณาเลือกหลักสูตร')) {
        isValid = false;
    }

    // ตรวจสอบภาคการศึกษา
    if (!validateCheckboxGroup('studySystem', 'กรุณาเลือกภาคการศึกษา')) {
        isValid = false;
    }

    // ตรวจสอบสาขาวิชาปัจจุบัน
    const currentMajor = document.getElementById('currentMajor').value.trim();
    if (!currentMajor) {
        showError('currentMajor', 'กรุณาระบุสาขาวิชาปัจจุบัน');
        isValid = false;
        if (!firstErrorElement) firstErrorElement = document.getElementById('currentMajor');
    } else {
        showSuccess('currentMajor');
    }

    // ตรวจสอบคณะปัจจุบัน
    const currentFaculty = document.getElementById('currentFaculty').value.trim();
    if (!currentFaculty) {
        showError('currentFaculty', 'กรุณาระบุคณะปัจจุบัน');
        isValid = false;
        if (!firstErrorElement) firstErrorElement = document.getElementById('currentFaculty');
    } else {
        showSuccess('currentFaculty');
    }

    // ตรวจสอบสาขาวิชาใหม่
    const newMajor = document.getElementById('newMajor').value.trim();
    if (!newMajor) {
        showError('newMajor', 'กรุณาระบุสาขาวิชาที่จะโอนย้ายไป');
        isValid = false;
        if (!firstErrorElement) firstErrorElement = document.getElementById('newMajor');
    } else {
        showSuccess('newMajor');
    }

    // ตรวจสอบเหตุผล
    const reason = document.getElementById('reason').value.trim();
    if (!reason) {
        showError('reason', 'กรุณาระบุเหตุผลในการโอนย้าย');
        isValid = false;
        if (!firstErrorElement) firstErrorElement = document.getElementById('reason');
    } else {
        showSuccess('reason');
    }

    // ตรวจสอบวันที่ยื่นคำร้อง
    const deadlineDate = document.getElementById('deadlineDate').value.trim();
    if (!deadlineDate) {
        showError('deadlineDate', 'กรุณาระบุวันที่ยื่นคำร้อง');
        isValid = false;
        if (!firstErrorElement) firstErrorElement = document.getElementById('deadlineDate');
    } else {
        showSuccess('deadlineDate');
    }

    // ตรวจสอบลายเซ็นชื่อ
    const signatureName = document.getElementById('signatureName').value.trim();
    if (!signatureName) {
        showError('signatureName', 'กรุณากรอกชื่อ-นามสกุลสำหรับลายเซ็น');
        isValid = false;
        if (!firstErrorElement) firstErrorElement = document.getElementById('signatureName');
    } else {
        showSuccess('signatureName');
    }

    // แสดงผลลัพธ์
    if (isValid) {
        document.getElementById('successModal').style.display = 'block';
    } else {
        // เลื่อนไปยัง error แรกที่พบ
        if (firstErrorElement) {
            firstErrorElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
        alert('❌ พบข้อผิดพลาด!\n\nกรุณาตรวจสอบข้อมูลที่มีข้อความสีแดงและกรอกข้อมูลให้ครบถ้วน');
    }
}

// ฟังก์ชันปิด Success Modal
function closeSuccessModal() {
    document.getElementById('successModal').style.display = 'none';
}

// ฟังก์ชันล้างข้อมูลในฟอร์ม พร้อมการยืนยัน
function resetForm() {
    const confirmation = confirm(
        '⚠️ คำเตือน!\n\n' +
        'คุณต้องการล้างข้อมูลทั้งหมดในแบบฟอร์มนี้ใช่หรือไม่?\n\n' +
        '• ข้อมูลที่กรอกไว้ทั้งหมดจะหายไป\n' +
        '• การดำเนินการนี้ไม่สามารถยกเลิกได้\n\n' +
        'กด "ตกลง" เพื่อยืนยันการล้างข้อมูล หรือ "ยกเลิก" เพื่อกลับไป'
    );
    
    if (confirmation) {
        // ล้างค่าใน input fields (ยกเว้นที่เป็น readonly)
        const inputs = document.querySelectorAll('input[type="text"]:not([readonly])');
        inputs.forEach(input => {
            if (!input.hasAttribute('readonly')) {
                input.value = '';
                input.classList.remove('error', 'valid');
            }
        });
        
        // ล้างค่าใน textarea
        const textareas = document.querySelectorAll('.comment-textarea');
        textareas.forEach(textarea => {
            textarea.value = '';
        });
        
        // ล้าง checkbox selections
        const checkboxes = document.querySelectorAll('.checkbox.checked');
        checkboxes.forEach(checkbox => {
            checkbox.classList.remove('checked');
            checkbox.style.borderColor = '#000';
        });

        // ล้างข้อความ error ทั้งหมด
        const errorMessages = document.querySelectorAll('.error-message');
        errorMessages.forEach(error => {
            error.textContent = '';
        });

        // รีเซ็ตค่าใน selectedValues
        selectedValues = {
            gender: '',
            curriculum: '',
            studySystem: '',
            approve1: '',
            approve2: ''
        };

        // ปิด modal หากเปิดอยู่
        document.getElementById('successModal').style.display = 'none';

        // ตั้งค่าวันที่เริ่มต้นใหม่
        setDefaultDate();

        // แสดงข้อความยืนยัน
        alert('✅ ล้างข้อมูลเรียบร้อยแล้ว!\n\nแบบฟอร์มได้ถูกรีเซ็ตเป็นค่าเริ่มต้นแล้ว');
    }
}

// ฟังก์ชันเพิ่มการตรวจสอบ input แบบ real-time
function setupRealTimeValidation() {
    // ตรวจสอบรหัสนักศึกษา
    const studentIdInput = document.getElementById('studentId');
    if (studentIdInput) {
        studentIdInput.addEventListener('input', function() {
            const value = this.value.trim();
            if (value && !/^[0-9]*$/.test(value)) {
                this.value = value.replace(/[^0-9]/g, '');
            }
            if (value.length > 11) {
                this.value = value.substring(0, 11);
            }
        });
    }

    // ตรวจสอบเบอร์โทรศัพท์
    const phoneInput = document.getElementById('phone');
    if (phoneInput) {
        phoneInput.addEventListener('input', function() {
            const value = this.value.trim();
            if (value && !/^[0-9]*$/.test(value)) {
                this.value = value.replace(/[^0-9]/g, '');
            }
            if (value.length > 7) {
                this.value = value.substring(0, 7);
            }
        });
    }

    // ตรวจสอบวัน
    const dayInput = document.getElementById('day1');
    if (dayInput) {
        dayInput.addEventListener('input', function() {
            const value = this.value.trim();
            if (value && !/^[0-9]*$/.test(value)) {
                this.value = value.replace(/[^0-9]/g, '');
            }
            if (value.length > 2) {
                this.value = value.substring(0, 2);
            }
        });
    }

    // ตรวจสอบปี
    const yearInput = document.getElementById('year1');
    if (yearInput) {
        yearInput.addEventListener('input', function() {
            const value = this.value.trim();
            if (value && !/^[0-9]*$/.test(value)) {
                this.value = value.replace(/[^0-9]/g, '');
            }
            if (value.length > 4) {
                this.value = value.substring(0, 4);
            }
        });
    }
}

// ฟังก์ชันสำหรับจัดการการกดปุ่ม Enter
function setupEnterKeyHandling() {
    const form = document.getElementById('transferForm');
    if (form) {
        form.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                e.preventDefault();
                // ไม่ให้ submit form เมื่อกด Enter
                return false;
            }
        });
    }
}

// ฟังก์ชันสำหรับปรับปรุงการแสดงผลของ Modal
function setupModalHandling() {
    const modal = document.getElementById('successModal');
    if (modal) {
        // ปิด modal เมื่อคลิกนอก modal content
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                closeSuccessModal();
            }
        });

        // ปิด modal เมื่อกดปุ่ม ESC
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && modal.style.display === 'block') {
                closeSuccessModal();
            }
        });
    }
}

// ฟังก์ชันเพื่อคัดลอกชื่อจากช่องแรกไปยังช่องลายเซ็น
function copyNameToSignature() {
    const fullName = document.getElementById('fullName').value.trim();
    const signatureName = document.getElementById('signatureName');
    
    if (fullName && signatureName && !signatureName.value.trim()) {
        signatureName.value = fullName;
    }
}

// ฟังก์ชันตั้งค่าวันที่เริ่มต้น
function setDefaultDate() {
    const today = new Date();
    const thaiMonths = [
        'มกราคม', 'กุมภาพันธ์', 'มีนาคม', 'เมษายน', 'พฤษภาคม', 'มิถุนายน',
        'กรกฎาคม', 'สิงหาคม', 'กันยายน', 'ตุลาคม', 'พฤศจิกายน', 'ธันวาคม'
    ];

    const dayElement = document.getElementById('day1');
    const monthElement = document.getElementById('month1');
    const yearElement = document.getElementById('year1');

    if (dayElement && monthElement && yearElement) {
        dayElement.value = today.getDate();
        monthElement.value = thaiMonths[today.getMonth()];
        yearElement.value = today.getFullYear() + 543; // แปลงเป็น พ.ศ.
    }
}

// ฟังก์ชันเพื่อตั้งค่าเริ่มต้นเมื่อโหลดหน้า
function initializeForm() {
    setupRealTimeValidation();
    setupEnterKeyHandling();
    setupModalHandling();

    // เพิ่ม event listener สำหรับคัดลอกชื่อไปลายเซ็น
    const fullNameInput = document.getElementById('fullName');
    if (fullNameInput) {
        fullNameInput.addEventListener('blur', copyNameToSignature);
    }

    // ตั้งค่าวันที่เริ่มต้น (วันปัจจุบัน)
    setDefaultDate();

    // เพิ่มฟีเจอร์ auto-resize สำหรับ textarea
    setupTextareaAutoResize();
}

// ฟังก์ชันสำหรับ auto-resize textarea
function setupTextareaAutoResize() {
    const textareas = document.querySelectorAll('.comment-textarea');
    textareas.forEach(textarea => {
        // เพิ่ม event listener สำหรับ auto-resize
        textarea.addEventListener('input', function() {
            this.style.height = 'auto';
            this.style.height = Math.max(this.scrollHeight, 80) + 'px';
        });

        // เพิ่ม placeholder ที่ดีขึ้น
        textarea.addEventListener('focus', function() {
            if (this.placeholder === 'กรุณาใส่ความเห็น...') {
                this.placeholder = 'พิมพ์ความเห็นของท่านที่นี่...';
            }
        });

        textarea.addEventListener('blur', function() {
            if (!this.value.trim()) {
                this.placeholder = 'กรุณาใส่ความเห็น...';
            }
        });
    });
}

// ฟังก์ชันสำหรับการพิมพ์ที่ปรับปรุงแล้ว
function printForm() {
    // ตรวจสอบข้อมูลก่อนพิมพ์
    const requiredFields = [
        'newFaculty', 'fullName', 'studentId', 'phone', 'system',
        'currentMajor', 'currentFaculty', 'newMajor', 'reason',
        'deadlineDate', 'signatureName'
    ];

    let missingFields = [];
    requiredFields.forEach(fieldId => {
        const field = document.getElementById(fieldId);
        if (field && !field.value.trim()) {
            missingFields.push(fieldId);
        }
    });

    // ตรวจสอบ checkbox ที่จำเป็น
    const requiredCheckboxes = ['gender', 'curriculum', 'studySystem'];
    requiredCheckboxes.forEach(checkboxGroup => {
        if (!selectedValues[checkboxGroup]) {
            missingFields.push(checkboxGroup);
        }
    });

    if (missingFields.length > 0) {
        const shouldPrint = confirm(
            '⚠️ พบข้อมูลไม่ครบถ้วน!\n\n' +
            'ยังมีข้อมูลที่ยังไม่ได้กรอก คุณต้องการพิมพ์ต่อไปหรือไม่?\n\n' +
            'แนะนำ: ควรกรอกข้อมูลให้ครบถ้วนก่อนพิมพ์\n\n' +
            'กด "ตกลง" เพื่อพิมพ์ หรือ "ยกเลิก" เพื่อกลับไปกรอกข้อมูล'
        );
        
        if (!shouldPrint) {
            return;
        }
    }

    // เพิ่มข้อความช่วยเหลือก่อนพิมพ์
    const printTips = confirm(
        '🖨️ เตรียมพิมพ์เอกสาร\n\n' +
        'คำแนะนำ:\n' +
        '• ตั้งค่ากระดาษเป็น A4\n' +
        '• เลือก "Print backgrounds" หรือ "พิมพ์พื้นหลัง"\n' +
        '• ตรวจสอบ Preview ก่อนพิมพ์\n\n' +
        'กด "ตกลง" เพื่อเริ่มพิมพ์'
    );
    
    if (printTips) {
        // ดำเนินการพิมพ์
        window.print();
    }
}

// ฟังก์ชันสำหรับบันทึกข้อมูลเป็น JSON (เพิ่มเติม)
function saveFormData() {
    const formData = {
        // ข้อมูลพื้นฐาน
        location: document.getElementById('location').value,
        date: {
            day: document.getElementById('day1').value,
            month: document.getElementById('month1').value,
            year: document.getElementById('year1').value
        },
        newFaculty: document.getElementById('newFaculty').value,
        
        // ข้อมูลนักศึกษา
        gender: selectedValues.gender,
        fullName: document.getElementById('fullName').value,
        studentId: document.getElementById('studentId').value,
        phone: document.getElementById('phone').value,
        system: document.getElementById('system').value,
        curriculum: selectedValues.curriculum,
        studySystem: selectedValues.studySystem,
        currentMajor: document.getElementById('currentMajor').value,
        currentFaculty: document.getElementById('currentFaculty').value,
        
        // ความประสงค์
        newMajor: document.getElementById('newMajor').value,
        reason: document.getElementById('reason').value,
        additionalDetail1: document.getElementById('additionalDetail1').value,
        additionalDetail2: document.getElementById('additionalDetail2').value,
        deadlineDate: document.getElementById('deadlineDate').value,
        signatureName: document.getElementById('signatureName').value,
        
        // ความเห็น
        comments: Array.from(document.querySelectorAll('.comment-textarea')).map(textarea => textarea.value),
        
        // การอนุมัติ
        approve1: selectedValues.approve1,
        approve2: selectedValues.approve2,
        
        // เวลาบันทึก
        savedAt: new Date().toISOString()
    };
    
    return JSON.stringify(formData, null, 2);
}

// ฟังก์ชันสำหรับโหลดข้อมูลจาก JSON (เพิ่มเติม)
function loadFormData(jsonData) {
    try {
        const data = JSON.parse(jsonData);
        
        // โหลดข้อมูลพื้นฐาน
        if (data.location) document.getElementById('location').value = data.location;
        if (data.date) {
            if (data.date.day) document.getElementById('day1').value = data.date.day;
            if (data.date.month) document.getElementById('month1').value = data.date.month;
            if (data.date.year) document.getElementById('year1').value = data.date.year;
        }
        if (data.newFaculty) document.getElementById('newFaculty').value = data.newFaculty;
        
        // โหลดข้อมูลนักศึกษา
        if (data.fullName) document.getElementById('fullName').value = data.fullName;
        if (data.studentId) document.getElementById('studentId').value = data.studentId;
        if (data.phone) document.getElementById('phone').value = data.phone;
        if (data.system) document.getElementById('system').value = data.system;
        if (data.currentMajor) document.getElementById('currentMajor').value = data.currentMajor;
        if (data.currentFaculty) document.getElementById('currentFaculty').value = data.currentFaculty;
        
        // โหลดความประสงค์
        if (data.newMajor) document.getElementById('newMajor').value = data.newMajor;
        if (data.reason) document.getElementById('reason').value = data.reason;
        if (data.additionalDetail1) document.getElementById('additionalDetail1').value = data.additionalDetail1;
        if (data.additionalDetail2) document.getElementById('additionalDetail2').value = data.additionalDetail2;
        if (data.deadlineDate) document.getElementById('deadlineDate').value = data.deadlineDate;
        if (data.signatureName) document.getElementById('signatureName').value = data.signatureName;
        
        // โหลดความเห็น
        if (data.comments) {
            const textareas = document.querySelectorAll('.comment-textarea');
            data.comments.forEach((comment, index) => {
                if (textareas[index]) {
                    textareas[index].value = comment;
                }
            });
        }
        
        return true;
    } catch (error) {
        console.error('Error loading form data:', error);
        return false;
    }
}

// เรียกใช้ฟังก์ชัน initialize เมื่อโหลดหน้าเว็บเสร็จ
document.addEventListener('DOMContentLoaded', initializeForm);
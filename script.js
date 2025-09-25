function isLeapYear(year) {
    return (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);
}

function getMaxDaysInMonth(month, year) {
    const daysInMonth = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    
    if (month === 2 && isLeapYear(year)) {
        return 29;
    }
    
    return daysInMonth[month - 1];
}

function isDateExists(day, month, year) {
    if (year < 1 || year > 9999) {
        return false;
    }
    if (month < 1 || month > 12) {
        return false;
    }

    if (day < 1) {
        return false;
    }

    const maxDays = getMaxDaysInMonth(month, year);
    
    if (day > maxDays) {
        return false;
    }

    return true;
}

function validateInputs(day, month, year) {
    // Kiểm tra năm trước
    if (isNaN(year) || year < 1 || year > 9999) {
        return {
            isValid: false,
            message: 'Invalid Input - Year must be between 1 and 9999',
            field: 'year'
        };
    }

    // Kiểm tra tháng
    if (isNaN(month) || month < 1 || month > 12) {
        return {
            isValid: false,
            message: 'Invalid Input - Month must be between 1 and 12',
            field: 'month'
        };
    }

    // Kiểm tra ngày với thông tin chi tiết
    if (isNaN(day) || day < 1) {
        return {
            isValid: false,
            message: 'Invalid Input - Day must be greater than 0',
            field: 'day'
        };
    }

    // Lấy số ngày tối đa cho tháng đó
    const maxDays = getMaxDaysInMonth(month, year);
    
    if (day > maxDays) {
        let monthName = [
            'January', 'February', 'March', 'April', 'May', 'June',
            'July', 'August', 'September', 'October', 'November', 'December'
        ][month - 1];

        let message = `Invalid Input - ${monthName} ${year} only has ${maxDays} days`;
        
        // Thông báo đặc biệt cho tháng 2
        if (month === 2) {
            if (isLeapYear(year)) {
                message = `Invalid Input - February ${year} is a leap year and only has 29 days`;
            } else {
                message = `Invalid Input - February ${year} is not a leap year and only has 28 days`;
            }
        }

        return {
            isValid: false,
            message: message,
            field: 'day'
        };
    }

    return {
        isValid: true,
        message: '',
        field: ''
    };
}

function checkDate() {
    const dayInput = document.getElementById('dayInput');
    const monthInput = document.getElementById('monthInput');
    const yearInput = document.getElementById('yearInput');
    const resultDiv = document.getElementById('result');
    
    const day = parseInt(dayInput.value);
    const month = parseInt(monthInput.value);
    const year = parseInt(yearInput.value);

    // Kiểm tra xem có input nào trống không
    if (dayInput.value === '' || monthInput.value === '' || yearInput.value === '') {
        resultDiv.textContent = 'Please enter Day, Month, and Year';
        resultDiv.style.color = '#f39c12';
        return;
    }

    // Validate inputs với thông báo chi tiết
    const validation = validateInputs(day, month, year);
    
    if (!validation.isValid) {
        resultDiv.textContent = validation.message;
        resultDiv.style.color = 'red';
        
        // Highlight field có lỗi
        highlightErrorField(validation.field);
        return;
    }

    // Nếu tất cả input hợp lệ, kiểm tra ngày có tồn tại không
    const exists = isDateExists(day, month, year);
    
    if (exists) {
        // Hiển thị thông tin ngày hợp lệ
        const date = new Date(year, month - 1, day);
        const dayOfWeek = date.toLocaleDateString('en-US', { weekday: 'long' });
        const leapInfo = isLeapYear(year) ? ' (Leap Year)' : ' (Regular Year)';
        
        resultDiv.textContent = `true - ${dayOfWeek}, ${day}/${month}/${year}${leapInfo}`;
        resultDiv.style.color = 'green';
    } else {
        resultDiv.textContent = 'false - Date does not exist';
        resultDiv.style.color = 'red';
    }

    // Xóa highlight lỗi nếu có
    clearErrorHighlight();
}

function highlightErrorField(field) {
    // Xóa highlight cũ trước
    clearErrorHighlight();
    
    let input;
    switch(field) {
        case 'day':
            input = document.getElementById('dayInput');
            break;
        case 'month':
            input = document.getElementById('monthInput');
            break;
        case 'year':
            input = document.getElementById('yearInput');
            break;
    }
    
    if (input) {
        input.style.borderColor = '#e74c3c';
        input.style.boxShadow = '0 0 0 3px rgba(231, 76, 60, 0.2)';
    }
}

function clearErrorHighlight() {
    const inputs = ['dayInput', 'monthInput', 'yearInput'];
    inputs.forEach(inputId => {
        const input = document.getElementById(inputId);
        if (input) {
            input.style.borderColor = '';
            input.style.boxShadow = '';
        }
    });
}

// Hàm clear tất cả input và result
function clearAll() {
    document.getElementById('dayInput').value = '';
    document.getElementById('monthInput').value = '';
    document.getElementById('yearInput').value = '';
    document.getElementById('result').textContent = '';
    clearErrorHighlight();
}

document.addEventListener('DOMContentLoaded', function() {
    // Kiểm tra khi nhấn Enter
    document.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            checkDate();
        }
    });

    // Thêm event listener cho nút Clear nếu có
    const clearButton = document.querySelector('.btn-secondary');
    if (clearButton) {
        clearButton.addEventListener('click', clearAll);
    }

    // Xóa highlight lỗi khi user bắt đầu nhập lại
    const inputs = ['dayInput', 'monthInput', 'yearInput'];
    inputs.forEach(inputId => {
        const input = document.getElementById(inputId);
        if (input) {
            input.addEventListener('input', clearErrorHighlight);
        }
    });
});
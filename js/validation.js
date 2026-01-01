const showError = (spanId, message) => {
  const spanElement = document.getElementById(spanId);
  if (spanElement) {
    spanElement.innerText = message;
    spanElement.style.display = "inline";
  }
};

const clearError = (spanId) => {
  const spanElement = document.getElementById(spanId);
  if (spanElement) {
    spanElement.innerText = "";
    spanElement.style.display = "none";
  }
};

const kiemtraRong = (value, spanId, message) => {
  if (!value || value.trim() === "") {
    showError(spanId, message);
    return false;
  }
  clearError(spanId);
  return true;
};

// Tài khoản tối đa 4 - 6 ký số, không để trống
const kiemtraFormatTaiKhoan = (tk, spanId) => {
  const regex = /^[0-9]{4,6}$/;
  if (!regex.test(tk)) {
    showError(spanId, "Tài khoản phải gồm 4-6 ký số");
    return false;
  }
  clearError(spanId);
  return true;
};

// Tên nhân viên phải là chữ, không để trống
const kiemtraFormatTen = (name, spanId) => {
  const regex = /^[A-Za-zÀ-ỹ\s]+$/;
  if (!regex.test(name)) {
    showError(spanId, "Tên nhân viên chỉ được chứa chữ cái!");
    return false;
  }
  clearError(spanId);
  return true;
};

//Email phải đúng định dạng, không để trống
const kiemtraFormatEmail = (email, spanId) => {
  const regex = /^[\w.-]+@([\w-]+\.)+[\w-]{2,4}$/;
  if (!regex.test(email)) {
    showError(spanId, "Email không đúng định dạng!");
    return false;
  }
  clearError(spanId);
  return true;
};

// mật Khẩu từ 6-10 ký tự (chứa ít nhất 1 ký tự số, 1 ký tự in hoa, 1 ký tự đặc biệt), không để trống
const kiemtraFormatPassword = (password, spanId) => {
  const regex = /^(?=.*[0-9])(?=.*[A-Z])(?=.*[^A-Za-z0-9]).{6,10}$/;
  if (!regex.test(password)) {
    showError(
      spanId,
      "Mật khẩu 6-10 ký tự, gồm ít nhất 1 số, 1 chữ hoa và 1 ký tự đặc biệt!"
    );
    return false;
  }
  clearError(spanId);
  return true;
};

//  Ngày làm không để trống, định dạng mm/dd/yyyy
const kiemtraFormatNgay = (date, spanId) => {
  const regex = /^(0[1-9]|1[0-2])\/(0[1-9]|[12][0-9]|3[01])\/\d{4}$/;
  if (!regex.test(date)) {
    showError(spanId, "Ngày làm phải theo định dạng mm/dd/yyyy!");
    return false;
  }
  clearError(spanId);
  return true;
};

// Lương cơ bản 1 000 000 - 20 000 000, không để trống
const kiemtraFormatLuong = (salary, spanId) => {
  const value = Number(salary);

  if (isNaN(value) || value < 1000000 || value > 20000000) {
    showError(spanId, "Lương cơ bản phải từ 1,000,000 đến 20,000,000!");
    return false;
  }
  clearError(spanId);
  return true;
};

//Chức vụ phải chọn chức vụ hợp lệ (Giám đốc, Trưởng Phòng, Nhân Viên)
const kiemtraFormatChucVu = (chucVu, spanId) => {
  const value = Number(chucVu);

  const validRoles = ["Giám đốc", "Trưởng phòng", "Nhân viên"];
  if(!validRoles.includes(chucVu)) {
    showError(spanId, "Vui lòng chọn chức vụ hợp lệ!");
    return false;
  }
  clearError(spanId);
  return true;
};

// Số giờ làm trong tháng 80 - 200 giờ, không để trống
const kiemtraFormatGioLam = (gioLam, spanId) => {
  const value = Number(gioLam);

  if(isNaN(value) || value < 80 || value > 200) {
    showError(spanId, "Giờ làm phải từ 80 đến 200 giờ/tháng!");
    return false;
  }
  clearError(spanId);
  return true;
};


const validateForm = (mode = "create") => {
  let isValid = true;

  const taiKhoan = document.getElementById("tknv").value;
  const hoTen = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const matKhau = document.getElementById("password").value;
  const ngayLam = document.getElementById("datepicker").value;
  const luongCB = document.getElementById("luongCB").value;
  const chucVu = document.getElementById("chucvu").value;
  const gioLam = document.getElementById("gioLam").value;

  // Kiểm tra tài khoản
  if (!kiemtraRong(taiKhoan, "tbTKNV", "Tài khoản không được để trống!")) {
    isValid = false;
  } else if (!kiemtraFormatTaiKhoan(taiKhoan, "tbTKNV")) {
    isValid = false;
  }
  // Kiểm tra họ tên
  if (!kiemtraRong(hoTen, "tbTen", "Tên nhân viên không được để trống!")) {
    isValid = false;
  } else if (!kiemtraFormatTen(hoTen, "tbTen")) {
    isValid = false;
  }

  // Kiểm tra email
  if (!kiemtraRong(email, "tbEmail", "Email không được để trống!")) {
    isValid = false;
  } else if (!kiemtraFormatEmail(email, "tbEmail")) {
    isValid = false;
  }

  // Kiểm tra password
  if (!kiemtraRong(matKhau, "tbMatKhau", "Password không được để trống!")) {
    isValid = false;
  } else if (!kiemtraFormatPassword(matKhau, "tbMatKhau")) {
    isValid = false;
  }

  // Kiểm tra ngày làm
  if (!kiemtraRong(ngayLam, "tbNgay", "Ngày làm không được để trống!")) {
    isValid = false;
  } else if (!kiemtraFormatNgay(ngayLam, "tbNgay")) {
    isValid = false;
  }

  // Kiểm tra lương
  if (!kiemtraRong(luongCB, "tbLuongCB", "Lương cơ bản không được để trống!")) {
    isValid = false;
  } else if (!kiemtraFormatLuong(luongCB, "tbLuongCB")) {
    isValid = false;
  }

  // Kiểm tra chức vụ
  if (!kiemtraRong(chucVu, "tbChucVu", "Chức vụ không được để trống!")) {
    isValid = false;
  } else if (!kiemtraFormatChucVu(chucVu, "tbChucVu")) {
    isValid = false;
  }

  // Kiểm tra giờ làm
 if (!kiemtraRong(gioLam, "tbGioLam", "Giờ làm không được để trống!")) {
    isValid = false;
  } else if (!kiemtraFormatGioLam(gioLam, "tbGioLam")) {
    isValid = false;
  }
  
  return isValid;
};

document.getElementById("tknv").oninput = (event) => {
  const value = event.target.value;
  if (!kiemtraRong(value, "tbTKNV", "Tài khoản không được để trống!")) return;
  kiemtraFormatTaiKhoan(value, "tbTKNV");
};

document.getElementById("name").oninput = (event) => {
  const value = event.target.value;
  if (!kiemtraRong(value, "tbTen", "Tên nhân viên không được để trống!"))
    return;
  kiemtraFormatTen(value, "tbTen");
};

document.getElementById("email").oninput = (event) => {
  const value = event.target.value;
  if (!kiemtraRong(value, "tbEmail", "Email không được để trống!")) return;
  kiemtraFormatEmail(value, "tbEmail");
};

document.getElementById("password").oninput = (event) => {
  const value = event.target.value;
  if (!kiemtraRong(value, "tbMatKhau", "Mật khẩu không được để trống!")) return;
  kiemtraFormatPassword(value, "tbMatKhau");
};

document.getElementById("datepicker").oninput = (event) => {
  const value = event.target.value;
  if (!kiemtraRong(value, "tbNgay", "Ngày làm không được để trống!")) return;
  kiemtraFormatNgay(value, "tbNgay");
};

document.getElementById("luongCB").oninput = (event) => {
  const value = event.target.value;
  if (!kiemtraRong(value, "tbLuongCB", "Lương cơ bản không được để trống!"))
    return;
  kiemtraFormatLuong(value, "tbLuongCB");
};

document.getElementById("chucvu").oninput = (event) => {
  const value = event.target.value;
  if (!kiemtraRong(value, "tbChucVu", "Chức vụ không được để trống!"))
    return;
  kiemtraFormatChucVu(value, "tbChucVu");
};


document.getElementById("gioLam").oninput = (event) => {
  const value = event.target.value;
  if (!kiemtraRong(value, "tbGioLam", "Giờ làm không được để trống!"))
    return;
  kiemtraFormatGioLam(value, "tbGioLam");
};

class NhanVien {
  constructor(
    taiKhoan,
    hoTen,
    email,
    matKhau,
    ngayLam,
    luongCB,
    chucVu,
    gioLam
  ) {
    this.taiKhoan = taiKhoan;
    this.hoTen = hoTen;
    this.email = email;
    this.matKhau = matKhau;
    this.ngayLam = ngayLam;
    this.luongCB = Number(luongCB);
    this.chucVu = chucVu;
    this.gioLam = Number(gioLam);
  }

  tinhTongLuong() {
    let tongLuong = 0;
    const role = this.chucVu.toLowerCase();

    if (role === "giám đốc") {
      tongLuong = this.luongCB * 3;
    } else if (role === "trưởng phòng") {
      tongLuong = this.luongCB * 2;
    } else if (role === "nhân viên") {
      tongLuong = this.luongCB * 1;
    } else {
      tongLuong = this.luongCB;
    }
    return tongLuong;
  }

  xepLoai() {
    if (this.gioLam >= 192) {
      return "Nhân viên xuất sắc";
    } else if (this.gioLam >= 176) {
      return "Nhân viên giỏi";
    } else if (this.gioLam >= 160) {
      return "Nhân viên khá";
    } else {
      return "Nhân viên trung bình";
    }
  }
}

class Dsnv {
  constructor() {
    this.Dsnv = [];
  }
  themNV(nv) {
    this.Dsnv.push(nv);
  }
}

let listNV = new Dsnv();

const showListNV = (filterDsnv = listNV.Dsnv) => {
  let tbody = document.getElementById("tableDanhSach");
  let content = "";
  for (let nv of filterDsnv) {
    content += `
      <tr>
        <td>${nv.taiKhoan}</td>
        <td>${nv.hoTen}</td>
        <td>${nv.email}</td>
        <td style="display:none">${nv.matKhau}</td>
        <td>${nv.ngayLam}</td>
        <td>${nv.chucVu}</td>
        <td style="display:none">${nv.luongCB}</td>
        <td style="display:none">${nv.gioLam}</td>
        <td>${nv.tinhTongLuong().toLocaleString()}</td>
        <td>${nv.xepLoai()}</td>
        <td>
        <button class="btn btn-danger btn-sm m-2" onclick="deleteNV('${
          nv.taiKhoan
        }')">Xóa</button>
        <button class="btn btn-success btn-sm"
        data-toggle="modal"
        data-target="#myModal"
        onclick="editNV('${nv.taiKhoan}')">
        Cập nhật</button>
        </td>
      </tr>
    `;
  }
  tbody.innerHTML = content;
};

document.getElementById("btnThemNV").onclick = () => {
  if (!validateForm("create")) {
    alert("Dữ liệu nhập vào không hợp lệ. Vui lòng kiểm tra lại!");
    return;
  }

  const taiKhoan = document.getElementById("tknv").value;
  const hoTen = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const matKhau = document.getElementById("password").value;
  const ngayLam = document.getElementById("datepicker").value;
  const luongCB = document.getElementById("luongCB").value;
  const chucVu = document.getElementById("chucvu").value;
  const gioLam = document.getElementById("gioLam").value;

  const nv = new NhanVien(
    taiKhoan,
    hoTen,
    email,
    matKhau,
    ngayLam,
    luongCB,
    chucVu,
    gioLam
  );

  listNV.themNV(nv);

  showListNV();

  console.log("Danh sách nhân viên hiện tại:", listNV.Dsnv);

  localStorage.setItem("listNV", JSON.stringify(listNV.Dsnv));

  document.getElementById("formNV").reset();
};

//Xóa nhân viên
function deleteNV(taiKhoan) {
  listNV.Dsnv = listNV.Dsnv.filter((nv) => nv.taiKhoan !== taiKhoan);
  showListNV();
  localStorage.setItem("listNV", JSON.stringify(listNV.Dsnv));
  console.log("Xóa nhân viên", taiKhoan);
}

//Cập nhật
function editNV(taiKhoan) {
  const nv = listNV.Dsnv.find((nv) => nv.taiKhoan === taiKhoan);
  if (!nv) return;

  document.getElementById("tknv").value = nv.taiKhoan;
  document.getElementById("name").value = nv.hoTen;
  document.getElementById("email").value = nv.email;
  document.getElementById("password").value = nv.matKhau;
  document.getElementById("datepicker").value = nv.ngayLam;
  document.getElementById("luongCB").value = nv.luongCB;
  document.getElementById("chucvu").value = nv.chucVu;
  document.getElementById("gioLam").value = nv.gioLam;

  document.getElementById("tknv").disabled = true;
  document.getElementById("btnCapNhat").style.display = "inline-block";
  document.getElementById("btnThemNV").style.display = "none";
}

document.getElementById("btnCapNhat").onclick = () => {
  if (!validateForm("update")) {
    alert("Dữ liệu nhập vào không hợp lệ. Vui lòng kiểm tra lại!");
    return;
  }
  const taiKhoan = document.getElementById("tknv").value;
  const hoTen = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const matKhau = document.getElementById("password").value;
  const ngayLam = document.getElementById("datepicker").value;
  const luongCB = document.getElementById("luongCB").value;
  const chucVu = document.getElementById("chucvu").value;
  const gioLam = document.getElementById("gioLam").value;

  const index = listNV.Dsnv.findIndex((nv) => nv.taiKhoan === taiKhoan);
  if (index !== -1) {
    listNV.Dsnv[index] = new NhanVien(
      taiKhoan,
      hoTen,
      email,
      matKhau,
      ngayLam,
      luongCB,
      chucVu,
      gioLam
    );
  }
  showListNV();
  localStorage.setItem("listNV", JSON.stringify(listNV.Dsnv));

  // Reset form
  document.getElementById("formNV").reset();
  document.getElementById("tknv").disabled = false;
  document.getElementById("btnCapNhat").style.display = "none";
  document.getElementById("btnThemNV").style.display = "inline-block";

  $("#myModal").modal("hide");
};

// Tìm Nhân Viên theo loại (xuất săc, giỏi, khá...) và hiển thị

function searchSVByName(keyword) {
  const key = keyword.trim().toLowerCase();

  const result = listNV.Dsnv.filter((nv) =>
    nv.xepLoai().toLowerCase().includes(key)
  );

  showListNV(result);
}

document.getElementById("btnTimNV").onclick = () => {
  let keyword = document.getElementById("searchName").value;
  searchSVByName(keyword);
};

document.getElementById("searchName").onkeydown = (event) => {
  if (event.key === "Enter") {
    let keyword = document.getElementById("searchName").value;
    searchSVByName(keyword);
  }
};

function getDataFromLocalStorage() {
  const data = JSON.parse(localStorage.getItem("listNV"));

  if (!data) return;

  listNV.Dsnv = data.map(
    (nv) =>
      new NhanVien(
        nv.taiKhoan,
        nv.hoTen,
        nv.email,
        nv.matKhau,
        nv.ngayLam,
        nv.luongCB,
        nv.chucVu,
        nv.gioLam
      )
  );

  showListNV();
}

document.addEventListener("DOMContentLoaded", () => {
  getDataFromLocalStorage();
});

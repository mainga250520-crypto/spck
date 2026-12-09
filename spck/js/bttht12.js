
function kiemTraSoLuong(soLuong) {
    if (Number.isInteger(soLuong) && soLuong > 0) {
        return true;
    } else {
        return false;
    }
}


function tinhThanhTien(soLuong, donGia) {
    return soLuong * donGia;
}


const tenKhachHang = "Nguyễn Văn An";
const soLuong = 5;
const donGia = 250000;
const loaiKhachHang = "thanh-vien";

console.log("Tên khách hàng:", tenKhachHang);
console.log("Số lượng:", soLuong);
console.log("Đơn giá:", donGia);
console.log("Loại khách hàng:", loaiKhachHang);

console.log("Số lượng hợp lệ:", kiemTraSoLuong(soLuong));
console.log("Thành tiền:", tinhThanhTien(soLuong, donGia));
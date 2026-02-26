const danhSachCauThu = [
    { name: "Messi", years: 18, salary: 100 },
    { name: "Ronaldo", years: 20, salary: 90 },
    { name: "Neymar", years: 12, salary: 85 },
    { name: "Modric", years: 22, salary: 70 },
    { name: "Mbappe", years: 7, salary: 110 } 
];
/**
 * Hàm phân tích lương cầu thủ
 * @param {number} soNamToiThieu - Số năm thi đấu tối thiểu để xét
 * @param {Array} danhSach - Mảng chứa các object cầu thủ
 * @author HMD (26/02/2026)
 */
function phanTichLuong(soNamToiThieu, danhSach) {
    //lọc ra những người đủ điều kiện 
    let danhSachDaLoc = danhSach.filter(cauThu => cauThu.years >= soNamToiThieu);
    //ktra nếu không có ai đủ điều kiện thì trả về kết quả rỗng luôn
    if (danhSachDaLoc.length === 0) {
        return {
            totalSalary: 0,
            highestPaid: null,
            lowestPaid: null
        };
    }
    //khởi tạo các giá trị ban đầu để tính toán
    let tongLuong = 0;
    let nguoiLuongCaoNhat = danhSachDaLoc[0]; 
    let nguoiLuongThapNhat = danhSachDaLoc[0]; 
    //dùng vòng lặp để duyệt qua danh sách đã lọc
    for (let i = 0; i < danhSachDaLoc.length; i++) {
        let cauThuHienTai = danhSachDaLoc[i];
        tongLuong += cauThuHienTai.salary;
        if (cauThuHienTai.salary > nguoiLuongCaoNhat.salary) {
            nguoiLuongCaoNhat = cauThuHienTai;
        }
        if (cauThuHienTai.salary < nguoiLuongThapNhat.salary) {
            nguoiLuongThapNhat = cauThuHienTai;
        }
    }
    //trả về kết quả cuối cùng dưới dạng một Object
    return {
        totalSalary: tongLuong,
        highestPaid: nguoiLuongCaoNhat,
        lowestPaid: nguoiLuongThapNhat
    };
}
console.log("Kết quả với 10 năm kinh nghiệm:");
let ketQua1 = phanTichLuong(10, danhSachCauThu);
console.log(ketQua1);
console.log("Kết quả với 30 năm kinh nghiệm:");
let ketQua2 = phanTichLuong(30, danhSachCauThu);
console.log(ketQua2);
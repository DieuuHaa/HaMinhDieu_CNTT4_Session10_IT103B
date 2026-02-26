const players = [
    { name: "Messi", years: 18, salary: 100 },
    { name: "Ronaldo", years: 20, salary: 90 },
    { name: "Neymar", years: 12, salary: 85 },
    { name: "Modric", years: 22, salary: 70 },
    { name: "Mbappe", years: 7, salary: 110 }
];
/**
 * Hàm phân tích lương của các cầu thủ theo số năm kinh nghiệm
 * @param {number} minYears - Số năm thi đấu tối thiểu
 * @param {Array} teamPlayers - Mảng chứa danh sách các cầu thủ
 * @author HMD (26/02/2026)
 */
function analyzeSalary(minYears, teamPlayers) {
    //lọc ra các cầu thủ có số năm thi đấu
    let danhSachDaLoc = teamPlayers.filter(function(player) {
        return player.years >= minYears;
    });
    //ktra nếu không có cầu thủ nào đạt điều kiện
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
    //duyệt qua danh sách đã lọc để tính tổng và tìm Max/Min
    for (let i = 0; i < danhSachDaLoc.length; i++) {
        let cauThuHienTai = danhSachDaLoc[i];
        tongLuong = tongLuong + cauThuHienTai.salary;
        if (cauThuHienTai.salary > nguoiLuongCaoNhat.salary) {
            nguoiLuongCaoNhat = cauThuHienTai; 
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
console.log("Kết quả phân tích (>= 10 năm):");
console.log(analyzeSalary(10, players));
console.log("Kết quả phân tích (>= 30 năm):");
console.log(analyzeSalary(30, players));
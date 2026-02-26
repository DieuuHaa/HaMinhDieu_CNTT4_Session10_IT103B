const players = [
    { name: "Messi", goals: 25 },
    { name: "Ronaldo", goals: 30 },
    { name: "Neymar", goals: 18 },
    { name: "Mbappe", goals: 13 },
    { name: "Hải Con", goals: 3 } 
];
/**
 * Hàm tính tổng số bàn thắng của các cầu thủ đủ điều kiện
 * @param {number} minGoals - Số bàn thắng tối thiểu cần đạt
 * @param {Array} teamPlayers - Mảng chứa danh sách các cầu thủ
 * @author HMD (26/02/2026)
 */
function getFilteredTotalGoals(minGoals, teamPlayers) {
    //lọc ra danh sách những cầu thủ có số bàn thắng >= minGoals
    let danhSachDatChuan = teamPlayers.filter(function(player) {
        return player.goals >= minGoals;
    });
    //tính tổng số bàn thắng của danh sách đã lọc
    let tongBanThang = 0;
    for (let i = 0; i < danhSachDatChuan.length; i++) {
        tongBanThang = tongBanThang + danhSachDatChuan[i].goals;
    }
    //trả về kết quả cuối cùng
    return tongBanThang;
}
let ketQua1 = getFilteredTotalGoals(5, players);
console.log("Tổng các bàn thắng của các cầu thủ đạt đủ chỉ tiêu là : " + ketQua1);
let ketQua2 = getFilteredTotalGoals(50, players);
console.log("Tổng các bàn thắng của các cầu thủ đạt đủ chỉ tiêu là : " + ketQua2);
const player = {
    name: "Messi",
    position: "Forward",
    age: 36,
    goals: 25,
    assists: 15
};
/**
 * @param {Object} playerObj - Đối tượng cầu thủ truyền vào
 * @author HMD (26/02/2026)
 */
functifunctit{
    //truy cập bằng dấu chấm (Dot notation) - Phổ biến nhất
    console.log("Tên: " + playerObj.name);
    console.log("Vị trí: " + playerObj.position);
    console.log("Tuổi: " + playerObj.age);
    //truy cập bằng dấu ngoặc vuông 
    console.log("Bàn thắng mùa này: " + playerObj["goals"]);
    console.log("Kiến tạo mùa này: " + playerObj["assists"]);
    // Tính toán dựa trên dữ liệu từ Object
    let tongDongGop = playerObj.goals + playerObj.assists;
    console.log("Tổng đóng góp: " + tongDongGop);
}
showPlayerInfo(player);
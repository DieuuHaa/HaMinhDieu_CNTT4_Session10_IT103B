let choice;

let squad = [
    { id: 1, name: "Nguyen Van A", goals: 10, position: "FW" },

    { id: 2, name: "Tran Van B", goals: 5,  position: "MF" },

    { id: 3, name: "Le Van C",   goals: 0,  position: "DF" },

    { id: 4, name: "Pham Van D", goals: 12, position: "FW" },

    { id: 5, name: "Dang Van E", goals: 0,  position: "GK" }
];

/**
 * Hàm hiển thị danh sách cầu thủ
 * @param {Array} squads Mảng chứa danh sách cầu thủ
 * @author HMD (26/02/2026)
 */
const renderData = (squads) => {
    squads.forEach((player) => {
        // Sử dụng player thay cho squad để truy cập đúng phần tử trong vòng lặp
        console.log(`Mã [${player.id}] - [${player.name}] - [${player.position}] - [${player.goals}] bàn`);
    });
}
/**
 * Thêm cầu thủ vào mảng
 * @param {Array} squads Mảng chứa danh sách cầu thủ cần thêm 
 * @param {Object} player Thông tin đối tượng cầu thủ cần thêm 
 */
const createPlayer = (squads, player) => {
    // Thêm vào đầu mảng như code mẫu của bạn
    squads.unshift(player);
}

/**
 * Hàm tìm kiếm cầu thủ theo ID
 * @param {Array} squads Mảng chứa danh sách cầu thủ cần tìm
 * @param {number} id Mã ID cần tìm kiếm
 * @returns {Object|undefined} Trả về đối tượng cầu thủ nếu thấy, ngược lại trả về undefined
 */
const findPlayer = (squads, id) => {
    const player = squads.find((p) => p.id === id);
    return player;
}

/**
 * Hàm cập nhật bàn thắng cho cầu thủ (+1 bàn)
 * @param {Array} squads Mảng chứa danh sách cầu thủ
 * @param {number} id Mã ID của cầu thủ vừa ghi bàn
 */
const updateGoal = (squads, id) => {
    // Tìm kiếm vị trí phần tử trong mảng
    const playerIndex = squads.findIndex((player) => player.id === id);
    
    if (playerIndex !== -1) {
        // Tìm thấy: Cộng thêm 1 bàn thắng vào thuộc tính goals
        squads[playerIndex].goals += 1;
        alert(`Đã cập nhật bàn thắng cho cầu thủ ${squads[playerIndex].name} thành ${squads[playerIndex].goals} bàn`);
    } else {
        // Không tìm thấy
        console.log("Không tìm thấy cầu thủ để cập nhật");
    }
}

/**
 * Hàm xóa cầu thủ khỏi đội bóng (Chuyển nhượng)
 * @param {Array} squads Mảng chứa danh sách cầu thủ
 * @param {number} id Mã ID cầu thủ cần xóa
 */
const deletePlayer = (squads, id) => {
    const index = squads.findIndex(p => p.id === id);
    if (index !== -1) {
        const removed = squads.splice(index, 1);
        alert(`Đã xóa cầu thủ: ${removed[0].name} khỏi đội hình.`);
    } else {
        alert("Không tìm thấy ID cầu thủ cần xóa.");
    }
}
do {
    choice = +prompt(`
        --- FOOTBALL MANAGER PRO ---

        1. Xem đội hình

        2. Thêm cầu thủ

        3. Tìm kiếm (theo ID)

        4. Cập nhật bàn thắng

        5. Xóa cầu thủ (Chuyển nhượng)

        0. Thoát
    `);

    switch (choice) {
        case 1:
            console.log("DANH SÁCH CẦU THỦ:");
            renderData(squad);
            break;

        case 2:
            // Lấy thông tin người dùng
            const name = prompt("Nhập tên cầu thủ:");
            const goals = +prompt("Nhập số bàn thắng:");
            const position = prompt("Nhập tên vị trí:");
            // Tạo ID tự động dựa trên độ dài mảng (hoặc dùng Date.now() để tránh trùng)
            const id = squad.length > 0 ? squad[0].id + 1 : 1; 
            // Gom tất cả thông tin thành 1 đối tượng
            const newPlayer = {
                id,
                name,
                position,
                goals,
            };
            // Gọi hàm thêm vào đầu mảng (giữ nguyên logic case 2 của bạn)
            createPlayer(squad, newPlayer);
            alert("Thêm cầu thủ thành công!");
            break;
        case 3:
            const searchId = +prompt("Nhập ID cần tìm kiếm:");
            const resultFind = findPlayer(squad, searchId);
            if (resultFind) {
                console.log(`KẾT QUẢ: Mã [${resultFind.id}] - [${resultFind.name}] - [${resultFind.position}] - [${resultFind.goals}] bàn`);
            } else {
                console.log("Không tìm thấy cầu thủ");
            }
            break;
        case 4:
            const idToUpdate = +prompt("Nhập ID cầu thủ vừa ghi bàn:");
            updateGoal(squad, idToUpdate);
            break;
        case 5:
            const idToDelete = +prompt("Nhập ID cầu thủ cần xóa:");
            deletePlayer(squad, idToDelete);
            break;
        case 0:
            alert("Thoát chương trình!");
            break;
        default:
            alert("Vui lòng chọn lại từ 0-5");
            break;
    }
} while (choice !== 0);
const lichSuDoiBong = [
    {
        ten: "Messi",
        viTri: "Forward",
        quocTich: "Argentina",
        cacMuaGiai: [
            { nam: "2021-2022", banThang: 11, kienTao: 14, soTran: 34, theVang: 1 },
            { nam: "2022-2023", banThang: 28, kienTao: 12, soTran: 30, theVang: 2 },
            { nam: "2023-2024", banThang: 25, kienTao: 15, soTran: 30, theVang: 3 }
        ]
    },
    {
        ten: "Ronaldo",
        viTri: "Forward",
        quocTich: "Portugal",
        cacMuaGiai: [
            { nam: "2021-2022", banThang: 24, kienTao: 3, soTran: 38, theVang: 5 },
            { nam: "2022-2023", banThang: 18, kienTao: 4, soTran: 30, theVang: 4 }
        ]
    }
];
/**
 * Hàm tạo báo cáo mùa giải của một cầu thủ cụ thể
 * @author HMD (26/02/2026)
 */
function taoBaoCaoCauThu(tenCanTim, lichSu) {
    //tìm cầu thủ trong mảng bằng hàm find
    let cauThuFound = lichSu.find(item => item.ten === tenCanTim);
    //ktra nếu không tìm thấy
    if (!cauThuFound) {
        return "Không tìm thấy cầu thủ " + tenCanTim;
    }
    //khởi tạo các biến để tính tổng
    let tongSoTran = 0;
    let tongBanThang = 0;
    let tongKienTao = 0;
    let tongTheVang = 0;
    //biến để lưu mùa giải tốt nhất
    let muaTotNhat = cauThuFound.cacMuaGiai[0];
    //duyệt qua danh sách các mùa giải để tính toán
    cauThuFound.cacMuaGiai.forEach(mua => {
        tongSoTran += mua.soTran;
        tongBanThang += mua.banThang;
        tongKienTao += mua.kienTao;
        tongTheVang += mua.theVang;
        if (mua.banThang > muaTotNhat.banThang) {
            muaTotNhat = mua;
        } else if (mua.banThang === muaTotNhat.banThang) {
            if (mua.kienTao > muaTotNhat.kienTao) {
                muaTotNhat = mua;
            }
        }
    });
    let baoCao = {
        ten: cauThuFound.ten,
        viTri: cauThuFound.viTri,
        quocTich: cauThuFound.quocTich,
        thongKeSuNghiep: {
            tongSoTran: tongSoTran,
            tongBanThang: tongBanThang,
            tongKienTao: tongKienTao,
            tongTheVang: tongTheVang,
            trungBinhBanThang: parseFloat((tongBanThang / tongSoTran).toFixed(2)),
            trungBinhKienTao: parseFloat((tongKienTao / tongSoTran).toFixed(2)),
            muaGiaiTotNhat: {
                nam: muaTotNhat.nam,
                banThang: muaTotNhat.banThang,
                kienTao: muaTotNhat.kienTao
            }
        }
    };
    return baoCao;
}
let ketQua = taoBaoCaoCauThu("Messi", lichSuDoiBong);
console.log(ketQua);
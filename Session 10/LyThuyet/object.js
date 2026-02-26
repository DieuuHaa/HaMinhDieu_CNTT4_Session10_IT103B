//Khai báo đối tượng 
//const objec_name = {
// key: value
//}
const user = {
    userName: "Nguyễn Văn A",
    age: 25,
    isMarried: true,
    email: "nva@gmail.com",
}

//Thao tác đọc
//   Truy cập thông qua ký tự "."
console.log("userName: ", user.userName);
console.log("age: ", user.age);

//  Truy cập thông qua ["key"]
console.log("userName: ",user["userName"]);

//Thao tác đọc tất cả in4 trong 1 đtuong
for(const key in user){
    console.log("key", key);
    console.log("key-value:",key,user[key]);
}

//lấy ra danh sách các keys của đtuong (trả về 1 mảng các key)
console.log("Danh sách key: ",Object.keys(user));
console.log("Danh sách value:",Object.values(user));

//  Thêm key và value vào đtuong
console.log("Trc thêm:",user);

user.dateOfBirth = "20/11/1995"
console.log("Sau thêm:  ",user);

//Cập nhật đtuong
user.userName = "lê văn B";
console.log("Sau cập nhật: ",user);

//Xóa key đtuong: Dùng khi xóa trg ko cần thiết trc khi gửi dữ liệu từ form..
delete user.isMarried;
console.log("Sau xóa: ",user);




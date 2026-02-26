const products = [
    {
        id: 1,
        productName: "Cam",
        price: 10000000,
    },
    {
        id: 2,
        productName: "Xoài",
        price: 2000000,
    },
];

/**
 * Hàm format định dạng tiền tệ
 * @param {*} price Giá tiền cần định dạng
 * @returns Giá tiền đã đc định dạng
 */
const formatCurrency = (price) =>{
    return price.toLocaleString ("it-IT", {style:"currency", currency:"VND"});
};
//Đọc dữ liệu
console.info("Danh sách sp:");
products.forEach ((product) => {
    //Tên sp: C - Giá: 100000

    console.log(product);
    console.log(`Tên sp: ${product.productName} - Giá: ${formatCurrency(product.price)}`,
);
});

//thêm dữ liệu vào mảng
//Tạo đtuong mới
const newProduct={
    id: 1,
    productName:"Dưa hấu",
    price: 50000000,
}
products.push(newProduct);
console.info("Danh sách sp sau khi thêm:");
products.forEach((product)=>{
    console.log(`Tên sp: ${product.productName} - Giá: ${formatCurrency(product.price)}`,
);
});

//Xóa dữ liệu
product.splice(0, 1);
console.info("Danh sách sp sau khi xóa:");
products.forEach((product)=>{
    console.log(`Tên sp: ${product.productName} - Giá: ${formatCurrency(product.price)}`,
);
});

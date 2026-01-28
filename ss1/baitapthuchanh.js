// khai báo các biến cần thiết 
let bookName = "Lập trình FE với JavaScript"//tên sách
let authorName = "Nguyễn Võ Trung Kiên"//tên tác giả
let puslish = 2020//năm xuất bản
let price = 100000;//giá của 1 cuốn sách
let quantity = 100//số lượng kho
//xây dụng các chức năng theo yêu cầu
// // 1.Chuẩn hóa dữ liệu:
// - Tên sách: Loại bỏ khoảng trắng thừa ở 2 đầu (trim) và chuyển tất cả thành chữ in hoa.
console.log("tên sách sau khi chuyển hoá: ", bookName.trim().toUpperCase());

// - Tên tác giả: Chuyển thành chữ in hoa.
console.log("tên tác giả sau khi chuyển hoá: ", authorName.toUpperCase());

// Tạo mã định danh (Book ID):
// - Mã sách được tạo tự động theo công thức: 3 ký tự đầu của Tên tác giả + Năm xuất bản + một số ngẫu nhiên từ 1 đến 1000.
// - Ví dụ: Tác giả "NGUYEN VAN A", năm "2020", số ngẫu nhiên "123" -> Mã sách: "NGU2020-123"
console.log("3 ký tự đầu của tên tác giả: ", authorName.slice(0,3));
console.log("Năm xuất bản: ", puslish);
console.log("số ngẫu nhiên từ 1 đến 1000", Math.ceil(Math.random() * 1000));

let boxID = `${authorName.slice(0,3)}${puslish}-${Math.ceil(Math.random() * 1000)}`
console.log("Mã sách ngẫu nhiên là: ", boxID);

// Tính toán số liệu:
// - Tuổi của sách: Tính xem sách đã xuất bản được bao nhiêu năm (Lấy năm hiện tại là 2026 trừ đi Năm xuất bản).
// lấy ra năm hiện tại
let year = new Date().getFullYear();
let month = new Date().getMonth();
let day = new Date().getDay();
let hour = new Date().getHours();
let minute = new Date().getMinutes();
let second = new Date().getSeconds();
let minisecond = new Date().getMilliseconds();

//tuổi của sách
let bookAge = year - puslish
console.log("tuổi của sách là: ", bookAge);


console.log("year", year);

// - Tổng giá trị nhập kho: Giá tiền x Số lượng.
let totalPrice = price * quantity
console.log("tổng giá trị nhập kho: ",totalPrice);


console.log(`--- PHIẾU NHẬP KHO ---

Mã sách: ${boxID}

Tên sách: ${bookName.trim().toUpperCase()}

Tác giả: ${authorName.toUpperCase()}

Năm xuất bản: ${puslish}

Tuổi sách: ${bookAge}

Tổng giá trị: ${totalPrice}

Ngăn kệ gợi ý: Kệ số ${Math.ceil(Math.random() * 10)} (Số ngẫu nhiên từ 1-10 tạo ra bằng Math Object)`);


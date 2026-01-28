console.log("Hello World")
// cách khai báo biến; var(trước năm 2025 đến nay), let(từ 2015 đến nay), const(từ 2015 đến nay)
// các kiểu đặt tên biến: camel case (useName), snack case(user_name), pascal case(UserName)
// 1. từ khoá var
var userName = "Nguyễn Võ Trung K"
console.log("Giá trị của useName ==========>", userName);

// 1.1 Tiêu chí khai báo lại giá trị (có)
var userName = "Lê Văn H";
console.log("Giá trị của userName sau khi khai báo lại =========>", userName);

// 1.2 Tiêu chí gán lại giá trị (có)
userName = "Nguyễn Văn J";
console.log("Giá trị của userName sau khi gán lại =======>", userName);

// 1.3 Phạm vi của biến (toàn cục)=(global)

// 1.4 Cơ chế hoisting - có thể sd biến trước khi khai báo (có)
age = 10;
console.log("age", age); //sử dụng

var age = 20;

//  2. Từ khoá let
let address = "Thanh Xuân, Hà Nội";
console.log("Giá trị của biến address =====>", address);

 
//  2.1 Khả năng khai báo lại(không có cơ chế khai báo lại)
// let address = "ncnc"

//  2.2 Cớ chế gán lại
address = "Cầu Giấy, Hà Nội";
console.log("Giá trị của address sau khi gán lại:", address);

//  2.3 Phạm vi của biến (block)

//  2.4 Cơ chế hoisting (có tuy nhiên biến được lưu trữ trong TDZ)
// console.log("email: ", email);
// let email = "nva@gmail.com";

// 3. Từ khoá const
const gender = "Nam"

// 3.1 Khai báo lại (không)

// 3.2 Gán lại giá trị (không)

// 3.3 Phạm vi của biến (block)

// 3.4 Cơ chế hoisting (cơ tuy nhiên biến được lưu trữ trong TDZ)

// Các kiểu dữ liệu cơ bản trong JAVASCRIPT

// 1.number (Số)
let firstNumber = 100;
let secondNumber = 30;

// console.log("10 + 20 = ", firstNumber + secondNumber);
// console.log("10 - 20 = ", firstNumber - secondNumber);
// console.log("10 * 20 = ", firstNumber * secondNumber);
// console.log("10 / 20 = ", firstNumber / secondNumber);
// console.log("10 % 20 = ", firstNumber % secondNumber);

console.log(firstNumber + " + " + secondNumber + " = ", firstNumber + secondNumber);
console.log(firstNumber + " - " + secondNumber + " = ", firstNumber - secondNumber);
console.log(firstNumber + " * " + secondNumber + " = ", firstNumber * secondNumber);
console.log(firstNumber + " / " + secondNumber + " = ", firstNumber / secondNumber);
console.log(firstNumber + " % " + secondNumber + " = ", firstNumber % secondNumber);

// 2.string (Chuỗi)
let positionName = "     Giám đốc      "
let departmentName = "Phòng marketing"

// output: Vị trí: Giám đốc - Phòng ban: Phòng marketing
console.log("Vị trí:  " + positionName + " - " + "Phòng ban: " + departmentName);

// Lấy ra chiều dài của 1 chuỗi
console.log("chiều dài của phòng marketing: ", departmentName.length);
// length: Lấy chiều dài của 1 chuỗi

// Template: Kí tự ``
console.log(`Vị trí: ${positionName.trim()} - Phòng ban: ${departmentName.toLowerCase()}`);
// toUpperCase: Viết Hoa
// toLowerCase: Viết Thường
// trim: Xoá khoảng trắng


// 3.boolean (true/false)

// 4.null (được sử dụng khi 1 biến được khai báo nhưng chưa xác định được giá trị)
// của nó là gì, nên gán là null)

// 5.undefined(được sử dụng khi 1 biến được khai báo nhưng chưa được gán giá trị)
let email
console.log("Email", email);

// 6.Nan(Not a Number)
console.log("result: ", 10 / "abc");

// Nhập dữ liệu (Lấy dữ liệu)
// let phoneNumber = prompt("vui lòng nhập số điện thoại")

// console.log("phoneNuber:",typeof phoneNumber);

// // Xuất dữ liệu theo dạng hộp thoại
// alert("Xin chào các bạn")

// lấy xác nhận từ người dùng
// let isConfirm = confirm("Bạn có chắc chắn muốn có đăng xuất không?")

// console.log("isConfirm: ",isConfirm);

console.log(5+"5")

console.log(5/"5")

//chuyển đổi dữ liệu tường minh 
let thirtdNumber = 20;
// console.log("kiểu dữ liệu: ",String(thirtdNumber));
console.log("kiểu dữ liệu: ",thirtdNumber.toString());

// chuyển đổi từ chuỗi sang số
let numberString = "1234"
// console.log("kết quả sau khi chuyển đổi", Number(numberString));
// console.log("kết quả sau khi chuyển đổi",parseInt(numberString));
console.log("kết quả sau khi chuyển đổi",+numberString);

//chuyển đổi giá trị từ 1 giá trị cụ thể thành kiểu boolean
console.log("kết quả sau khi chuyển đổi", Boolean(1));//true
console.log("kết quả sau khi chuyển đổi", Boolean(0));//false
console.log("kết quả sau khi chuyển đổi", Boolean(""));//false
console.log("kết quả sau khi chuyển đổi", Boolean(null));//false
console.log("kết quả sau khi chuyển đổi", Boolean(NaN));//false
console.log("kết quả sau khi chuyển đổi", Boolean(false));//false
console.log("kết quả sau khi chuyển đổi", Boolean(undefined));//false

//đối tượng Math
console.log("PI: ", Math.PI);
console.log("số random: ", Math.random());
console.log("làm tròn trên số", Math.ceil(2.1));//3
console.log("làm tròn dưới số", Math.floor(2.9));//2
console.log("làm tròn khi thập phân >=5", Math.round(2.5));//3ư





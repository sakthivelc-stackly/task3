// Task 1 - User Introduction

// let name = prompt("Enter your name:");
// let age = prompt("Enter your age:");

// console.log("My name is " + name);
// console.log("I am " + age + " years old");


// Task 2 - Degree Confirmation

// let a = confirm("Did you complet the degree:")

// console.log(a)


// Task 3 - Mobile Price

// let mobilePrice = 15000;
// let discount = 2000;

// let finalPrice = mobilePrice - discount;

// console.log("Final Price : " + finalPrice);


// Task 4 - Age Eligibility

// let age = prompt("Enter your age:");

// if (age >= 18) {
//     console.log("Eligible for Vote");
// } else {
//     console.log("Not Eligible");
// }


// Task 5 - Shopping Cart


// let cart =["rice","milk","sugar","tea powder"]

// console.log(cart[0])
// console.log(cart[3])
// console.log(cart)


// Task 6 - Student Details

// let student = {
//     name : "Naveen",
//     age : 18,
//     course : "MERN"
// }

// console.log("student name:"+ student.name )
// console.log("student course:"+ student.course)


// Task 7 - Employee Salary Calculator


// let saleryamount = 25000;
// let bonus = 5000;

// let totalsalary = saleryamount + bonus;

// console.log("totalsalary : " + totalsalary );



// Task 8 - Website Login Check

// let username = "admin";
// let password = "1234";

// let inputUsername = prompt("Enter Username:");
// let inputPassword = prompt("Enter Password:");

// if (inputUsername === username && inputPassword === password) {
//     console.log("Login Successful");
// } else {
//     console.log("Invalid Credentials");
// }


// Task 9 - Food Delivery App

// let foodPrice = 350;
// let deliveryCharge = 50;

// let totalBill = foodPrice + deliveryCharge;
// let gst = totalBill * 0.05;
// let grandTotal = totalBill + gst;

// console.log("Total Bill: " + totalBill);
// console.log("GST (5%): " + gst);
// console.log("Grand Total: " + grandTotal);


// Task 10 - E-Commerce Product Details

// let product = {
//     name: "Laptop",
//     price: 50000,
//     brand: "ASUS",
//     stock: true
// };

// console.log("Product Name: " + product.name);
// console.log("Brand: " + product.brand);
// console.log("Price: " + product.price);
// console.log("Stock Available: " + product.stock);


// Task 11 - Attendance System

// let present = confirm("Present?");

// if (present) {
//     console.log("Attendance Marked");
// } else {
//     console.log("Absent");
// }


// Task 12 - Banking Application

// let balance = Number(prompt("Enter Current Balance:"));
// let withdraw = Number(prompt("Enter Withdraw Amount:"));

// if (withdraw <= balance) {
//     let remainingBalance = balance - withdraw;
//     console.log("Transaction Successful");
//     console.log("Remaining Balance: " + remainingBalance);
// } else {
//     console.log("Insufficient Balance");
// }



// Build a Mini Employee Management System

// let employee = {
//     name: "Naveen",
//     age: 25,
//     department: "IT",
//     salary: 35000
// };

// console.log("Employee Name: " + employee.name);
// console.log("Employee Age: " + employee.age);
// console.log("Department: " + employee.department);
// console.log("Annual Salary: " + (employee.salary * 12));

// if (employee.salary > 30000) {
//     console.log("Senior Employee");
// }




            //  Task3


// Task 1 - Employee Login Eligibility Concepts

// let age = 22;
// let hasID = true;
// let attendance = 80;

// if (age >= 18 && hasID && attendance >= 75) {
//     console.log("Access Granted");
// } else {
//     console.log("Access Denied");
// }  


// Task 2 - Student Grade System


// let marks = 87;

// if (marks >= 90) {
//     console.log("Grade A+");
// } else if (marks >= 80) {
//     console.log("Grade A");
// } else if (marks >= 70) {
//     console.log("Grade B");
// } else if (marks >= 60) {
//     console.log("Grade C");
// } else {
//     console.log("Fail");
// }


// Task 3 - ATM Withdrawal


// let balance = 5000;
// let withdraw = 3000;

// if (withdraw <= balance && withdraw % 100 === 0) {
//     balance -= withdraw;
//     console.log("Transaction Successful");
//     console.log("Remaining Balance :", balance);
// } else {
//     console.log("Transaction Failed");
// }


// Task 4 - Food Ordering App


// let choice = 4;

// switch (choice) {
//     case 1:
//         console.log("You Ordered Pizza");
//         break;

//     case 2:
//         console.log("You Ordered Burger");
//         break;

//     case 3:
//         console.log("You Ordered Shawarma");
//         break;

//     case 4:
//         console.log("You Ordered Biryani");
//         break;

//     case 5:
//         console.log("You Ordered Juice");
//         break;

//     default:
//         console.log("Invalid Choice");
// }

// Task 5 - E-Commerce Discount 


// let purchase = 6000;
// let premiumUser = true;

// let discount = 0;

// if (purchase > 5000 && premiumUser) {
//     discount = purchase * 0.20;
// } else {
//     discount = purchase * 0.10;
// }

// let finalPrice = purchase - discount;

// console.log("Original Price :", purchase);
// console.log("Discount :", discount);
// console.log("Final Price :", finalPrice);

// Task 6 - Attendance Report

// for (let day = 1; day <= 30; day++) {
//     console.log("Day " + day + " Present");
// }

// Task 7 - Even Number Generator

// for (let i = 2; i <= 100; i += 2) {
//     console.log(i);
// }

// Task 8 - Mobile Number Validation

// let mobile = "9876543210";

// if (
//     mobile.length === 10 &&
//     (mobile.startsWith("6") ||
//         mobile.startsWith("7") ||
//         mobile.startsWith("8") ||
//         mobile.startsWith("9"))
// ) {
//     console.log("Valid Mobile Number");
// } else {
//     console.log("Invalid Mobile Number");
// }


// Task 9 - Shopping Cart


// let cart = [
//     "Milk",
//     "Bread",
//     "Egg",
//     "Rice",
//     "Oil"
// ];

// console.log("First Item :", cart[0]);
// console.log("Last Item :", cart[cart.length - 1]);
// console.log("Total Items :", cart.length);

// Task 10 - Employee Database

// let employee = {
//     name: "Rahul",
//     salary: 45000,
//     department: "Development",
//     experience: 3
// };

// console.log("Employee Name :", employee.name);
// console.log("Department :", employee.department);
// console.log("Experience :", employee.experience);


// Task 11 - Company ID Generator

// let name = "Naveen";
// let id = 1045;
// let department = "Development";

// console.log(`Welcome ${name}`);
// console.log(`Your Employee ID is EMP${id}`);
// console.log(`Department : ${department}`);


// Task 12 - User Registration


// let name = prompt("Enter Your Name");
// let age = prompt("Enter Your Age");

// let accept = confirm("Do you accept Terms and Conditions?");

// if (accept) {
//     alert("Registered Successfully");
// } else {
//     alert("Registration Cancelled");
// }


// Task 13 - Salary Increment Calculator

// let salary = 35000;
// let increment = 15;

// let incrementAmount = salary * increment / 100;
// let newSalary = salary + incrementAmount;

// console.log("Old Salary :", salary);
// console.log("Increment Amount :", incrementAmount);
// console.log("New Salary :", newSalary);


// Task 15 - Company Attendance Dashboard


// let employees = [
//     { name: "Rahul", status: "Present" },
//     { name: "Arun", status: "Absent" },
//     { name: "Kamal", status: "Present" },
//     { name: "Priya", status: "Present" },
//     { name: "Divya", status: "Absent" }
// ];

// let present = 0;
// let absent = 0;

// console.log("Present Employees");

// for (let emp of employees) {
//     if (emp.status === "Present") {
//         console.log(emp.name);
//         present++;
//     }
// }

// console.log("----------------");

// console.log("Absent Employees");

// for (let emp of employees) {
//     if (emp.status === "Absent") {
//         console.log(emp.name);
//         absent++;
//     }
// }

// console.log("----------------");

// console.log("Total Present :", present);
// console.log("Total Absent :", absent);
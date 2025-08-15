// /** Problem -01 ( Divide the Asset ) */
// var area = 800;
// //var area = 15;
// //var area = 2060;
// //write your code here
// var property = area / 2;
// console.log("Property distribution", property);

//

// /** Problem -03 ( Medicine Planner ) */
// var lastDay = 11;
// //write your code here

// for (var i = 1; i <= lastDay; i++) {
//   if (i % 3 == 0) {
//     console.log(i, "- medicine");
//   } else {
//     console.log(i, "- rest");
//   }
// }

// /** Problem 04 - (Delete / Store) */

// var fileName = "pdfData.jpg";

// //write your code here
// if (fileName.startsWith("#")) {
//   console.log("Store");
// } else if (fileName.endsWith(".pdf")) {
//   console.log("Store");
// } else if (fileName.endsWith(".docx")) {
//   console.log("Store");
// } else {
//   console.log("Delete");
// }

// /** Problem 05 - ( PH Email Generator )  */

// var student = { name: "jhankar", roll: 1014, department: "cse" };

// //write your code here
// var email =
//   student.name + student.roll + "." + student.department + "@ph.ac.bd";
// console.log(email);


/** Problem 06 :  (Current Salary )  */
var experience = 30;
var startingSalary = 45000;

//write your code here
var currentSalary=startingSalary;
for(var i=1;i<=experience;i++){
    currentSalary += currentSalary*0.05;
}

currentSalary=currentSalary.toFixed(2);
currentSalary=parseFloat(currentSalary);

console.log(currentSalary);
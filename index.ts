import { Temporal } from "@js-temporal/polyfill";
import { Student, isStudent } from "./models/student.model";
import {AssessmentItem,calculateGrade} from "./models/assessment.model";
import { EnrollmentStatus, describeEnrollment } from "./models/enrollment.model";



// processStudent({ id: "STU-001", name: "Hana", gpa: 3.7 });
// const student: Student = {
// id: "STU-001",
// name: "Hana Tadesse",
// enrollmentDate: Temporal.Now.instant(),
// };
// // Try these what does the compiler say?
// student.id = "STU-999";
// console.log(student.gpa.toFixed(2));
// console.log(student.gpa?.toFixed(2) ?? "Not yet graded");

//M2 ex 2
// function processStudent(raw: unknown) {
// if (isStudent(raw)) {
// const gpaDisplay = raw.gpa?.toFixed(2) ?? "Not yet graded";
// console.log(`Student ${raw.name} GPA: ${gpaDisplay}`);
// } else {
// console.error("Invalid student data received");
// }
// }

// processStudent({ id: "STU-001", name: "Hana", gpa: 3.7 });
// processStudent(42);

//
// const student: Student = {
// id: "STU-001",
// name: "Hana Tadesse",
// enrollmentDate: Temporal.Now.instant(),
// };
// // Try these what does the compiler say?
// student.id = "STU-999";
// console.log(student.gpa.toFixed(2));
// console.log(student.gpa?.toFixed(2) ?? "Not yet graded");

//M2 L2 ex4
// const quiz: AssessmentItem={
//     id:"QUIZ-001",
//     kind:"quiz",
//     title:"SQL Basics",
//     correctAnswers:8,
//     totalQuestions:10,
// };
// const lab:AssessmentItem={
//     id:"LAB-001",
//     kind:"lab",
//     title:"REST API Project",
//     functionalityScore:85,
//     codeQualityScore:90,
// };
// console.log(`Quiz Grade: ${calculateGrade(quiz)}%`);
// console.log(`Lab Grade: ${calculateGrade(lab)}%`);


const pending:EnrollmentStatus={
    status:"PENDING",
    requestedAt:Temporal.Now.instant(),
    studentId:"STU-001",
    courseId:"CRS-101",
};
console.log(describeEnrollment(pending));

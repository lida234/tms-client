import { Temporal } from "@js-temporal/polyfill";
export interface Student {
readonly id: string;
name: string;
enrollmentDate: Temporal.Instant;
gpa?: number; // Optional undefined until the student receives a grade
}

export function isStudent(value: unknown): value is Student {
return (
typeof value === "object" &&
value !== null &&
"id" in value &&
"name" in value &&
typeof (value as Record<string, unknown>).id === "string" &&
typeof (value as Record<string, unknown>).name === "string"
);
}

// export function parseStudent(row:unknown): Student{
//     if(typeof row !== "object" || row=== null){
//         throw new TypeError(`Expected an object, received ${row=== null?"null":typeof row}`,);
//     }
// }
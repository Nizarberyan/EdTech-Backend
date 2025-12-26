import { PrismaClient, AttendanceStatus } from "../src/generated/prisma";
import { PrismaPg } from "@prisma/adapter-pg";
import { Pool } from "pg";
import bcrypt from "bcryptjs";

const connectionString = `${process.env.DATABASE_URL}`;
const pool = new Pool({ connectionString });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
    console.log("Start seeding...");

    // 1. Create Teacher
    const password = await bcrypt.hash("password123", 10);
    const teacherEmail = "teacher@example.com";

    const teacher = await prisma.user.upsert({
        where: { email: teacherEmail },
        update: {},
        create: {
            email: teacherEmail,
            name: "John Teacher",
            password,
            role: "TEACHER",
        },
    });
    console.log(`Created teacher: ${teacher.name}`);

    // 2. Create Classes
    const classA = await prisma.class.create({
        data: {
            name: "Class 10-A",
            level: "10th Grade",
        },
    });
    console.log(`Created class: ${classA.name}`);

    const classB = await prisma.class.create({
        data: {
            name: "Class 10-B",
            level: "10th Grade",
        },
    });
    console.log(`Created class: ${classB.name}`);

    // 3. Create Subjects
    const math = await prisma.subject.create({
        data: { name: "Mathematics" },
    });
    const physics = await prisma.subject.create({
        data: { name: "Physics" },
    });
    console.log("Created subjects");

    // 4. Create Students (10 for Class A, 10 for Class B)
    const studentsA = [];
    for (let i = 1; i <= 10; i++) {
        const s = await prisma.student.create({
            data: {
                firstName: `StudentA`,
                lastName: `${i}`,
                parentEmail: `parent.a${i}@example.com`,
                classId: classA.id,
            },
        });
        studentsA.push(s);
    }

    const studentsB = [];
    for (let i = 1; i <= 10; i++) {
        const s = await prisma.student.create({
            data: {
                firstName: `StudentB`,
                lastName: `${i}`,
                parentEmail: `parent.b${i}@example.com`,
                classId: classB.id,
            },
        });
        studentsB.push(s);
    }
    console.log(`Created ${studentsA.length + studentsB.length} students`);

    // 5. Create Sessions and Attendance (Past 5 days for Class A - Math)
    const today = new Date();
    for (let i = 4; i >= 0; i--) {
        const sessionDate = new Date(today);
        sessionDate.setDate(today.getDate() - i);
        sessionDate.setHours(9, 0, 0, 0); // 9 AM

        const endDate = new Date(sessionDate);
        endDate.setHours(10, 0, 0, 0); // 10 AM

        const session = await prisma.session.create({
            data: {
                classId: classA.id,
                subjectId: math.id,
                teacherId: teacher.id,
                startAt: sessionDate,
                endAt: endDate,
            },
        });

        // Mark Attendance
        for (const student of studentsA) {
            // Random status
            const rand = Math.random();
            let status: AttendanceStatus = "PRESENT";
            if (rand < 0.1) status = "ABSENT";
            else if (rand < 0.2) status = "LATE";

            await prisma.attendance.create({
                data: {
                    sessionId: session.id,
                    studentId: student.id,
                    status: status,
                }
            })
        }
    }
    console.log("Created sessions and attendance records");

    console.log("Seeding finished.");
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });

const prisma = require('./prisma/prisma.js');
const bcrypt = require('bcrypt');

async function seedData() {
    try {
        console.log("Starting to seed 10th Grade impressive data...");

        // 1. Get the admin
        const admin = await prisma.admin.findFirst({
            where: { email: 'ssksanthoshkumar1433@gmail.com' }
        });

        if (!admin) {
            console.log("Admin not found. Please ensure the admin is registered.");
            return;
        }

        // 2. Create the 10th Grade Class
        console.log("Creating Class 10...");
        let sclass = await prisma.sclass.findFirst({
            where: { sclassName: 'Class 10', schoolId: admin.id }
        });

        if (!sclass) {
            sclass = await prisma.sclass.create({
                data: {
                    sclassName: 'Class 10',
                    schoolId: admin.id
                }
            });
        }

        // 3. Create 5 Impressive Subjects
        console.log("Creating Subjects...");
        const subjectsData = [
            { subName: 'Advanced Mathematics', subCode: 'MATH10', sessions: '40' },
            { subName: 'Quantum Physics & Chemistry (Science)', subCode: 'SCI10', sessions: '45' },
            { subName: 'Global Literature (English)', subCode: 'ENG10', sessions: '35' },
            { subName: 'World History & Geography', subCode: 'SOC10', sessions: '30' },
            { subName: 'Computer Science & AI', subCode: 'CS10', sessions: '50' }
        ];

        const createdSubjects = [];
        for (const sub of subjectsData) {
            let existingSub = await prisma.subject.findFirst({
                where: { subCode: sub.subCode, sclassId: sclass.id }
            });

            if (!existingSub) {
                existingSub = await prisma.subject.create({
                    data: {
                        ...sub,
                        sclassId: sclass.id,
                        schoolId: admin.id
                    }
                });
            }
            createdSubjects.push(existingSub);
        }

        // 4. Create 5 Teachers (one for each subject)
        console.log("Creating 5 Expert Teachers...");
        const salt = await bcrypt.genSalt(10);
        const hashedPass = await bcrypt.hash('teacher123', salt);

        const teachersData = [
            { name: 'Dr. Alan Turing', email: 'alan.math@example.com', subjectIdx: 0 },
            { name: 'Marie Curie', email: 'marie.sci@example.com', subjectIdx: 1 },
            { name: 'William Shakespeare', email: 'william.eng@example.com', subjectIdx: 2 },
            { name: 'Herodotus', email: 'herodotus.soc@example.com', subjectIdx: 3 },
            { name: 'Ada Lovelace', email: 'ada.cs@example.com', subjectIdx: 4 }
        ];

        for (const t of teachersData) {
            let existingTeacher = await prisma.teacher.findUnique({
                where: { email: t.email }
            });

            if (!existingTeacher) {
                await prisma.teacher.create({
                    data: {
                        name: t.name,
                        email: t.email,
                        password: hashedPass,
                        schoolId: admin.id,
                        teachSubjectId: createdSubjects[t.subjectIdx].id,
                        teachSclassId: sclass.id,
                        role: "Teacher"
                    }
                });
            }
        }

        // 5. Create 5 Impressive Students
        console.log("Creating 5 Brilliant Students...");
        const studentHashedPass = await bcrypt.hash('student123', salt);
        const studentsData = [
            { name: 'Albert Einstein', rollNum: 101 },
            { name: 'Isaac Newton', rollNum: 102 },
            { name: 'Nikola Tesla', rollNum: 103 },
            { name: 'Srinivasa Ramanujan', rollNum: 104 },
            { name: 'Rosalind Franklin', rollNum: 105 }
        ];

        const createdStudents = [];
        for (const st of studentsData) {
            let existingStudent = await prisma.student.findFirst({
                where: { rollNum: st.rollNum, sclassId: sclass.id, schoolId: admin.id }
            });

            if (!existingStudent) {
                existingStudent = await prisma.student.create({
                    data: {
                        name: st.name,
                        rollNum: st.rollNum,
                        password: studentHashedPass,
                        sclassId: sclass.id,
                        schoolId: admin.id,
                        role: "Student"
                    }
                });
            }
            createdStudents.push(existingStudent);
        }

        // 6. Add some Exam Results & Attendance for the first student (Albert Einstein)
        console.log("Adding Exam Results and performance data...");
        for (const sub of createdSubjects) {
            // Exam Results
            const existingResult = await prisma.examResult.findFirst({
                where: { studentId: createdStudents[0].id, subjectId: sub.id }
            });

            if (!existingResult) {
                await prisma.examResult.create({
                    data: {
                        studentId: createdStudents[0].id,
                        subjectId: sub.id,
                        marksObtained: Math.floor(Math.random() * 20) + 80 // 80 to 100 marks
                    }
                });
            }

            // Attendance
            const existingAttendance = await prisma.studentAttendance.findFirst({
                where: { studentId: createdStudents[0].id, subjectId: sub.id }
            });

            if (!existingAttendance) {
                await prisma.studentAttendance.create({
                    data: {
                        date: new Date(),
                        status: 'Present',
                        studentId: createdStudents[0].id,
                        subjectId: sub.id
                    }
                });
            }
        }

        console.log("\n============== SUCCESS ==============");
        console.log("10th Grade Environment has been fully configured!");
        console.log("Class: Class 10");
        console.log("Teachers added: 5 (Expert profiles)");
        console.log("Subjects added: 5 (Advanced curriculum)");
        console.log("Students added: 5 (Top tier scholars)");
        console.log("Teacher Login Example -> Email: alan.math@example.com | Pass: teacher123");
        console.log("Student Login Example -> Name: Albert Einstein | Roll: 101 | Pass: student123");
        console.log("=====================================\n");

    } catch (error) {
        console.error("Error seeding data:", error);
    } finally {
        await prisma.$disconnect();
    }
}

seedData();

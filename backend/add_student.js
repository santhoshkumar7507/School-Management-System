const prisma = require('./prisma/prisma.js');
const bcrypt = require('bcrypt');

async function main() {
    try {
        // 1. Get the admin
        const admin = await prisma.admin.findFirst({
            where: { email: 'ssksanthoshkumar1433@gmail.com' }
        });

        if (!admin) {
            console.log("Admin not found. Please ensure the admin is registered.");
            return;
        }

        // 2. Ensure a sclass (class) exists for the student to join
        let sclass = await prisma.sclass.findFirst({
            where: { schoolId: admin.id }
        });

        if (!sclass) {
            sclass = await prisma.sclass.create({
                data: {
                    sclassName: 'Software Engineering',
                    schoolId: admin.id
                }
            });
            console.log("Created a new class: 'Software Engineering'");
        }

        // 3. Add the student
        const salt = await bcrypt.genSalt(10);
        const hashedPass = await bcrypt.hash('vicky1116', salt);

        // Check if student already exists
        const existingStudent = await prisma.student.findFirst({
            where: { rollNum: 1, sclassId: sclass.id, schoolId: admin.id }
        });

        if (existingStudent) {
            console.log("Student with Roll Number 1 already exists in this class.");
            return;
        }

        const newStudent = await prisma.student.create({
            data: {
                name: 'vignesh',
                rollNum: 1,
                password: hashedPass,
                sclassId: sclass.id,
                schoolId: admin.id,
                role: "Student"
            }
        });

        console.log("============== SUCCESS ==============");
        console.log("Student added successfully!");
        console.log(`Name: ${newStudent.name}`);
        console.log(`Roll Number: ${newStudent.rollNum}`);
        console.log(`Class: ${sclass.sclassName}`);
        console.log(`School: ${admin.schoolName}`);
        console.log("=====================================");

    } catch (error) {
        console.error("Error creating student:", error);
    } finally {
        await prisma.$disconnect();
    }
}

main();

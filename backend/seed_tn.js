const prisma = require('./prisma/prisma.js');
const bcrypt = require('bcrypt');

const seedTamilNaduClass = async () => {
    try {
        console.log("Starting to seed ~70 Tamil Nadu students...");

        const admin = await prisma.admin.findFirst({
            where: { email: 'ssksanthoshkumar1433@gmail.com' }
        });

        if (!admin) {
             console.log("Admin not found!");
             return;
        }

        const sclass = await prisma.sclass.findFirst({
            where: { sclassName: 'Class 10', schoolId: admin.id }
        });

        const subjects = await prisma.subject.findMany({
            where: { sclassId: sclass.id }
        });

        const salt = await bcrypt.genSalt(10);
        const hashedPass = await bcrypt.hash('student123', salt);

        const tamilFirstNames = [
            'Aakash', 'Abhinav', 'Aishwarya', 'Anbu', 'Anirudh', 'Arun', 'Balaji', 'Bharat', 'Chitra', 'Deepa', 
            'Dhanush', 'Dinesh', 'Ezhil', 'Ganesan', 'Gautham', 'Gokul', 'Harini', 'Ilango', 'Janani', 'Kannan',
            'Karthik', 'Kavitha', 'Krishnan', 'Kumar', 'Lakshmi', 'Loganathan', 'Madhavan', 'Malar', 'Manikandan', 
            'Meenakshi', 'Murali', 'Muthu', 'Naveen', 'Palanisamy', 'Pavithra', 'Prakash', 'Priya', 'Raghav', 'Rajan', 
            'Ramesh', 'Ramya', 'Ravi', 'Rithi', 'Sanjay', 'Santhosh', 'Saravanan', 'Shalini', 'Shiva', 'Siva', 'Sneha', 
            'Soundarya', 'Srinivas', 'Subhash', 'Sudhakar', 'Sujatha', 'Sundar', 'Surya', 'Swathi', 'Trisha', 'Varun', 
            'Vasanth', 'Venkatesh', 'Vidya', 'Vijay', 'Vimal', 'Vinoth', 'Vishal'
        ];
        const initials = ['S', 'R', 'M', 'K', 'V', 'A', 'N', 'T', 'P', 'C', 'D'];

        const studentsToCreate = [];
        let rollCounter = 200;
        for (let i = 0; i < 69; i++) {
            const fname = tamilFirstNames[Math.floor(Math.random() * tamilFirstNames.length)];
            const initial = initials[Math.floor(Math.random() * initials.length)];
            studentsToCreate.push({
                name: `${fname} ${initial}.`,
                rollNum: rollCounter++,
                password: hashedPass,
                sclassId: sclass.id,
                schoolId: admin.id,
                role: "Student"
            });
        }

        // Add 1 specific student to be the star Focus Student
        const starRoll = rollCounter++;
        studentsToCreate.push({
            name: `Thalapathy Vijay M.`,
            rollNum: starRoll,
            password: hashedPass,
            sclassId: sclass.id,
            schoolId: admin.id,
            role: "Student"
        });

        console.log("Inserting students...");
        for (let st of studentsToCreate) {
             const exist = await prisma.student.findFirst({ where: {rollNum: st.rollNum, schoolId: admin.id} });
             if (!exist) {
                 await prisma.student.create({ data: st });
             }
        }
        
        console.log("Fetching Star student Thalapathy Vijay M. ...");
        const starStudent = await prisma.student.findFirst({
            where: { name: 'Thalapathy Vijay M.', schoolId: admin.id }
        });

        console.log("Adding extensive attendance and marks to Star Student...");
        
        const baseDate = new Date();
        baseDate.setDate(baseDate.getDate() - 30); // 30 days ago

        for (const sub of subjects) {
            // Exam Result
            const existingResult = await prisma.examResult.findFirst({
                where: { studentId: starStudent.id, subjectId: sub.id }
            });

            if (!existingResult) {
                await prisma.examResult.create({
                    data: {
                        studentId: starStudent.id,
                        subjectId: sub.id,
                        marksObtained: 95 + Math.floor(Math.random() * 5) // 95-99 marks
                    }
                });
            }

            // Attendance - 30 sessions
            let daysAdded = 0;
            let currentDayOffset = 0;
            while (daysAdded < 25) { // 25 valid classes
                const currentDate = new Date(baseDate);
                currentDate.setDate(currentDate.getDate() + currentDayOffset);
                
                if (currentDate.getDay() !== 0 && currentDate.getDay() !== 6) { // skip weekends
                    const status = Math.random() < 0.95 ? 'Present' : 'Absent';
                    
                    const existingAtt = await prisma.studentAttendance.findFirst({
                        where: { studentId: starStudent.id, subjectId: sub.id, date: currentDate }
                    });

                    if (!existingAtt) {
                        await prisma.studentAttendance.create({
                            data: {
                                date: currentDate,
                                status: status,
                                studentId: starStudent.id,
                                subjectId: sub.id
                            }
                        });
                    }
                    daysAdded++;
                }
                currentDayOffset++;
            }
        }

        console.log("=========== SUCCESS ===========");
        console.log("Added 70 Students to Class 10 with Tamil Nadu names.");
        console.log(`Log in as Student: \nName: ${starStudent.name}\nRoll: ${starStudent.rollNum}\nPass: student123`);
        console.log("They have rich attendance and performance data!");
        console.log("===============================");

    } catch(err) {
        console.log(err);
    } finally {
        await prisma.$disconnect();
    }
}

seedTamilNaduClass();

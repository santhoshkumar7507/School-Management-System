const bcrypt = require('bcrypt');
const prisma = require('../prisma/prisma.js');

const studentRegister = async (req, res) => {
    try {
        const { name, rollNum, password, adminID, sclassName } = req.body;

        const existingStudent = await prisma.student.findFirst({
            where: {
                rollNum: parseInt(rollNum),
                schoolId: adminID,
                sclassId: sclassName
            }
        });

        if (existingStudent) {
            return res.send({ message: 'Roll Number already exists' });
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPass = await bcrypt.hash(password, salt);

        const result = await prisma.student.create({
            data: {
                name,
                rollNum: parseInt(rollNum),
                password: hashedPass,
                schoolId: adminID,
                sclassId: sclassName,
                role: "Student"
            }
        });

        res.send({ ...result, password: undefined });
    } catch (err) {
        console.error("Student Registration Error:", err);
        res.status(500).json({ message: "Internal Server Error" });
    }
};

const studentLogIn = async (req, res) => {
    try {
        const { rollNum, studentName, password } = req.body;
        const student = await prisma.student.findFirst({
            where: {
                rollNum: parseInt(rollNum),
                name: studentName
            },
            include: {
                school: { select: { id: true, schoolName: true } },
                sclass: { select: { id: true, sclassName: true } }
            }
        });

        if (student) {
            const isMatch = await bcrypt.compare(password, student.password);
            if (isMatch) {
                res.send({ ...student, password: undefined });
            } else {
                res.send({ message: "Invalid password" });
            }
        } else {
            res.send({ message: "Student not found" });
        }
    } catch (err) {
        console.error("Student Login Error:", err);
        res.status(500).json({ message: "Internal Server Error" });
    }
};

const getStudents = async (req, res) => {
    try {
        const students = await prisma.student.findMany({
            where: { schoolId: req.params.id },
            include: { sclass: { select: { id: true, sclassName: true } } }
        });
        res.send(students.map(s => ({ ...s, password: undefined })));
    } catch (err) {
        console.error("Get Students Error:", err);
        res.status(500).json({ message: "Internal Server Error" });
    }
};

const getStudentDetail = async (req, res) => {
    try {
        const student = await prisma.student.findUnique({
            where: { id: req.params.id },
            include: {
                school: { select: { id: true, schoolName: true } },
                sclass: { select: { id: true, sclassName: true } },
                examResults: { include: { subject: { select: { id: true, subName: true } } } },
                attendance: { include: { subject: { select: { id: true, subName: true, sessions: true } } } }
            }
        });
        if (student) {
            const mappedStudent = {
                ...student,
                password: undefined,
            };
            if (student.examResults) {
                mappedStudent.examResults = student.examResults.map(er => ({...er, subName: er.subject}));
            }
            if (student.attendance) {
                mappedStudent.attendance = student.attendance.map(a => ({...a, subName: a.subject}));
            }
            res.send(mappedStudent);
        } else {
            res.send({ message: "No student found" });
        }
    } catch (err) {
        console.error("Get Student Detail Error:", err);
        res.status(500).json({ message: "Internal Server Error" });
    }
};

const deleteStudent = async (req, res) => {
    try {
        const result = await prisma.student.delete({
            where: { id: req.params.id }
        });
        res.send(result);
    } catch (error) {
        console.error("Delete Student Error:", error);
        res.status(500).json({ message: "Internal Server Error" });
    }
};

const deleteStudents = async (req, res) => {
    try {
        const result = await prisma.student.deleteMany({
            where: { schoolId: req.params.id }
        });
        res.send(result);
    } catch (error) {
        console.error("Delete Students Error:", error);
        res.status(500).json({ message: "Internal Server Error" });
    }
};

const deleteStudentsByClass = async (req, res) => {
    try {
        const result = await prisma.student.deleteMany({
            where: { sclassId: req.params.id }
        });
        res.send(result);
    } catch (error) {
        console.error("Delete Students By Class Error:", error);
        res.status(500).json({ message: "Internal Server Error" });
    }
};

const updateStudent = async (req, res) => {
    try {
        const data = { ...req.body };
        if (data.password) {
            const salt = await bcrypt.genSalt(10);
            data.password = await bcrypt.hash(data.password, salt);
        }
        const result = await prisma.student.update({
            where: { id: req.params.id },
            data,
            include: {
                school: { select: { id: true, schoolName: true } },
                sclass: { select: { id: true, sclassName: true } }
            }
        });
        res.send({ ...result, password: undefined });
    } catch (error) {
        console.error("Update Student Error:", error);
        res.status(500).json({ message: "Internal Server Error" });
    }
};

const updateExamResult = async (req, res) => {
    try {
        const { subName, marksObtained } = req.body;
        const result = await prisma.examResult.upsert({
            where: {
                // We need a unique constraint in Prisma for upsert or findFirst then update/create
                // I'll assume studentId + subjectId is unique for ExamResult in real logic
                // But since the schema doesn't have it, I'll findFirst
                id: (await prisma.examResult.findFirst({
                    where: { studentId: req.params.id, subjectId: subName }
                }))?.id || "new-id"
            },
            update: { marksObtained: parseInt(marksObtained) },
            create: {
                studentId: req.params.id,
                subjectId: subName,
                marksObtained: parseInt(marksObtained)
            }
        });
        res.send(result);
    } catch (error) {
        console.error("Update Exam Result Error:", error);
        res.status(500).json({ message: "Internal Server Error" });
    }
};

const studentAttendance = async (req, res) => {
    try {
        const { subName, status, date } = req.body;
        const subject = await prisma.subject.findUnique({ where: { id: subName } });
        
        const existingAttendance = await prisma.studentAttendance.findFirst({
            where: {
                studentId: req.params.id,
                subjectId: subName,
                date: new Date(date)
            }
        });

        if (existingAttendance) {
            const result = await prisma.studentAttendance.update({
                where: { id: existingAttendance.id },
                data: { status }
            });
            return res.send(result);
        } else {
            const count = await prisma.studentAttendance.count({
                where: { studentId: req.params.id, subjectId: subName }
            });

            if (count >= parseInt(subject.sessions)) {
                return res.send({ message: 'Maximum attendance limit reached' });
            }

            const result = await prisma.studentAttendance.create({
                data: {
                    studentId: req.params.id,
                    subjectId: subName,
                    date: new Date(date),
                    status
                }
            });
            res.send(result);
        }
    } catch (error) {
        console.error("Student Attendance Error:", error);
        res.status(500).json({ message: "Internal Server Error" });
    }
};

const clearAllStudentsAttendanceBySubject = async (req, res) => {
    try {
        const result = await prisma.studentAttendance.deleteMany({
            where: { subjectId: req.params.id }
        });
        res.send(result);
    } catch (error) {
        console.error("Clear Attendance By Subject Error:", error);
        res.status(500).json({ message: "Internal Server Error" });
    }
};

const clearAllStudentsAttendance = async (req, res) => {
    try {
        const result = await prisma.studentAttendance.deleteMany({
            where: { student: { schoolId: req.params.id } }
        });
        res.send(result);
    } catch (error) {
        console.error("Clear All Attendance Error:", error);
        res.status(500).json({ message: "Internal Server Error" });
    }
};

const removeStudentAttendanceBySubject = async (req, res) => {
    try {
        const result = await prisma.studentAttendance.deleteMany({
            where: { studentId: req.params.id, subjectId: req.body.subId }
        });
        res.send(result);
    } catch (error) {
        console.error("Remove Attendance Error:", error);
        res.status(500).json({ message: "Internal Server Error" });
    }
};

const removeStudentAttendance = async (req, res) => {
    try {
        const result = await prisma.studentAttendance.deleteMany({
            where: { studentId: req.params.id }
        });
        res.send(result);
    } catch (error) {
        console.error("Remove All Attendance Error:", error);
        res.status(500).json({ message: "Internal Server Error" });
    }
};

module.exports = {
    studentRegister,
    studentLogIn,
    getStudents,
    getStudentDetail,
    deleteStudents,
    deleteStudent,
    updateStudent,
    studentAttendance,
    deleteStudentsByClass,
    updateExamResult,
    clearAllStudentsAttendanceBySubject,
    clearAllStudentsAttendance,
    removeStudentAttendanceBySubject,
    removeStudentAttendance,
};
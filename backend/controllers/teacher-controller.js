const bcrypt = require('bcrypt');
const prisma = require('../prisma/prisma.js');

const teacherRegister = async (req, res) => {
    try {
        const { name, email, password, role, school, teachSubject, teachSclass } = req.body;

        const existingTeacherByEmail = await prisma.teacher.findUnique({ where: { email } });

        if (existingTeacherByEmail) {
            return res.send({ message: 'Email already exists' });
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPass = await bcrypt.hash(password, salt);

        const result = await prisma.$transaction(async (tx) => {
            const teacher = await tx.teacher.create({
                data: {
                    name,
                    email,
                    password: hashedPass,
                    role: role || "Teacher",
                    schoolId: school,
                    teachSubjectId: teachSubject,
                    teachSclassId: teachSclass
                }
            });

            if (teachSubject) {
                await tx.subject.update({
                    where: { id: teachSubject },
                    data: { teacherId: teacher.id }
                });
            }
            return teacher;
        });

        res.send({ ...result, password: undefined });
    } catch (err) {
        console.error("Teacher Registration Error:", err);
        res.status(500).json({ message: "Internal Server Error" });
    }
};

const teacherLogIn = async (req, res) => {
    try {
        const { email, password } = req.body;
        const teacher = await prisma.teacher.findUnique({
            where: { email },
            include: {
                school: { select: { schoolName: true } },
                teachSclass: { select: { sclassName: true } },
                teachSubject: { select: { subName: true, sessions: true } }
            }
        });

        if (teacher) {
            const isMatch = await bcrypt.compare(password, teacher.password);
            if (isMatch) {
                res.send({ ...teacher, password: undefined });
            } else {
                res.send({ message: "Invalid password" });
            }
        } else {
            res.send({ message: "Teacher not found" });
        }
    } catch (err) {
        console.error("Teacher Login Error:", err);
        res.status(500).json({ message: "Internal Server Error" });
    }
};

const getTeachers = async (req, res) => {
    try {
        const teachers = await prisma.teacher.findMany({
            where: { schoolId: req.params.id },
            include: {
                teachSubject: { select: { subName: true } },
                teachSclass: { select: { sclassName: true } }
            }
        });
        res.send(teachers.map(t => ({ ...t, password: undefined })));
    } catch (err) {
        console.error("Get Teachers Error:", err);
        res.status(500).json({ message: "Internal Server Error" });
    }
};

const getTeacherDetail = async (req, res) => {
    try {
        const teacher = await prisma.teacher.findUnique({
            where: { id: req.params.id },
            include: {
                school: { select: { schoolName: true } },
                teachSclass: { select: { sclassName: true } },
                teachSubject: { select: { subName: true, sessions: true } },
                attendance: true
            }
        });
        if (teacher) {
            res.send({ ...teacher, password: undefined });
        } else {
            res.send({ message: "No teacher found" });
        }
    } catch (err) {
        console.error("Get Teacher Detail Error:", err);
        res.status(500).json({ message: "Internal Server Error" });
    }
};

const updateTeacherSubject = async (req, res) => {
    try {
        const { teacherId, teachSubject } = req.body;
        const result = await prisma.$transaction(async (tx) => {
            const updatedTeacher = await tx.teacher.update({
                where: { id: teacherId },
                data: { teachSubjectId: teachSubject }
            });

            await tx.subject.update({
                where: { id: teachSubject },
                data: { teacherId: updatedTeacher.id }
            });

            return updatedTeacher;
        });

        res.send(result);
    } catch (error) {
        console.error("Update Teacher Subject Error:", error);
        res.status(500).json({ message: "Internal Server Error" });
    }
};

const deleteTeacher = async (req, res) => {
    try {
        const result = await prisma.$transaction(async (tx) => {
            const deletedTeacher = await tx.teacher.delete({
                where: { id: req.params.id }
            });

            await tx.subject.updateMany({
                where: { teacherId: deletedTeacher.id },
                data: { teacherId: null }
            });

            return deletedTeacher;
        });

        res.send(result);
    } catch (error) {
        console.error("Delete Teacher Error:", error);
        res.status(500).json({ message: "Internal Server Error" });
    }
};

const deleteTeachers = async (req, res) => {
    try {
        const id = req.params.id;
        const result = await prisma.$transaction(async (tx) => {
            const deletedTeachers = await tx.teacher.findMany({ where: { schoolId: id } });
            const deleteResult = await tx.teacher.deleteMany({ where: { schoolId: id } });

            await tx.subject.updateMany({
                where: { teacherId: { in: deletedTeachers.map(t => t.id) } },
                data: { teacherId: null }
            });

            return deleteResult;
        });
        res.send(result);
    } catch (error) {
        console.error("Delete Teachers Error:", error);
        res.status(500).json({ message: "Internal Server Error" });
    }
};

const deleteTeachersByClass = async (req, res) => {
    try {
        const id = req.params.id;
        const result = await prisma.$transaction(async (tx) => {
            const deletedTeachers = await tx.teacher.findMany({ where: { teachSclassId: id } });
            const deleteResult = await tx.teacher.deleteMany({ where: { teachSclassId: id } });

            await tx.subject.updateMany({
                where: { teacherId: { in: deletedTeachers.map(t => t.id) } },
                data: { teacherId: null }
            });

            return deleteResult;
        });
        res.send(result);
    } catch (error) {
        console.error("Delete Teachers By Class Error:", error);
        res.status(500).json({ message: "Internal Server Error" });
    }
};

const updateTeacher = async (req, res) => {
    try {
        const data = { ...req.body };
        if (data.password) {
            const salt = await bcrypt.genSalt(10);
            data.password = await bcrypt.hash(data.password, salt);
        }
        const result = await prisma.teacher.update({
            where: { id: req.params.id },
            data,
            include: {
                school: { select: { id: true, schoolName: true } },
                teachSclass: { select: { id: true, sclassName: true } },
                teachSubject: { select: { id: true, subName: true } }
            }
        });
        res.send({ ...result, password: undefined });
    } catch (error) {
        console.error("Update Teacher Error:", error);
        res.status(500).json({ message: "Internal Server Error" });
    }
};

const teacherAttendance = async (req, res) => {
    try {
        const { status, date, presentCount, absentCount } = req.body;
        const teacher = await prisma.teacher.findUnique({ where: { id: req.params.id } });

        if (!teacher) {
            return res.send({ message: 'Teacher not found' });
        }

        const existingAttendance = await prisma.teacherAttendance.findFirst({
            where: {
                teacherId: req.params.id,
                date: new Date(date)
            }
        });

        if (existingAttendance) {
            const result = await prisma.teacherAttendance.update({
                where: { id: existingAttendance.id },
                data: { presentCount, absentCount }
            });
            res.send(result);
        } else {
            const result = await prisma.teacherAttendance.create({
                data: {
                    teacherId: req.params.id,
                    date: new Date(date),
                    presentCount,
                    absentCount
                }
            });
            res.send(result);
        }
    } catch (error) {
        console.error("Teacher Attendance Error:", error);
        res.status(500).json({ message: "Internal Server Error" });
    }
};

module.exports = {
    teacherRegister,
    teacherLogIn,
    getTeachers,
    getTeacherDetail,
    updateTeacherSubject,
    deleteTeacher,
    deleteTeachers,
    deleteTeachersByClass,
    updateTeacher,
    teacherAttendance
};
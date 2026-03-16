const prisma = require('../prisma/prisma.js');

const subjectCreate = async (req, res) => {
    try {
        const { subjects, sclassName, adminID } = req.body;

        const subCodes = subjects.map(s => s.subCode);
        const existingSubject = await prisma.subject.findFirst({
            where: {
                subCode: { in: subCodes },
                schoolId: adminID,
            }
        });

        if (existingSubject) {
            res.send({ message: 'Sorry this subcode must be unique as it already exists' });
        } else {
            const data = subjects.map((subject) => ({
                subName: subject.subName,
                subCode: subject.subCode,
                sessions: subject.sessions,
                sclassId: sclassName,
                schoolId: adminID,
            }));

            const result = await prisma.subject.createMany({
                data
            });
            res.send(result);
        }
    } catch (err) {
        console.error("Subject Create Error:", err);
        res.status(500).json({ message: "Internal Server Error" });
    }
};

const allSubjects = async (req, res) => {
    try {
        const subjects = await prisma.subject.findMany({
            where: { schoolId: req.params.id },
            include: { sclass: { select: { sclassName: true } } }
        });
        if (subjects.length > 0) {
            res.send(subjects);
        } else {
            res.send({ message: "No subjects found" });
        }
    } catch (err) {
        console.error("All Subjects Error:", err);
        res.status(500).json({ message: "Internal Server Error" });
    }
};

const classSubjects = async (req, res) => {
    try {
        const subjects = await prisma.subject.findMany({
            where: { sclassId: req.params.id }
        });
        if (subjects.length > 0) {
            res.send(subjects);
        } else {
            res.send({ message: "No subjects found" });
        }
    } catch (err) {
        console.error("Class Subjects Error:", err);
        res.status(500).json({ message: "Internal Server Error" });
    }
};

const freeSubjectList = async (req, res) => {
    try {
        const subjects = await prisma.subject.findMany({
            where: { 
                sclassId: req.params.id,
                teacherId: null 
            }
        });
        if (subjects.length > 0) {
            res.send(subjects);
        } else {
            res.send({ message: "No subjects found" });
        }
    } catch (err) {
        console.error("Free Subject List Error:", err);
        res.status(500).json({ message: "Internal Server Error" });
    }
};

const getSubjectDetail = async (req, res) => {
    try {
        const subject = await prisma.subject.findUnique({
            where: { id: req.params.id },
            include: {
                sclass: { select: { sclassName: true } },
                teacher: { select: { name: true } }
            }
        });
        if (subject) {
            res.send(subject);
        } else {
            res.send({ message: "No subject found" });
        }
    } catch (err) {
        console.error("Get Subject Detail Error:", err);
        res.status(500).json({ message: "Internal Server Error" });
    }
};

const deleteSubject = async (req, res) => {
    try {
        const id = req.params.id;
        const result = await prisma.$transaction([
            prisma.teacher.updateMany({
                where: { teachSubjectId: id },
                data: { teachSubjectId: null }
            }),
            prisma.examResult.deleteMany({ where: { subjectId: id } }),
            prisma.studentAttendance.deleteMany({ where: { subjectId: id } }),
            prisma.subject.delete({ where: { id } })
        ]);
        res.send(result[3]);
    } catch (error) {
        console.error("Delete Subject Error:", error);
        res.status(500).json({ message: "Internal Server Error" });
    }
};

const deleteSubjects = async (req, res) => {
    try {
        const id = req.params.id;
        const result = await prisma.$transaction([
            prisma.teacher.updateMany({
                where: { schoolId: id },
                data: { teachSubjectId: null }
            }),
            prisma.examResult.deleteMany({ where: { subject: { schoolId: id } } }),
            prisma.studentAttendance.deleteMany({ where: { subject: { schoolId: id } } }),
            prisma.subject.deleteMany({ where: { schoolId: id } })
        ]);
        res.send(result[3]);
    } catch (error) {
        console.error("Delete Subjects Error:", error);
        res.status(500).json({ message: "Internal Server Error" });
    }
};

const deleteSubjectsByClass = async (req, res) => {
    try {
        const id = req.params.id;
        const result = await prisma.$transaction([
            prisma.teacher.updateMany({
                where: { teachSclassId: id },
                data: { teachSubjectId: null }
            }),
            prisma.examResult.deleteMany({ where: { subject: { sclassId: id } } }),
            prisma.studentAttendance.deleteMany({ where: { subject: { sclassId: id } } }),
            prisma.subject.deleteMany({ where: { sclassId: id } })
        ]);
        res.send(result[3]);
    } catch (error) {
        console.error("Delete Subjects By Class Error:", error);
        res.status(500).json({ message: "Internal Server Error" });
    }
};

module.exports = { subjectCreate, freeSubjectList, classSubjects, getSubjectDetail, deleteSubjectsByClass, deleteSubjects, deleteSubject, allSubjects };
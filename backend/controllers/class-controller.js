const prisma = require('../prisma/prisma.js');

const sclassCreate = async (req, res) => {
    try {
        const { sclassName, adminID } = req.body;

        const existingSclassByName = await prisma.sclass.findFirst({
            where: {
                sclassName,
                schoolId: adminID
            }
        });

        if (existingSclassByName) {
            res.send({ message: 'Sorry this class name already exists' });
        } else {
            const result = await prisma.sclass.create({
                data: {
                    sclassName,
                    schoolId: adminID
                }
            });
            res.send(result);
        }
    } catch (err) {
        console.error("Class Create Error:", err);
        res.status(500).json({ message: "Internal Server Error" });
    }
};

const sclassList = async (req, res) => {
    try {
        const sclasses = await prisma.sclass.findMany({
            where: { schoolId: req.params.id }
        });
        if (sclasses.length > 0) {
            res.send(sclasses);
        } else {
            res.send({ message: "No sclasses found" });
        }
    } catch (err) {
        console.error("Class List Error:", err);
        res.status(500).json({ message: "Internal Server Error" });
    }
};

const getSclassDetail = async (req, res) => {
    try {
        const sclass = await prisma.sclass.findUnique({
            where: { id: req.params.id },
            include: { school: { select: { schoolName: true } } }
        });
        if (sclass) {
            res.send(sclass);
        } else {
            res.send({ message: "No class found" });
        }
    } catch (err) {
        console.error("Get Class Detail Error:", err);
        res.status(500).json({ message: "Internal Server Error" });
    }
};

const getSclassStudents = async (req, res) => {
    try {
        const students = await prisma.student.findMany({
            where: { sclassId: req.params.id }
        });
        if (students.length > 0) {
            res.send(students.map(s => ({ ...s, password: undefined })));
        } else {
            res.send({ message: "No students found" });
        }
    } catch (err) {
        console.error("Get Class Students Error:", err);
        res.status(500).json({ message: "Internal Server Error" });
    }
};

const deleteSclass = async (req, res) => {
    try {
        const id = req.params.id;
        const result = await prisma.$transaction([
            prisma.studentAttendance.deleteMany({ where: { student: { sclassId: id } } }),
            prisma.examResult.deleteMany({ where: { student: { sclassId: id } } }),
            prisma.student.deleteMany({ where: { sclassId: id } }),
            prisma.subject.deleteMany({ where: { sclassId: id } }),
            prisma.teacher.deleteMany({ where: { teachSclassId: id } }),
            prisma.sclass.delete({ where: { id } })
        ]);
        res.send(result[5]);
    } catch (error) {
        console.error("Delete Class Error:", error);
        res.status(500).json({ message: "Internal Server Error" });
    }
};

const deleteSclasses = async (req, res) => {
    try {
        const id = req.params.id;
        const result = await prisma.$transaction([
            prisma.studentAttendance.deleteMany({ where: { student: { schoolId: id } } }),
            prisma.examResult.deleteMany({ where: { student: { schoolId: id } } }),
            prisma.student.deleteMany({ where: { schoolId: id } }),
            prisma.subject.deleteMany({ where: { schoolId: id } }),
            prisma.teacher.deleteMany({ where: { schoolId: id } }),
            prisma.sclass.deleteMany({ where: { schoolId: id } })
        ]);
        res.send(result[5]);
    } catch (error) {
        console.error("Delete Classes Error:", error);
        res.status(500).json({ message: "Internal Server Error" });
    }
};

module.exports = { sclassCreate, sclassList, deleteSclass, deleteSclasses, getSclassDetail, getSclassStudents };
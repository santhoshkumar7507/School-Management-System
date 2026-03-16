const prisma = require('../prisma/prisma.js');

const complainCreate = async (req, res) => {
    try {
        const { studentId, date, complaint, schoolId } = req.body;
        const result = await prisma.complain.create({
            data: {
                studentId,
                date: new Date(date),
                complaint,
                schoolId
            }
        });
        res.send(result);
    } catch (err) {
        console.error("Complain Create Error:", err);
        res.status(500).json({ message: "Internal Server Error" });
    }
};

const complainList = async (req, res) => {
    try {
        const complains = await prisma.complain.findMany({
            where: { schoolId: req.params.id },
            include: { student: { select: { name: true } } }
        });
        if (complains.length > 0) {
            res.send(complains);
        } else {
            res.send({ message: "No complains found" });
        }
    } catch (err) {
        console.error("Complain List Error:", err);
        res.status(500).json({ message: "Internal Server Error" });
    }
};

module.exports = { complainCreate, complainList };


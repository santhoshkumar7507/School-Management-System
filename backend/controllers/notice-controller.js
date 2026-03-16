const prisma = require('../prisma/prisma.js');

const noticeCreate = async (req, res) => {
    try {
        const { title, details, date, adminID } = req.body;
        const result = await prisma.notice.create({
            data: {
                title,
                details,
                date: new Date(date),
                schoolId: adminID
            }
        });
        res.send(result);
    } catch (err) {
        console.error("Notice Create Error:", err);
        res.status(500).json({ message: "Internal Server Error" });
    }
};

const noticeList = async (req, res) => {
    try {
        const notices = await prisma.notice.findMany({
            where: { schoolId: req.params.id }
        });
        if (notices.length > 0) {
            res.send(notices);
        } else {
            res.send({ message: "No notices found" });
        }
    } catch (err) {
        console.error("Notice List Error:", err);
        res.status(500).json({ message: "Internal Server Error" });
    }
};

const updateNotice = async (req, res) => {
    try {
        const result = await prisma.notice.update({
            where: { id: req.params.id },
            data: req.body
        });
        res.send(result);
    } catch (error) {
        console.error("Update Notice Error:", error);
        res.status(500).json({ message: "Internal Server Error" });
    }
};

const deleteNotice = async (req, res) => {
    try {
        const result = await prisma.notice.delete({
            where: { id: req.params.id }
        });
        res.send(result);
    } catch (error) {
        console.error("Delete Notice Error:", error);
        res.status(500).json({ message: "Internal Server Error" });
    }
};

const deleteNotices = async (req, res) => {
    try {
        const result = await prisma.notice.deleteMany({
            where: { schoolId: req.params.id }
        });
        res.send(result);
    } catch (error) {
        console.error("Delete Notices Error:", error);
        res.status(500).json({ message: "Internal Server Error" });
    }
};

module.exports = { noticeCreate, noticeList, updateNotice, deleteNotice, deleteNotices };
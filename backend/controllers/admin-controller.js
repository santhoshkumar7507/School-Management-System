const bcrypt = require('bcrypt');
const prisma = require('../prisma/prisma.js');

const adminRegister = async (req, res) => {
    console.log("Registration request received:", req.body);
    try {
        const { name, email, password, schoolName } = req.body;

        const existingAdminByEmail = await prisma.admin.findUnique({ where: { email } });
        const existingSchool = await prisma.admin.findUnique({ where: { schoolName } });

        if (existingAdminByEmail) {
            return res.send({ message: 'Email already exists' });
        }
        if (existingSchool) {
            return res.send({ message: 'School name already exists' });
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPass = await bcrypt.hash(password, salt);

        const result = await prisma.admin.create({
            data: {
                name,
                email,
                password: hashedPass,
                schoolName,
                role: "Admin"
            }
        });

        const safeResult = { ...result, password: undefined };
        res.send(safeResult);
    } catch (err) {
        console.error("Registration Error:", err);
        res.status(500).json({ message: "Internal Server Error", detail: err.message });
    }
};

const adminLogIn = async (req, res) => {
    console.log("Login request received:", req.body);
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.send({ message: "Email and password are required" });
        }

        const admin = await prisma.admin.findUnique({ where: { email } });

        if (admin) {
            const isMatch = await bcrypt.compare(password, admin.password);
            if (isMatch) {
                const safeAdmin = { ...admin, password: undefined };
                res.send(safeAdmin);
            } else {
                res.send({ message: "Invalid password" });
            }
        } else {
            res.send({ message: "User not found" });
        }
    } catch (err) {
        console.error("Login Error:", err);
        res.status(500).json({ message: "Internal Server Error", detail: err.message });
    }
};

const getAdminDetail = async (req, res) => {
    try {
        const admin = await prisma.admin.findUnique({
            where: { id: req.params.id }
        });
        if (admin) {
            const safeAdmin = { ...admin, password: undefined };
            res.send(safeAdmin);
        } else {
            res.send({ message: "No admin found" });
        }
    } catch (err) {
        console.error("Get Admin Error:", err);
        res.status(500).json({ message: "Internal Server Error" });
    }
};

const deleteAdmin = async (req, res) => {
    try {
        const id = req.params.id;
        
        const result = await prisma.$transaction([
            prisma.sclass.deleteMany({ where: { schoolId: id } }),
            prisma.student.deleteMany({ where: { schoolId: id } }),
            prisma.teacher.deleteMany({ where: { schoolId: id } }),
            prisma.subject.deleteMany({ where: { schoolId: id } }),
            prisma.notice.deleteMany({ where: { schoolId: id } }),
            prisma.complain.deleteMany({ where: { schoolId: id } }),
            prisma.admin.delete({ where: { id } })
        ]);

        res.send(result[6]); // Return the deleted admin record
    } catch (err) {
        console.error("Delete Admin Error:", err);
        res.status(500).json({ message: "Internal Server Error" });
    }
};

const updateAdmin = async (req, res) => {
    try {
        const data = { ...req.body };
        if (data.password) {
            const salt = await bcrypt.genSalt(10);
            data.password = await bcrypt.hash(data.password, salt);
        }

        const result = await prisma.admin.update({
            where: { id: req.params.id },
            data
        });

        const safeResult = { ...result, password: undefined };
        res.send(safeResult);
    } catch (error) {
        console.error("Update Admin Error:", error);
        res.status(500).json({ message: "Internal Server Error" });
    }
};

module.exports = { adminRegister, adminLogIn, getAdminDetail, deleteAdmin, updateAdmin };


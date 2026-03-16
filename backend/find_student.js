const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
    const student = await prisma.student.findFirst({
        where: { name: 'Thalapathy Vijay M.' }
    });
    console.log(`Name: ${student.name}, Roll: ${student.rollNum}`);
}

main()
    .catch(e => console.error(e))
    .finally(async () => await prisma.$disconnect());

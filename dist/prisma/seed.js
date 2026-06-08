"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const bcrypt = require("bcrypt");
const uuid_1 = require("uuid");
const prisma = new client_1.PrismaClient();
async function main() {
    const apiKey = (0, uuid_1.v4)();
    const hashedApiKey = await bcrypt.hash(apiKey, 10);
    await prisma.apiKey.create({
        data: {
            key: hashedApiKey,
        },
    });
    console.log(`Generated API Key: ${apiKey}`);
    console.log('Please store this key securely. It will not be shown again.');
}
main()
    .catch((e) => {
    console.error(e);
    process.exit(1);
})
    .finally(async () => {
    await prisma.$disconnect();
});
//# sourceMappingURL=seed.js.map
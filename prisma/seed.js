const { PrismaClient } = require("@prisma/client");
const { faker } = require("@faker-js/faker");

const prisma = new PrismaClient();

const categories = [
  "Electronics",
  "Books",
  "Fashion",
  "Sports",
  "Home"
];

async function main() {

  const total = 200000;
  const batchSize = 5000;

  for (let i = 0; i < total; i += batchSize) {

    const batch = [];

    for (let j = 0; j < batchSize; j++) {

      batch.push({
        name: faker.commerce.productName(),
        category:
          categories[
            Math.floor(Math.random() * categories.length)
          ],
        price: Number(faker.commerce.price())
      });
    }

    await prisma.product.createMany({
      data: batch
    });

    console.log(`Inserted ${i + batchSize}`);
  }
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
  });
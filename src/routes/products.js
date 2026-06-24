const express = require("express");
const prisma = require("../db/prisma");

const router = express.Router();

router.get("/", async (req, res) => {
  try {

    const {
      category,
      cursorUpdatedAt,
      cursorId,
      limit = 20
    } = req.query;

    const where = {};

    if (category) {
      where.category = category;
    }

    if (cursorUpdatedAt && cursorId) {

      where.OR = [
        {
          updatedAt: {
            lt: new Date(cursorUpdatedAt)
          }
        },
        {
          AND: [
            {
              updatedAt: new Date(cursorUpdatedAt)
            },
            {
              id: {
                lt: cursorId
              }
            }
          ]
        }
      ];
    }

    const products =
      await prisma.product.findMany({
        where,
        orderBy: [
          {
            updatedAt: "desc"
          },
          {
            id: "desc"
          }
        ],
        take: Number(limit)
      });

    let nextCursor = null;

    if (products.length > 0) {

      const last =
        products[products.length - 1];

      nextCursor = {
        updatedAt: last.updatedAt,
        id: last.id
      };
    }

    res.json({
      count: products.length,
      nextCursor,
      products
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      error: error.message
    });
  }
});

module.exports = router;
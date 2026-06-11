import prisma from "../config/prisma.js";

export const unlockMedia = async (req, res) => {
  try {
    const mediaId = Number(req.params.id);

    // Logged in user
    const user = await prisma.users.findUnique({
      where: {
        id: req.user.id,
      },
    });

    // Media
    const media = await prisma.media.findUnique({
      where: {
        id: mediaId,
      },
    });

    if (!media) {
      return res.status(404).json({
        message: "Media not found",
      });
    }

    // Check coins
    if (user.coins < media.unlocked_price) {
      return res.status(400).json({
        message: "Insufficient coins",
      });
    }

    // Already purchased?
    const existingPurchase =
      await prisma.purchases.findFirst({
        where: {
          user_id: user.id,
          media_id: media.id,
        },
      });

    if (existingPurchase) {
      return res.status(400).json({
        message: "Media already unlocked",
      });
    }

    // Deduct coins
    await prisma.users.update({
      where: {
        id: user.id,
      },
      data: {
        coins: user.coins - media.unlocked_price,
      },
    });

    // Create purchase
    await prisma.purchases.create({
      data: {
        user_id: user.id,
        media_id: media.id,
      },
    });

    // Create transaction
    await prisma.transactions.create({
      data: {
        user_id: user.id,
        amoount: media.unlocked_price,
        type: "DEBIT",
        description: `Unlocked ${media.title}`,
      },
    });

    res.status(200).json({
      message: "Media unlocked successfully",
      media,
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
export const getPurchases = async (req, res) => {
  try {
    const purchases = await prisma.purchases.findMany({
      where: {
        user_id: req.user.id,
      },
      include: {
        media: true,
      },
    });

    res.json(purchases);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
export const getTransactions = async (req, res) => {
  try {
    const transactions =
      await prisma.transactions.findMany({
        where: {
          user_id: req.user.id,
        },
      });

    res.json(transactions);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
import prisma from "../config/prisma.js";
export const uploadMedia = async (req, res) => {
  try {
    const { title, unlocked_price } = req.body;

    console.log(req.body);

    const imagePath = req.file.path;

    const media = await prisma.media.create({
      data: {
        title,
        original_url: imagePath,
        blurred_url: imagePath,
        unlocked_price: Number(unlocked_price),
        users: {
          connect: {
            id: req.user.id,
          },
        },
      },
    });

    res.status(201).json(media);
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: error.message,
    });
  }
};
export const getAllMedia = async (req, res) => {
  try {
    const media = await prisma.media.findMany();

    const purchases = await prisma.purchases.findMany({
      where: {
        user_id: req.user.id,
      },
    });

    const purchasedIds = purchases.map(
      (p) => p.media_id
    );

    const result = media.map((item) => ({
      ...item,
      isUnlocked: purchasedIds.includes(item.id),
    }));

    res.status(200).json(result);

  } catch (error) {
    console.log("GET ALL MEDIA ERROR:");
    console.log(error);

    res.status(500).json({
      message: error.message,
    });
  }
};
export const getMediaById = async (req, res) => {
  try {
    const media = await prisma.media.findUnique({
      where: {
        id: Number(req.params.id),
      },
    });

    if (!media) {
      return res.status(404).json({
        message: "Media not found",
      });
    }

    res.status(200).json(media);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
export const getMyUploads = async (
  req,
  res
) => {
  try {
    const media = await prisma.media.findMany({
      where: {
        owner_id: req.user.id,
      },
      orderBy: {
        created_at: "desc",
      },
    });

    res.json(media);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
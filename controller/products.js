import ProductModel from "../model/products.js";

const productController = {

  getProducts: async (req, res) => {

    try {

      const { minPrice, maxPrice } = req.query;

      // Không truyền query
      if (!minPrice || !maxPrice) {

        const products = await ProductModel.find();

        return res.json({
          success: true,
          message: "All Products",
          data: products,
        });

      }

      const products = await ProductModel.find({
        price: {
          $gte: Number(minPrice),
          $lte: Number(maxPrice),
        },
      });

      res.json({
        success: true,
        message: "Filter Products",
        data: products,
      });

    } catch (error) {

      res.status(500).json({
        success: false,
        message: error.message,
        data: null,
      });

    }

  },

};

export default productController;
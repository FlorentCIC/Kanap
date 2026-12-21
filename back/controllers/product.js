const { v1: uuid } = require("uuid");
const Product = require("../models/Product");

// Récupération de tous les produits
exports.getAllProducts = async (req, res) => {
  try {
    const products = await Product.find();

    const mappedProducts = products.map((product) => {
      product.imageUrl =
        req.protocol + "://" + req.get("host") + "/images/" + product.imageUrl;

      return product;
    });

    return res.status(200).json(mappedProducts);
  } catch (error) {
    return res.status(500).json({
      error: "Database error!",
    });
  }
};

// Récupération d'un produit par son identifiant
exports.getOneProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        error: "Product not found!",
      });
    }

    product.imageUrl =
      req.protocol + "://" + req.get("host") + "/images/" + product.imageUrl;

    return res.status(200).json(product);
  } catch (error) {
    if (error.name === "CastError") {
      return res.status(400).json({
        error: "Invalid product ID!",
      });
    }

    return res.status(500).json({
      error: "Database error!",
    });
  }
};

/**
 * Expects request to contain:
 *
 * contact: {
 *   firstName: string,
 *   lastName: string,
 *   address: string,
 *   city: string,
 *   email: string
 * }
 *
 * products: [string] <-- array of product _id
 */

// Création d'une commande
exports.orderProducts = async (req, res) => {
  const { contact, products: productIds } = req.body;

  if (
    !contact ||
    !contact.firstName ||
    !contact.lastName ||
    !contact.address ||
    !contact.city ||
    !contact.email ||
    !Array.isArray(productIds) ||
    productIds.length === 0
  ) {
    return res.status(400).json({
      error: "Bad request!",
    });
  }

  try {
    const products = await Promise.all(
      productIds.map(async (productId) => {
        const product = await Product.findById(productId);

        if (!product) {
          const error = new Error("Product not found: " + productId);
          error.status = 404;
          throw error;
        }

        product.imageUrl =
          req.protocol +
          "://" +
          req.get("host") +
          "/images/" +
          product.imageUrl;

        return product;
      }),
    );

    const orderId = uuid();

    return res.status(201).json({
      contact,
      products,
      orderId,
    });
  } catch (error) {
    if (error.status === 404) {
      return res.status(404).json({
        error: error.message,
      });
    }

    if (error.name === "CastError") {
      return res.status(400).json({
        error: "Invalid product ID!",
      });
    }

    return res.status(500).json({
      error: "Database error!",
    });
  }
};

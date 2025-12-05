import { Role } from "@prisma/client";
import { Router } from "express";
import { fileUploader } from "../../helper/uploadFile";
import auth from "../../middleware/auth";
import { parseBodyMiddleware } from "../../middleware/parseBodyData";
import { productControllers } from "./product.controller";
const router = Router();

router.post(
  "/category/create",
  auth(Role.ADMIN, Role.SUB_ADMIN),
  productControllers.createCategoryController
);
router.get("/category/list", productControllers.getCategoriesController);
router.delete(
  "/category/delete/:categoryId",
  auth(Role.ADMIN, Role.SUB_ADMIN),
  productControllers.deleteCategoryController
);

router.post(
  "/create",
  auth(Role.ADMIN, Role.SUB_ADMIN),
  fileUploader.uploadImages,
  parseBodyMiddleware,
  productControllers.createProductController
);
router.put(
  "/update/:productId",
  auth(Role.ADMIN, Role.SUB_ADMIN),
  fileUploader.uploadImages,
  parseBodyMiddleware,
  productControllers.updateProductController
);
router.get("/list", productControllers.getProductsController);
router.get(
  "/details/:productId",
  productControllers.getProductDetailsController
);
router.delete(
  "/delete/:productId",
  auth(Role.ADMIN, Role.SUB_ADMIN),
  productControllers.deleteProductController
);
router.get(
  "/related/:productId",
  productControllers.getRelatedProductsController
);
router.get("/tags", productControllers.getAllCommonTagsController);
router.get(
  "/best-selling",
  productControllers.getBestSellingProductsController
);

router.patch(
  "/change-stock/:productId",
  auth(Role.ADMIN, Role.SUB_ADMIN),
  productControllers.changeStockStatus
);

// global image uploader
router.post(
  "/upload",
  fileUploader.specImage,
  parseBodyMiddleware,
  productControllers.uploadProductImageController
);

export const productRoutes = router;

import { Router } from "express";

import auth from "../../middleware/auth";
import { Role } from "@prisma/client";
import { blogControllers } from "./blog.controller";
import { parseBodyMiddleware } from "../../middleware/parseBodyData";
import { fileUploader } from "../../helper/uploadFile";

const router = Router();

router.post("/create", auth(), fileUploader.uploadBlogImages, parseBodyMiddleware, blogControllers.createBlogController);
router.get("/get/all", blogControllers.getAllBlogsController);
router.get("/details/:blogId", blogControllers.getBlogByIdController);
router.delete("/delete/:blogId", auth(Role.ADMIN, Role.SUB_ADMIN), blogControllers.deleteBlogController);

export const blogRoutes = router;
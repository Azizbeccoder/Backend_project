const express = require("express")
const { AuthController } = require("../../controller/auth/auth.controller")
const { AuthValidator } = require("../../validator/auth/auth.validator")
const { validate } = require("../../validator/index")
const { AuthMiddleware } = require("../../utils/auth.middleware")
const { RoleMiddleware } = require("../../utils/role.middleware")

const auth_router = express.Router()

auth_router.use(express.json())

/**
 * @openapi
 * /auth/users:
 *   get:
 *     summary: Get all users
 *     tags:
 *       - Auth
 *     responses:
 *       200:
 *         description: OK
 */
auth_router.get("/users", AuthController.getUser)


/**
 * @openapi
 * /auth/create:
 *   post:
 *     summary: Create user
 *     tags:
 *       - Auth
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - password
 *             properties:
 *               email:
 *                 type: string
 *               password:
 *                 type: string
 *               username:
 *                 type: string
 *               fullName:
 *                 type: string
 *     responses:
 *       200:
 *         description: Created
 */
auth_router.post(
  "/create",
  AuthValidator.create(),
  validate,
  AuthController.signUp
)


/**
 * @openapi
 * /auth/delete/{id}:
 *   delete:
 *     summary: Delete user
 *     tags:
 *       - Auth
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Deleted
 */
auth_router.delete("/delete/:id", AuthController.deleteUser)


/**
 * @openapi
 * /auth/login:
 *   post:
 *     summary: Login
 *     tags:
 *       - Auth
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - password
 *             properties:
 *               email:
 *                 type: string
 *               password:
 *                 type: string
 *     responses:
 *       200:
 *         description: OK
 */
auth_router.post("/login", AuthController.signIn)


/**
 * @openapi
 * /auth/edit/{id}:
 *   put:
 *     summary: Edit user
 *     tags:
 *       - Auth
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               email:
 *                 type: string
 *               password:
 *                 type: string
 *               username:
 *                 type: string
 *               fullName:
 *                 type: string
 *     responses:
 *       200:
 *         description: Updated
 */
auth_router.put("/edit/:id", AuthController.editUser)


/**
 * @openapi
 * /auth/profile:
 *   get:
 *     summary: Get my profile
 *     tags:
 *       - Auth
 *     responses:
 *       200:
 *         description: OK
 */
auth_router.get(
  "/profile",
  AuthMiddleware.verifyToken,
  AuthController.me
)

module.exports = {
  auth_router
}
const router = require("express").Router();
const paymentController = require("../controllers/payment");
const { authAccess } = require("../middlewares/authAccess");
const { hasAccessTo } = require("../middlewares/authorize");




router.post("/webhook", paymentController.processPaymentWebhooks);

/**
 * @swagger
 * /api/v1/payments/user:
 *   get:
 *     summary: Get user payment histories
 *     description: Get all payment history
 *     tags:
 *       - Payments
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: query
 *         name: keyword
 *         description: Search by payment reference
 *         required: false
 *         schema:
 *           type: string
 *
 *       - in: query
 *         name: status
 *         description: Filter by payment status ("pending", "completed", "failed", "refunded")
 *         required: false
 *         schema:
 *           type: string
 *           example: pending
 *
 *       - in: query
 *         name: limit
 *         description: The number of records to return
 *         required: false
 *         schema:
 *           type: integer
 *           minimum: 1
 *           example: 10
 *
 *       - in: query
 *         name: page
 *         description: The page number to return
 *         required: false
 *         schema:
 *           type: integer
 *           minimum: 1
 *           example: 1
 *
 *     responses:
 *       200:
 *         description: Payments retrieved successfully
 *       400:
 *         description: Bad request
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden
 *       404:
 *         description: Not found
 *       500:
 *         description: Internal server error
 */
router.get(
  "/user",
  authAccess,
  hasAccessTo("payments", "read"),
  paymentController.userPaymentsHistory,
);

/**
 * @swagger
 * /api/v1/payments/user:
 *   get:
 *     summary: Get user payment history by id
 *     description: Get payment history by id
 *     tags:
 *       - Payments
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: query
 *         name: id
 *         description: Enter payment id
 *         required: true
 *         schema:
 *           type: uuid
 *           example: 5f8e880c-0e8c-11ed-9c12-0242ac130003
 *     responses:
 *       200:
 *         description: Payments retrieved successfully
 *       400:
 *         description: Bad request
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden
 *       404:
 *         description: Not found
 *       500:
 *         description: Internal server error
 */
router.get(
  "/user/:id",
  authAccess,
  hasAccessTo("payments", "read"),
  paymentController.getById,
);

module.exports = router;

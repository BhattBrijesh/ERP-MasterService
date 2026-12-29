/**
 * @openapi
 * /program/languages:
 *   get:
 *     summary: Get all languages
 *     description: Retrieve a list of all languages from the database.
 *     security:
 *       - bearerAuth: []
 *     tags:
 *       - Program
 *     responses:
 *       '200':
 *         description: A list of languages.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *       '404':
 *          description: No language exists in database.
 *       '500':
 *         description: Internal Server Error
 */

/**
 * @openapi
 * /program/programTypes:
 *   get:
 *     summary: Get all program types
 *     description: Retrieve all program types, optionally filtered by programType.
 *     tags:
 *       - Program
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: type
 *         required: false
 *         description: Filter program types by programType
 *         schema:
 *           type: string
 *     responses:
 *       '200':
 *         description: A list of program types.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *       '404':
 *         description: No program type exists in database.
 *       '500':
 *         description: Internal Server Error
 */
/**
 * @openapi
 * /program/states:
 *   get:
 *     summary: Get all states, optionally filtered by country
 *     description: Retrieve a list of all states from the database. If countryCode is provided, only states belonging to that country are returned; otherwise, all states are returned.
 *     security:
 *       - bearerAuth: []
 *     tags:
 *       - Program
 *     parameters:
 *       - in: query
 *         name: countryCode
 *         required: false
 *         schema:
 *           type: string
 *         description: (Optional) The countryCode of the country to filter states by. If omitted, states for all countries are returned.
 *     responses:
 *       '200':
 *         description: A list of states.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *       '404':
 *          description: No state exists in database.
 *       '500':
 *         description: Internal Server Error
 */

/**
 * @openapi
 * /program/cities/{stateCode}:
 *   get:
 *     summary: Get all cities for a given state
 *     description: Retrieve a list of all cities for a specific state from the database.
 *     security:
 *       - bearerAuth: []
 *     tags:
 *       - Program
 *     parameters:
 *       - in: path
 *         name: stateCode
 *         required: true
 *         schema:
 *           type: String
 *         description: The stateCode of the state for which to retrieve cities.
 *     responses:
 *       '200':
 *         description: A list of cities.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *       '404':
 *          description: No cities exists in database.
 *       '500':
 *         description: Internal Server Error
 */

/**
 * @openapi
 * /program/institutionTypes:
 *   get:
 *     summary: Get all institutions
 *     description: Retrieve a list of all institution types from the database.
 *     security:
 *       - bearerAuth: []
 *     tags:
 *       - Program
 *     responses:
 *       '200':
 *         description: A list of institution types.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *       '404':
 *          description: No institution exists in database.
 *       '500':
 *         description: Internal Server Error
 */

/**
 * @openapi
 * /program/streams:
 *   get:
 *     summary: Get all streams, optionally filtered by programName
 *     description: Retrieve a list of all streams from the database. If programName is provided, only streams belonging to that program are returned; otherwise, all states are returned.
 *     security:
 *       - bearerAuth: []
 *     tags:
 *       - Program
 *     parameters:
 *       - in: query
 *         name: programName
 *         required: false
 *         schema:
 *           type: string
 *         description: (Optional) The programName of the program to filter streams by. If omitted, streams for all program are returned.
 *     responses:
 *       '200':
 *         description: A list of streams.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *       '404':
 *          description: No stream exists in database.
 *       '500':
 *         description: Internal Server Error
 */

/**
 * @openapi
 * /program/sections:
 *   get:
 *     summary: Get all sections
 *     description: Retrieve a list of all section types from the database.
 *     security:
 *       - bearerAuth: []
 *     tags:
 *       - Program
 *     responses:
 *       '200':
 *         description: A list of section types.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *       '404':
 *          description: No program exists in database.
 *       '500':
 *         description: Internal Server Error
 */

/**
 * @openapi
 * /program/semesters:
 *   get:
 *     summary: Get all semesters
 *     description: Retrieve a list of all semesters from the database.
 *     security:
 *       - bearerAuth: []
 *     tags:
 *       - Program
 *     responses:
 *       '200':
 *         description: A list of semesters.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *       '404':
 *          description: No semester exists in database.
 *       '500':
 *         description: Internal Server Error
 */

/**
 * @openapi
 * /program/boards:
 *   get:
 *     summary: Get all boards
 *     description: Retrieve a list of all boards from the database.
 *     security:
 *       - bearerAuth: []
 *     tags:
 *       - Program
 *     responses:
 *       '200':
 *         description: A list of boards.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *       '404':
 *          description: No board exists in database.
 *       '500':
 *         description: Internal Server Error
 */

/**
 * @openapi
 * /program/genders:
 *   get:
 *     summary: Get all genders
 *     description: Retrieve a list of all genders from the database.
 *     security:
 *       - bearerAuth: []
 *     tags:
 *       - Program
 *     responses:
 *       '200':
 *         description: A list of genders.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *       '404':
 *          description: No gender exists in database.
 *       '500':
 *         description: Internal Server Error
 */

/**
 * @openapi
 * /program/guardian-relations:
 *   get:
 *     summary: Get all guardian-relations
 *     description: Retrieve a list of all guardian-relations from the database.
 *     security:
 *       - bearerAuth: []
 *     tags:
 *       - Program
 *     responses:
 *       '200':
 *         description: A list of guardian-relations.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *       '404':
 *          description: No guardient-relations exists in database.
 *       '500':
 *         description: Internal Server Error
 */

/**
 * @openapi
 * /program/grace-periods:
 *   get:
 *     summary: Get all grace-periods
 *     description: Retrieve a list of all grace-periods from the database.
 *     security:
 *       - bearerAuth: []
 *     tags:
 *       - Program
 *     responses:
 *       '200':
 *         description: A list of grace-periods.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *       '404':
 *          description: No drace-period exists in database.
 *       '500':
 *         description: Internal Server Error
 */

/**
 * @openapi
 * /program/bank-accounts:
 *   get:
 *     summary: Get all bank-accounts
 *     description: Retrieve a list of all bank-accounts from the database.
 *     security:
 *       - bearerAuth: []
 *     tags:
 *       - Program
 *     responses:
 *       '200':
 *         description: A list of bank-accounts.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *       '404':
 *          description: No bank-account exists in database.
 *       '500':
 *         description: Internal Server Error
 */

/**
 * @openapi
 * /program/late-fee-types:
 *   get:
 *     summary: Get all late-fee-types
 *     description: Retrieve a list of all late-fee-types from the database.
 *     security:
 *       - bearerAuth: []
 *     tags:
 *       - Program
 *     responses:
 *       '200':
 *         description: A list of late-fee-types.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *       '404':
 *          description: No late-fee-type exists in database.
 *       '500':
 *         description: Internal Server Error
 */

/**
 * @openapi
 * /program/payment-method:
 *   get:
 *     summary: Get all payment methods
 *     description: Retrieve a list of all payment methods from the database.
 *     security:
 *       - bearerAuth: []
 *     tags:
 *       - Program
 *     responses:
 *       '200':
 *         description: A list of payment methods.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *       '404':
 *          description: No payment method exists in database.
 *       '500':
 *         description: Internal Server Error
 */

/**
 * @openapi
 * /program/tex-types:
 *   get:
 *     summary: Get all tex-types
 *     description: Retrieve a list of all tex-types from the database.
 *     security:
 *       - bearerAuth: []
 *     tags:
 *       - Program
 *     responses:
 *       '200':
 *         description: A list of tex-types.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *       '404':
 *          description: No tex-type exists in database.
 *       '500':
 *         description: Internal Server Error
 */

/**
 * @openapi
 * /program/roles:
 *   get:
 *     summary: Get all roles
 *     description: Retrieve a list of all roles from the database.
 *     security:
 *       - bearerAuth: []
 *     tags:
 *       - Program
 *     responses:
 *       '200':
 *         description: A list of roles.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *       '404':
 *          description: No role exists in database.
 *       '500':
 *         description: Internal Server Error
 */

/**
 * @openapi
 * /program/all-status:
 *   get:
 *     summary: Get all status
 *     description: Retrieve a list of all status from the database.
 *     security:
 *       - bearerAuth: []
 *     tags:
 *       - Program
 *     responses:
 *       '200':
 *         description: A list of status.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *       '404':
 *          description: No status exists in database.
 *       '500':
 *         description: Internal Server Error
 */

/**
 * @openapi
 * /program/banks:
 *   get:
 *     summary: Get all banks
 *     description: Retrieve a list of banks from the database.
 *     security:
 *       - bearerAuth: []
 *     tags:
 *       - Program
 *     responses:
 *       '200':
 *         description: A list of banks.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *       '404':
 *          description: No bank exists in database.
 *       '500':
 *         description: Internal Server Error
 */

/**
 * @openapi
 * /program/fee-categories:
 *   get:
 *     summary: Get all fee categories
 *     description: Retrieve a list of fee categories from the database.
 *     security:
 *       - bearerAuth: []
 *     tags:
 *       - Program
 *     responses:
 *       '200':
 *         description: A list of fee categories.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *       '404':
 *          description: No fee-category exists in database.
 *       '500':
 *         description: Internal Server Error
 */

/**
 * @openapi
 * /program/branch-type:
 *   get:
 *     summary: Get all branch-type
 *     description: Retrieve a list of branch-type from the database.
 *     security:
 *       - bearerAuth: []
 *     tags:
 *       - Program
 *     responses:
 *       '200':
 *         description: A list of branch-type.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *       '404':
 *          description: No branch-type exists in database.
 *       '500':
 *         description: Internal Server Error
 */

/**
 * @openapi
 * /program/account-type:
 *   get:
 *     summary: Get all account-type
 *     description: Retrieve a list of account-type from the database.
 *     security:
 *       - bearerAuth: []
 *     tags:
 *       - Program
 *     responses:
 *       '200':
 *         description: A list of account-type.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *       '404':
 *          description: No account-type exists in database.
 *       '500':
 *         description: Internal Server Error
 */

/**
 * @openapi
 * /program/student-status:
 *   get:
 *     summary: Get all student-status
 *     description: Retrieve a list of student-status from the database.
 *     security:
 *       - bearerAuth: []
 *     tags:
 *       - Program
 *     responses:
 *       '200':
 *         description: A list of student-status.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *       '404':
 *          description: No student-status exists in database.
 *       '500':
 *         description: Internal Server Error
 */

/**
 * @openapi
 * /program/institution-status:
 *   get:
 *     summary: Get all institution-status
 *     description: Retrieve a list of institution-status from the database.
 *     security:
 *       - bearerAuth: []
 *     tags:
 *       - Program
 *     responses:
 *       '200':
 *         description: A list of institution-status.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *       '404':
 *          description: No institution-status exists in database.
 *       '500':
 *         description: Internal Server Error
 */

/**
 * @openapi
 * /program/academic-node-type:
 *   get:
 *     summary: Get all academic node type
 *     description: Retrieve a list of academic node type from the database.
 *     security:
 *       - bearerAuth: []
 *     tags:
 *       - Program
 *     responses:
 *       '200':
 *         description: A list of academic node type.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *       '404':
 *          description: No academic node type exists in database.
 *       '500':
 *         description: Internal Server Error
 */

/**
 * @openapi
 * /program/payment-plan:
 *   get:
 *     summary: Get all payment plan
 *     description: Retrieve a list of all payment plans from the database.
 *     security:
 *       - bearerAuth: []
 *     tags:
 *       - Program
 *     responses:
 *       '200':
 *         description: A list of payment plans.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *       '404':
 *          description: No paymeny-plan exists in database.
 *       '500':
 *         description: Internal Server Error
 */

/**
 * @openapi
 * /program/staff-status:
 *   get:
 *     summary: Get all staff-status
 *     description: Retrieve a list of all staff-status from the database.
 *     security:
 *       - bearerAuth: []
 *     tags:
 *       - Program
 *     responses:
 *       '200':
 *         description: A list of staff-status.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *       '404':
 *          description: No staff-status exists in database.
 *       '500':
 *         description: Internal Server Error
 */

/**
 * @openapi
 * /program/staff-status:
 *   get:
 *     summary: Get all staff-status
 *     description: Retrieve a list of all staff-status from the database.
 *     security:
 *       - bearerAuth: []
 *     tags:
 *       - Program
 *     responses:
 *       '200':
 *         description: A list of staff-status.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *       '404':
 *          description: No staff-status exists in database.
 *       '500':
 *         description: Internal Server Error
 */

/**
 * @openapi
 * /program/staff-type:
 *   get:
 *     summary: Get all staff-type
 *     description: Retrieve a list of all staff-type from the database.
 *     security:
 *       - bearerAuth: []
 *     tags:
 *       - Program
 *     responses:
 *       '200':
 *         description: A list of staff-type.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *       '404':
 *          description: No staff-type exists in database.
 *       '500':
 *         description: Internal Server Error
 */

/**
 * @openapi
 * /program/designation:
 *   get:
 *     summary: Get all designation
 *     description: Retrieve a list of all designation from the database.
 *     security:
 *       - bearerAuth: []
 *     tags:
 *       - Program
 *     responses:
 *       '200':
 *         description: A list of designation.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *       '404':
 *          description: No designation exists in database.
 *       '500':
 *         description: Internal Server Error
 */

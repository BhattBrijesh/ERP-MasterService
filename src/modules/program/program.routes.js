const programController = require('./program.controller');
const express = require('express');
const router = express.Router();
const { requireAuth } = require('../../comman/middleware/authMiddleware');

router.get('/languages', requireAuth, programController.getLanguages);
router.get('/programTypes', requireAuth, programController.getProgramTypes); // it'll take type as a query
router.get('/states', requireAuth, programController.getStates); // it'll take countryCode as a query
router.get('/cities/:stateCode', requireAuth, programController.getCities);

router.get(
  '/institutionTypes',
  requireAuth,
  programController.getInstitutionTypes,
);
router.get('/streams', requireAuth, programController.getStreams); // it'll take programName as a query
router.get('/sections', requireAuth, programController.getSections);
router.get('/semesters', requireAuth, programController.getSemesters);
router.get('/boards', requireAuth, programController.getBoards);
router.get('/genders', requireAuth, programController.getGenders);
router.get(
  '/guardian-relations',
  requireAuth,
  programController.getGuardianRelations,
);
router.get('/grace-periods', requireAuth, programController.getGracePeriods);
router.get('/bank-accounts', requireAuth, programController.getBankAccounts);
router.get('/late-fee-types', requireAuth, programController.getLateFeeTypes);
router.get('/payment-method', requireAuth, programController.getPaymentMethod);
router.get('/tex-types', requireAuth, programController.getTexTypes);
router.get('/roles', requireAuth, programController.getRoles);
router.get('/all-status', requireAuth, programController.getStatus);
router.get('/banks', requireAuth, programController.getbanks);
router.get('/fee-categories', requireAuth, programController.getFeeCategories);

router.get('/branch-type', requireAuth, programController.getBranchType);
router.get('/account-type', requireAuth, programController.getAccountType);
router.get('/student-status', requireAuth, programController.getStudentStatus);
router.get(
  '/institution-status',
  requireAuth,
  programController.getInstitutionStatus,
);
router.get(
  '/academic-node-type',
  requireAuth,
  programController.getAcademicNodeType,
);

router.get('/payment-plan', requireAuth, programController.getPaymentPlan);

router.get('/staff-status', requireAuth, programController.getStaffStatus);
router.get('/staff-type', requireAuth, programController.getStaffType);
router.get('/designation', requireAuth, programController.getDesignation);

module.exports = router;

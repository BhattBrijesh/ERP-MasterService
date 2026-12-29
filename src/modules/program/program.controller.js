const TABLE = require('../../config/table.config');
const queryServices = require('../../services/query.service');
const {
  programData,
  paymentPlanData,
  successData,
  guardianRelationData,
  gracePeriodData,
} = require('../../services/responses.service');

// language api
const getLanguages = async (req, res) => {
  try {
    const languages = await queryServices.findAll(TABLE.LANGUAGE, {});
    if (languages.length === 0) {
      return res.status(404).json({
        message: 'No languages found',
      });
    }
    const result = languages.map((language) => {
      return programData(language);
    });

    const message = 'Languages fetched successfully';

    return res.status(200).json(successData({ message, result }));
  } catch (error) {
    return res.status(500).json({
      message: 'Internal Server Error',
    });
  }
};

// programType api
const getProgramTypes = async (req, res) => {
  try {
    const { type } = req.query;

    let response;
    if (!type) {
      response = await queryServices.findAll(TABLE.PROGRAM_TYPE, {});
    } else {
      response = await queryServices.findAll(TABLE.PROGRAM_TYPE, {
        type: type.toUpperCase(),
      });
    }
    if (response.length === 0) {
      return res.status(404).json({
        message: 'No program types found',
      });
    }
    const result = response.map((programType) => {
      return programData(programType);
    });
    const message = 'Program types fetched successfully';
    return res.status(200).json(successData({ message, result }));
  } catch (error) {
    return res.status(500).json({
      message: 'Internal Server Error',
    });
  }
};

// state api
const getStates = async (req, res) => {
  try {
    const { countryCode } = req.query;
    let states;
    if (!countryCode) {
      states = await queryServices.findAll(TABLE.STATE, {});
    } else {
      states = await queryServices.findAll(TABLE.STATE, {
        countryCode: countryCode.toLowerCase(),
      });
    }
    if (states.length === 0) {
      return res.status(404).json({
        message: 'No states found',
      });
    }
    const result = states.map((state) => {
      return programData(state);
    });

    const message = 'States fetched successfully';
    return res.status(200).json(successData({ message, result }));
  } catch (error) {
    return res.status(500).json({
      message: 'Internal Server Error',
    });
  }
};

// city api
const getCities = async (req, res) => {
  try {
    const { stateCode } = req.params;
    const cities = await queryServices.findAll(TABLE.CITY, {
      stateCode: stateCode.toLowerCase(),
    });
    if (cities.length === 0) {
      return res.status(404).json({
        message: 'No cities found',
      });
    }
    const result = cities.map((city) => {
      return programData(city);
    });
    const message = 'Cities fetched successfully';

    return res.status(200).json(successData({ message, result }));
  } catch (error) {
    return res.status(500).json({
      message: 'Internal Server Error',
    });
  }
};

// institutionType api
const getInstitutionTypes = async (req, res) => {
  try {
    const institutionTypes = await queryServices.findAll(
      TABLE.INSTITUTION_TYPE,
      {},
    );
    if (institutionTypes.length === 0) {
      return res.status(404).json({
        message: 'No institution types found',
      });
    }

    const result = institutionTypes.map((institutionType) => {
      return programData(institutionType);
    });

    const message = 'Institution types fetched successfully';

    return res.status(200).json(successData({ message, result }));
  } catch (error) {
    return res.status(500).json({
      message: 'Internal Server Error',
    });
  }
};

// stream api
const getStreams = async (req, res) => {
  try {
    const { programName } = req.query;
    let streams;
    if (!programName) {
      streams = await queryServices.findAll(TABLE.STREAM, {});
    } else {
      streams = await queryServices.findAll('Stream', {
        programName: programName.toLowerCase(),
      });
    }

    if (streams.length === 0) {
      return res.status(404).json({
        message: 'No streams found',
      });
    }

    const result = streams.map((stream) => {
      return programData(stream);
    });

    const message = 'Streams fetched successfully';

    return res.status(200).json(successData({ message, result }));
  } catch (error) {
    return res.status(500).json({
      message: 'Internal Server Error',
    });
  }
};

// semester api
const getSemesters = async (req, res) => {
  try {
    const semesters = await queryServices.findAll(TABLE.SEMESTER, {});
    if (semesters.length === 0) {
      return res.status(404).json({
        message: 'No institution types found',
      });
    }

    const result = semesters.map((semester) => {
      return programData(semester);
    });
    const message = 'Semesters fetched successfully';

    return res.status(200).json(successData({ message, result }));
  } catch (error) {
    res.status(500).json({
      message: 'Internal Server Error',
    });
  }
};

// section api
const getSections = async (req, res) => {
  try {
    const sections = await queryServices.findAll(TABLE.SECTION, {});
    if (sections.length === 0) {
      return res.status(404).json({
        message: 'No sections found',
      });
    }
    const result = sections.map((section) => {
      return programData(section);
    });
    const message = 'Sections fetch successfully';
    return res.status(200).json(successData({ message, result }));
  } catch (error) {
    return res.status(500).json({
      message: 'Internal Server Error',
    });
  }
};

// board
const getBoards = async (req, res) => {
  try {
    const boards = await queryServices.findAll(TABLE.BOARD, {});

    if (boards.length === 0) {
      return res.status(404).json({
        message: 'No boards found',
      });
    }

    const result = boards.map((board) => {
      return programData(board);
    });

    const message = 'All Boards fetch successfully';
    return res.status(200).json(successData({ message, result }));
  } catch (error) {
    return res.status(500).json({
      message: 'Internal Server Error',
    });
  }
};

// gender api
const getGenders = async (req, res) => {
  try {
    const genders = await queryServices.findAll(TABLE.GENDER, {});

    if (genders.length === 0) {
      return res.status(404).json({
        message: 'No gender type found',
      });
    }

    const result = genders.map((gender) => {
      return programData(gender);
    });

    const message = 'All gender type fetch successfully';

    return res.status(200).json(successData({ message, result }));
  } catch (error) {
    return res.status(500).json({
      message: 'Internal Server error',
    });
  }
};

// guardian-relation
const getGuardianRelations = async (req, res) => {
  try {
    const relations = await queryServices.findAll(TABLE.GUARDIAN_RELATION, {});

    if (relations.length === 0) {
      return res.status(404).json({
        message: 'No gender type found',
      });
    }

    const result = relations.map((relation) => {
      return guardianRelationData(relation);
    });

    const message = 'All relations fetch successfully';
    return res.status(200).json(successData({ message, result }));
  } catch (error) {
    return res.status(500).json({
      message: 'Internal Server error',
    });
  }
};

// gracePeriod api
const getGracePeriods = async (req, res) => {
  try {
    const graceperiods = await queryServices.findAll(TABLE.GRACE_PERIOD, {});

    if (graceperiods.length === 0) {
      return res.status(404).json({
        message: 'No graceperiods found',
      });
    }

    const result = graceperiods.map((graceperiod) => {
      return gracePeriodData(graceperiod);
    });

    const message = 'All graceperiods fetch successfully';
    return res.status(200).json(successData({ message, result }));
  } catch (error) {
    return res.status(500).json({
      message: 'Internal Server error',
    });
  }
};

// bank-account api
const getBankAccounts = async (req, res) => {
  try {
    const bankAccounts = await queryServices.findAll(
      TABLE.BANK_ACCOUNT_TYPES,
      {},
    );

    if (bankAccounts.length === 0) {
      return res.status(404).json({
        message: 'No bankAccounts found',
      });
    }

    const result = bankAccounts.map((bankAccount) => {
      return programData(bankAccount);
    });

    const message = 'All bankAccounts fetch successfully';
    return res.status(200).json(successData({ message, result }));
  } catch (error) {
    return res.status(500).json({
      message: 'Internal Server error',
    });
  }
};

const getPaymentMethod = async (req, res) => {
  try {
    const paymentMethods = await queryServices.findAll(
      TABLE.PAYMENT_METHOD,
      {},
    );

    if (paymentMethods.length === 0) {
      return res.status(404).json({
        message: 'No payment method found',
      });
    }

    const result = paymentMethods.map((payment) => {
      return programData(payment);
    });

    const message = 'All payment methods fetch successfully.';
    return res.status(200).json(successData({ message, result }));
  } catch (error) {
    return res.status(500).json({
      message: 'Internal server error',
    });
  }
};

// latefeetype
const getLateFeeTypes = async (req, res) => {
  try {
    const lateFeeTypes = await queryServices.findAll(TABLE.LATE_FEE_TYPE, {});

    if (lateFeeTypes.length === 0) {
      return res.status(404).json({
        message: 'No lateFeeTypes found',
      });
    }

    const result = lateFeeTypes.map((lateFeeType) => {
      return programData(lateFeeType);
    });

    const message = 'All lateFeeTypes fetch successfully';
    return res.status(200).json(successData({ message, result }));
  } catch (error) {
    return res.status(500).json({
      message: 'Internal Server error',
    });
  }
};

// tex-type api
const getTexTypes = async (req, res) => {
  try {
    const textTypes = await queryServices.findAll(TABLE.TEX_TYPE, {});

    if (textTypes.length === 0) {
      return res.status(404).json({
        message: 'No textTypes found',
      });
    }

    const result = textTypes.map((textType) => {
      return programData(textType);
    });

    const message = 'All tex types fetch successfully';

    return res.status(200).json(successData({ message, result }));
  } catch (error) {
    return res.status(500).json({
      message: 'Internal Server error',
    });
  }
};

// role api
const getRoles = async (req, res) => {
  try {
    const roles = await queryServices.findAll(TABLE.ROLE, {});

    if (roles.length === 0) {
      return res.status(404).json({
        message: 'No roles found',
      });
    }

    const result = roles.map((role) => {
      return programData(role);
    });

    const message = 'All roles fetch successfully';
    return res.status(200).json(successData({ message, result }));
  } catch (error) {
    return res.status(500).json({
      message: 'Internal Server error',
    });
  }
};

// status api
const getStatus = async (req, res) => {
  try {
    const statusList = await queryServices.findAll(TABLE.STATUS, {});

    if (statusList.length === 0) {
      return res.status(404).json({
        message: 'No status found',
      });
    }

    const result = statusList.map((status) => {
      return programData(status);
    });
    const message = 'All status fetch successfully';

    return res.status(200).json(successData({ message, result }));
  } catch (error) {
    return res.status(500).json({
      message: 'Internal Server error',
    });
  }
};

// bank api
const getbanks = async (req, res) => {
  try {
    const bankList = await queryServices.findAll(TABLE.BANK, {});

    if (bankList.length == 0) {
      return res.state(404).json({
        message: 'No bank found',
      });
    }

    const result = bankList.map((bank) => {
      return programData(bank);
    });

    const message = 'Bank list fetch succcessfully';
    return res.status(200).json(successData({ message, result }));
  } catch (error) {
    return res.state(500).json({
      message: 'Internal Server Error',
    });
  }
};

// feeCategories api
const getFeeCategories = async (req, res) => {
  try {
    const feeCategoryList = await queryServices.findAll(TABLE.FEE_CATEGORY, {});

    if (feeCategoryList.length == 0) {
      return res.state(404).json({
        message: 'No bank found',
      });
    }

    const result = feeCategoryList.map((bank) => {
      return programData(bank);
    });

    const message = 'Fee category list fetch succcessfully';
    return res.status(200).json(successData({ message, result }));
  } catch (error) {
    return res.state(500).json({
      message: 'Internal Server Error',
    });
  }
};

const getBranchType = async (req, res) => {
  try {
    const branches = await queryServices.findAll(TABLE.BRANCH_TYPE, {});

    if (branches.length === 0) {
      return res.status(404).json({
        message: 'No branches found.',
      });
    }

    const result = branches.map((branch) => {
      return programData(branch);
    });

    const message = 'All branch types fetched successfully.';
    return res.status(200).json(successData({ message, result }));
  } catch (error) {
    return res.status(500).json({
      message: 'Internal Server Error',
    });
  }
};

const getAccountType = async (req, res) => {
  try {
    const accountTypes = await queryServices.findAll(TABLE.ACCOUNT_TYPE, {});

    if (accountTypes.length === 0) {
      return res.status(404).json({
        message: 'No branches found.',
      });
    }

    const result = accountTypes.map((branch) => {
      return programData(branch);
    });

    const message = 'All account types fetched successfully.';
    return res.status(200).json(successData({ message, result }));
  } catch (error) {
    return res.status(500).json({
      message: 'Internal Server Error',
    });
  }
};

const getStudentStatus = async (req, res) => {
  try {
    const studentsStatus = await queryServices.findAll(
      TABLE.STUDENT_STATUS,
      {},
    );

    if (studentsStatus.length === 0) {
      return res.status(404).json({
        message: 'No student status found.',
      });
    }

    const result = studentsStatus.map((status) => {
      return programData(status);
    });

    const message = 'All students status fetched successfully.';

    return res.status(200).json(successData({ message, result }));
  } catch (error) {
    return res.status(500).json({
      message: 'Internal Server Error',
    });
  }
};

const getInstitutionStatus = async (req, res) => {
  try {
    const institutionsStatus = await queryServices.findAll(
      TABLE.INSTITUTION_STATUS,
      {},
    );

    if (institutionsStatus.length === 0) {
      return res.status(404).json({
        message: 'No institutions status found.',
      });
    }

    const result = institutionsStatus.map((status) => {
      return programData(status);
    });

    const message = 'All institutions status fetched successfully.';
    return res.status(200).json(successData({ message, result }));
  } catch (error) {
    return res.status(500).json({
      message: 'Internal Server Error',
    });
  }
};

const getAcademicNodeType = async (req, res) => {
  try {
    const academicNodeTypes = await queryServices.findAll(
      TABLE.ACADEMIC_NODE_TYPE,
      {},
    );

    if (academicNodeTypes.length === 0) {
      return res.status(404).json({
        message: 'No academic node types status found.',
      });
    }

    const result = academicNodeTypes.map((nodeType) => {
      return programData(nodeType);
    });
    const message = 'All academic node type fetched successfully.';
    return res.status(200).json(successData({ message, result }));
  } catch (error) {
    return res.status(500).json({
      message: 'Internal Server Error',
    });
  }
};

const getPaymentPlan = async (req, res) => {
  try {
    const paymentPlans = await queryServices.findAll(TABLE.PAYMENT_PLAN, {});

    if (paymentPlans.length === 0) {
      return res.status(404).json({
        message: 'No payment plan exists.',
      });
    }

    const result = paymentPlans.map((plan) => {
      return paymentPlanData(plan);
    });

    const message = 'All payment plan fetched successfully';
    return res.status(200).json(successData({ message, result }));
  } catch (error) {
    return res.status(500).json({
      message: 'Internal Server Error',
    });
  }
};

const getStaffType = async (req, res) => {
  try {
    const staffTypes = await queryServices.findAll(TABLE.STAFF_TYPE, {});

    if (staffTypes.length === 0) {
      return res.status(404).json({
        message: 'No staff type exists.',
      });
    }

    const result = staffTypes.map((status) => {
      return programData(status);
    });

    const message = 'All staff type fetched successfully';
    return res.status(200).json(successData({ message, result }));
  } catch (error) {
    return res.status(500).json({
      message: 'Internal Server Error',
    });
  }
};

const getStaffStatus = async (req, res) => {
  try {
    const staffsStatus = await queryServices.findAll(TABLE.STAFF_STATUS, {});

    if (staffsStatus.length === 0) {
      return res.status(404).json({
        message: 'No staff status exists.',
      });
    }

    const result = staffsStatus.map((status) => {
      return programData(status);
    });

    const message = 'All staff status fetched successfully';
    return res.status(200).json(successData({ message, result }));
  } catch (error) {
    return res.status(500).json({
      message: 'Internal Server Error',
    });
  }
};

const getDesignation = async (req, res) => {
  try {
    const designations = await queryServices.findAll(TABLE.DESIGNATION, {});
    if (designations.length === 0) {
      return res.status(404).json({
        message: 'No designations found',
      });
    }
    const result = designations.map((designation) => {
      return programData(designation);
    });

    const message = 'Designations fetched successfully';

    return res.status(200).json(successData({ message, result }));
  } catch (error) {
    return res.status(500).json({
      message: 'Internal Server Error',
    });
  }
};

// const

module.exports = {
  getLanguages,
  getProgramTypes,
  getStates,
  getCities,
  getInstitutionTypes,
  getStreams,
  getSections,
  getSemesters,
  getBoards,
  getGenders,
  getGuardianRelations,
  getGracePeriods,
  getBankAccounts,
  getPaymentMethod,
  getLateFeeTypes,
  getTexTypes,
  getRoles,
  getStatus,
  getbanks,
  getFeeCategories,
  getBranchType,
  getAccountType,
  getStudentStatus,
  getInstitutionStatus,
  getAcademicNodeType,
  getPaymentPlan,
  getStaffType,
  getStaffStatus,
  getDesignation,
};

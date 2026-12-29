const programData = (data) => {
  return {
    id: data.id,
    name: data.name,
    code: data.code,
  };
};

const gracePeriodData = (data) => {
  return {
    id: data.id,
    name: data.name,
    days: data.days,
    code: data.code,
  };
};

const paymentPlanData = (data) => {
  return {
    id: data.id,
    name: data.frequency,
    duration: data.duration,
  };
};

const guardianRelationData = (data) => {
  return {
    id: data.id,
    relationName: data.relationName,
  };
};

const successData = (data) => {
  return {
    statusCode: 200,
    message: data.message,
    data: data.result,
  };
};

module.exports = {
  programData,
  paymentPlanData,
  successData,
  guardianRelationData,
  gracePeriodData,
};

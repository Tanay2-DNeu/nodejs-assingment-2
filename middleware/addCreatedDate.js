const addCreatedDate = (req, res, next) => {
  req.body.created_on = new Date();
  next();
};

export default addCreatedDate;

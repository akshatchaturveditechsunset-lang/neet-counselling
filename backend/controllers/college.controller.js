import College from '../models/college.model.js';

export const getColleges = async (req, res, next) => {
  try {
    const { state, stream, type, search, course, minFee, maxFee } = req.query;
    let query = {};

    if (state) query.state = state;
    if (stream) query.stream = stream;
    if (type) query.type = type;
    if (search) query.name = { $regex: search, $options: 'i' };
    if (course) query['courses.name'] = { $regex: course, $options: 'i' };

    if (minFee || maxFee) {
      query['courses.annualFees'] = {};
      if (minFee) query['courses.annualFees'].$gte = Number(minFee);
      if (maxFee) query['courses.annualFees'].$lte = Number(maxFee);
    }


    const page = parseInt(req.query.page, 10) || 1;
    const limit = parseInt(req.query.limit, 10) || 10;
    const skip = (page - 1) * limit;

    const colleges = await College.find(query).sort({ ranking: 1 }).skip(skip).limit(limit);
    const total = await College.countDocuments(query);

    res.status(200).json({
      success: true,
      count: colleges.length,
      pagination: { total, page, pages: Math.ceil(total / limit) },
      data: colleges
    });
  } catch (error) {
    next(error);
  }
};

export const addCollege = async (req, res, next) => {
  try {
    const college = await College.create(req.body);
    res.status(201).json({ success: true, data: college });
  } catch (error) {
    next(error);
  }
};

export const updateCollege = async (req, res, next) => {
  try {
    const college = await College.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!college) return res.status(404).json({ success: false, message: 'College entry not found' });
    res.status(200).json({ success: true, data: college });
  } catch (error) {
    next(error);
  }
};

export const deleteCollege = async (req, res, next) => {
  try {
    const college = await College.findByIdAndDelete(req.params.id);
    if (!college) return res.status(404).json({ success: false, message: 'College entry not found' });
    res.status(200).json({ success: true, message: 'College deleted successfully' });
  } catch (error) {
    next(error);
  }
};
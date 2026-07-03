import Lead from '../models/lead.model.js';
import { leadQueue } from '../workers/leadWorker.js';


export const createLead = async (req, res, next) => {
  try {

    const lead = await Lead.create(req.body);



    await leadQueue.add('processLead', {
      leadData: lead,
      type: 'NEW_ENQUIRY'
    });

    res.status(201).json({ success: true, data: lead });
  } catch (error) {
    next(error);
  }
};


export const getLeads = async (req, res, next) => {
  try {
    const { status, courseInterest, search } = req.query;
    let query = {};


    if (status) query.status = status;
    if (courseInterest) query.courseInterest = courseInterest;


    if (search) {
      query.$or = [
        { studentName: { $regex: search, $options: 'i' } },
        { mobileNumber: { $regex: search, $options: 'i' } }
      ];
    }


    const page = parseInt(req.query.page, 10) || 1;
    const limit = parseInt(req.query.limit, 10) || 10;
    const skip = (page - 1) * limit;


    const leads = await Lead.find(query)
      .populate('assignedTo', 'name email')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await Lead.countDocuments(query);

    res.status(200).json({
      success: true,
      count: leads.length,
      pagination: { total, page, pages: Math.ceil(total / limit) },
      data: leads
    });
  } catch (error) {
    next(error);
  }
};

export const updateLeadStatus = async (req, res, next) => {
  try {
    const { status, comments } = req.body;
    const lead = await Lead.findById(req.params.id);

    if (!lead) return res.status(404).json({ success: false, message: 'Lead record not found' });

    const originalStatus = lead.status;
    lead.status = status;


    lead.history.push({
      updatedBy: req.user.id,
      previousStatus: originalStatus,
      newStatus: status,
      comments: comments || 'Status updated via CRM panel'
    });

    await lead.save();
    res.status(200).json({ success: true, data: lead });
  } catch (error) {
    next(error);
  }
};


export const assignLead = async (req, res, next) => {
  try {
    const { counsellorId } = req.body;
    const lead = await Lead.findByIdAndUpdate(
      req.params.id,
      { assignedTo: counsellorId },
      { new: true }
    ).populate('assignedTo', 'name email');

    if (!lead) return res.status(404).json({ success: false, message: 'Lead record not found' });

    res.status(200).json({ success: true, data: lead });
  } catch (error) {
    next(error);
  }
};
const Feedback = require("../models/Feedback");

const createFeedback = async (req, res) => {
  try {
    const feedback = await Feedback.create({
      ...req.body,
      user: req.user
    });

    res.status(201).json({
      success: true,
      feedback
    });
  } catch (error) {
    res.status(500);
    throw new Error(error.message);
  }
};

const getFeedbacks = async (req, res) => {
  try {
    const feedbacks = await Feedback.find();

    res.json({
      success: true,
      count: feedbacks.length,
      feedbacks
    });
  } catch (error) {
    res.status(500);
    throw new Error(error.message);
  }
};

const getSingleFeedback = async (req, res) => {
  try {
    const feedback = await Feedback.findById(req.params.id);

    res.json({
      success: true,
      feedback
    });
  } catch (error) {
    res.status(500);
    throw new Error(error.message);
  }
};

const updateFeedback = async (req, res) => {
  try {
    const feedback = await Feedback.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true
      }
    );

    res.json({
      success: true,
      feedback
    });
  } catch (error) {
    res.status(500);
    throw new Error(error.message);
  }
};

const deleteFeedback = async (req, res) => {
  try {
    await Feedback.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: "Feedback deleted"
    });
  } catch (error) {
    res.status(500);
    throw new Error(error.message);
  }
};

module.exports = {
  createFeedback,
  getFeedbacks,
  getSingleFeedback,
  updateFeedback,
  deleteFeedback
};
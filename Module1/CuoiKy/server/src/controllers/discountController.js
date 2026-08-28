const Discount = require('../models/Discount');

// @desc    Get discounts (provider)
const getDiscounts = async (req, res, next) => {
  try {
    const discounts = await Discount.find({ provider: req.user._id })
      .populate('course', 'title')
      .sort({ createdAt: -1 });
    res.json(discounts);
  } catch (error) {
    next(error);
  }
};

// @desc    Create discount
const createDiscount = async (req, res, next) => {
  try {
    const { code, course, type, value, maxUses, expiresAt } = req.body;
    const discount = await Discount.create({
      code: code.toUpperCase(),
      provider: req.user._id,
      course: course || null,
      type,
      value,
      maxUses: maxUses || 100,
      expiresAt,
    });
    res.status(201).json(discount);
  } catch (error) {
    next(error);
  }
};

// @desc    Update discount
const updateDiscount = async (req, res, next) => {
  try {
    const discount = await Discount.findById(req.params.id);
    if (!discount) return res.status(404).json({ message: 'Không tìm thấy mã giảm giá' });
    if (discount.provider.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Không có quyền' });
    }
    Object.assign(discount, req.body);
    if (req.body.code) discount.code = req.body.code.toUpperCase();
    const updated = await discount.save();
    res.json(updated);
  } catch (error) {
    next(error);
  }
};

// @desc    Delete discount
const deleteDiscount = async (req, res, next) => {
  try {
    const discount = await Discount.findById(req.params.id);
    if (!discount) return res.status(404).json({ message: 'Không tìm thấy mã giảm giá' });
    if (discount.provider.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Không có quyền' });
    }
    await discount.deleteOne();
    res.json({ message: 'Đã xóa mã giảm giá' });
  } catch (error) {
    next(error);
  }
};

// @desc    Verify discount code (customer)
const verifyDiscount = async (req, res, next) => {
  try {
    const { code, courseId } = req.body;
    const discount = await Discount.findOne({
      code: code.toUpperCase(),
      isActive: true,
      expiresAt: { $gt: new Date() },
    });
    if (!discount) return res.status(404).json({ message: 'Mã giảm giá không hợp lệ hoặc đã hết hạn' });
    if (discount.usedCount >= discount.maxUses) {
      return res.status(400).json({ message: 'Mã giảm giá đã hết lượt sử dụng' });
    }
    if (discount.course && discount.course.toString() !== courseId) {
      return res.status(400).json({ message: 'Mã giảm giá không áp dụng cho khoá học này' });
    }
    res.json({ type: discount.type, value: discount.value });
  } catch (error) {
    next(error);
  }
};

module.exports = { getDiscounts, createDiscount, updateDiscount, deleteDiscount, verifyDiscount };

const Promotion = require('../models/Promotion');

const getPromotions = async (req, res, next) => {
  try {
    const query = req.user.role === 'provider' ? { provider: req.user._id } : { isActive: true, endDate: { $gte: new Date() } };
    const promotions = await Promotion.find(query).populate('courses', 'title').sort({ createdAt: -1 });
    res.json(promotions);
  } catch (error) {
    next(error);
  }
};

const createPromotion = async (req, res, next) => {
  try {
    const promotion = await Promotion.create({ ...req.body, provider: req.user._id });
    res.status(201).json(promotion);
  } catch (error) {
    next(error);
  }
};

const updatePromotion = async (req, res, next) => {
  try {
    const promotion = await Promotion.findById(req.params.id);
    if (!promotion) return res.status(404).json({ message: 'Không tìm thấy chương trình ưu đãi' });
    if (promotion.provider.toString() !== req.user._id.toString()) return res.status(403).json({ message: 'Không có quyền' });
    Object.assign(promotion, req.body);
    const updated = await promotion.save();
    res.json(updated);
  } catch (error) {
    next(error);
  }
};

const deletePromotion = async (req, res, next) => {
  try {
    const promotion = await Promotion.findById(req.params.id);
    if (!promotion) return res.status(404).json({ message: 'Không tìm thấy chương trình ưu đãi' });
    if (promotion.provider.toString() !== req.user._id.toString()) return res.status(403).json({ message: 'Không có quyền' });
    await promotion.deleteOne();
    res.json({ message: 'Đã xóa chương trình ưu đãi' });
  } catch (error) {
    next(error);
  }
};

module.exports = { getPromotions, createPromotion, updatePromotion, deletePromotion };

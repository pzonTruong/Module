const Gift = require('../models/Gift');

const getGifts = async (req, res, next) => {
  try {
    const query = req.user.role === 'provider' ? { provider: req.user._id } : {};
    const gifts = await Gift.find(query).populate('course', 'title').sort({ createdAt: -1 });
    res.json(gifts);
  } catch (error) {
    next(error);
  }
};

const createGift = async (req, res, next) => {
  try {
    const gift = await Gift.create({ ...req.body, provider: req.user._id, remaining: req.body.quantity || 1 });
    res.status(201).json(gift);
  } catch (error) {
    next(error);
  }
};

const updateGift = async (req, res, next) => {
  try {
    const gift = await Gift.findById(req.params.id);
    if (!gift) return res.status(404).json({ message: 'Không tìm thấy quà tặng' });
    if (gift.provider.toString() !== req.user._id.toString()) return res.status(403).json({ message: 'Không có quyền' });
    Object.assign(gift, req.body);
    const updated = await gift.save();
    res.json(updated);
  } catch (error) {
    next(error);
  }
};

const deleteGift = async (req, res, next) => {
  try {
    const gift = await Gift.findById(req.params.id);
    if (!gift) return res.status(404).json({ message: 'Không tìm thấy quà tặng' });
    if (gift.provider.toString() !== req.user._id.toString()) return res.status(403).json({ message: 'Không có quyền' });
    await gift.deleteOne();
    res.json({ message: 'Đã xóa quà tặng' });
  } catch (error) {
    next(error);
  }
};

module.exports = { getGifts, createGift, updateGift, deleteGift };

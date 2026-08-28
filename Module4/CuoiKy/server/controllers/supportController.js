const SupportTicket = require('../models/SupportTicket');

// @desc    Get tickets for logged-in user
// @route   GET /api/support
// @access  Private
const getTickets = async (req, res) => {
  try {
    const tickets = await SupportTicket.find({ user: req.user.id }).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: tickets.length,
      data: tickets,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Lỗi tải danh sách yêu cầu hỗ trợ: ' + error.message,
    });
  }
};

// @desc    Create a new support ticket
// @route   POST /api/support
// @access  Private
const createTicket = async (req, res) => {
  try {
    const { subject, category, priority, description } = req.body;

    if (!subject || !description) {
      return res.status(400).json({
        success: false,
        message: 'Vui lòng nhập tiêu đề và nội dung yêu cầu hỗ trợ',
      });
    }

    // Generate unique Ticket Code like TK-2026-XXXX
    const randomCode = Math.floor(1000 + Math.random() * 9000);
    const ticketCode = `TK-${randomCode}`;

    const ticket = await SupportTicket.create({
      ticketCode,
      user: req.user.id,
      userName: req.user.fullname,
      userEmail: req.user.email,
      subject: subject.trim(),
      category: category || 'GENERAL',
      priority: priority || 'MEDIUM',
      description: description.trim(),
      status: 'PENDING',
      responses: [
        {
          sender: 'Hệ thống Crypto Planet',
          senderRole: 'Support',
          message: 'Yêu cầu của bạn đã được tiếp nhận. Đội ngũ chuyên viên kỹ thuật sẽ phản hồi trong vòng 2-4 giờ làm việc.',
          createdAt: new Date(),
        },
      ],
    });

    return res.status(201).json({
      success: true,
      message: `Đã gửi phiếu hỗ trợ ${ticketCode} thành công!`,
      data: ticket,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Lỗi gửi yêu cầu hỗ trợ: ' + error.message,
    });
  }
};

// @desc    Get single ticket by ID
// @route   GET /api/support/:id
// @access  Private
const getTicketById = async (req, res) => {
  try {
    const ticket = await SupportTicket.findOne({ _id: req.params.id, user: req.user.id });

    if (!ticket) {
      return res.status(404).json({
        success: false,
        message: 'Không tìm thấy phiếu hỗ trợ',
      });
    }

    return res.status(200).json({
      success: true,
      data: ticket,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Lỗi tải chi tiết phiếu hỗ trợ: ' + error.message,
    });
  }
};

// @desc    Add a reply/message to ticket
// @route   POST /api/support/:id/reply
// @access  Private
const replyTicket = async (req, res) => {
  try {
    const { message } = req.body;

    if (!message || !message.trim()) {
      return res.status(400).json({
        success: false,
        message: 'Vui lòng nhập nội dung phản hồi',
      });
    }

    const ticket = await SupportTicket.findOne({ _id: req.params.id, user: req.user.id });

    if (!ticket) {
      return res.status(404).json({
        success: false,
        message: 'Không tìm thấy phiếu hỗ trợ',
      });
    }

    if (ticket.status === 'CLOSED') {
      return res.status(400).json({
        success: false,
        message: 'Phiếu hỗ trợ này đã đóng, không thể gửi thêm phản hồi',
      });
    }

    ticket.responses.push({
      sender: req.user.fullname,
      senderRole: req.user.role || 'Viewer',
      message: message.trim(),
      createdAt: new Date(),
    });

    if (ticket.status === 'RESOLVED') {
      ticket.status = 'PROCESSING';
    }

    await ticket.save();

    return res.status(200).json({
      success: true,
      message: 'Đã gửi phản hồi thành công',
      data: ticket,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Lỗi gửi phản hồi: ' + error.message,
    });
  }
};

module.exports = {
  getTickets,
  createTicket,
  getTicketById,
  replyTicket,
};

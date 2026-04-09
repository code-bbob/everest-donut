import { Router } from 'express';
import { ContactMessage } from '../models/contactMessage.js';
import { adminAuth } from '../middleware/adminAuth.js';

export function createContactMessagesRouter({ adminJwtSecret }) {
  const router = Router();

  router.post('/', async (req, res) => {
    try {
      const { firstName, lastName, email, phone, message } = req.body;

      if (!firstName || !lastName || !email || !phone || !message) {
        return res.status(400).json({ error: 'All fields are required.' });
      }

      const savedMessage = await ContactMessage.create({
        firstName,
        lastName,
        email,
        phone,
        message,
      });

      return res.status(201).json({
        message: 'Contact message submitted successfully.',
        data: {
          id: savedMessage._id,
          createdAt: savedMessage.createdAt,
        },
      });
    } catch (error) {
      return res.status(500).json({ error: 'Failed to submit contact message.' });
    }
  });

  router.get('/admin', adminAuth({ adminJwtSecret }), async (req, res) => {
    try {
      const messages = await ContactMessage.find().sort({ createdAt: -1 }).lean();

      return res.json({ data: messages });
    } catch (error) {
      return res.status(500).json({ error: 'Failed to fetch contact messages.' });
    }
  });

  router.patch('/admin/:id/read', adminAuth({ adminJwtSecret }), async (req, res) => {
    try {
      const { id } = req.params;
      const { isRead } = req.body;

      if (typeof isRead !== 'boolean') {
        return res.status(400).json({ error: 'isRead must be a boolean value.' });
      }

      const updatedMessage = await ContactMessage.findByIdAndUpdate(
        id,
        { isRead },
        { new: true }
      ).lean();

      if (!updatedMessage) {
        return res.status(404).json({ error: 'Message not found.' });
      }

      return res.json({
        message: 'Message status updated successfully.',
        data: updatedMessage,
      });
    } catch (error) {
      return res.status(500).json({ error: 'Failed to update message status.' });
    }
  });

  router.delete('/admin/:id', adminAuth({ adminJwtSecret }), async (req, res) => {
    try {
      const { id } = req.params;

      const deletedMessage = await ContactMessage.findByIdAndDelete(id).lean();

      if (!deletedMessage) {
        return res.status(404).json({ error: 'Message not found.' });
      }

      return res.json({ message: 'Message deleted successfully.' });
    } catch (error) {
      return res.status(500).json({ error: 'Failed to delete message.' });
    }
  });

  return router;
}

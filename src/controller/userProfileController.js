import createHttpError from 'http-errors';
import { isValidObjectId } from 'mongoose';
import { User } from '../models/user.js';
import { UserContacts } from '../models/userContacts.js';
import { UserData } from '../models/userData.js';

// 1. Галерея карточек всех пользователей (GET /users/profiles)
export const getAllUsersProfiles = async (req, res, next) => {
  try {
    const previews = await User.aggregate([
      {
        $lookup: {
          from: 'usercontacts',
          localField: '_id',
          foreignField: 'userId',
          as: 'contacts',
        },
      },
      {
        $lookup: {
          from: 'userdata',
          localField: '_id',
          foreignField: 'userId',
          as: 'userData',
        },
      },
      {
        $addFields: {
          contacts: { $arrayElemAt: ['$contacts', 0] },
          userData: { $arrayElemAt: ['$userData', 0] },
        },
      },
      {
        $project: {
          password: 0,
          'contacts.__v': 0,
          'userData.__v': 0,
        },
      },
    ]);

    res.status(200).json({
      status: 200,
      message: 'Successfully fetched all user previews',
      data: previews,
    });
  } catch (error) {
    next(error);
  }
};

// 2. Превью конкретного пользователя по ID (GET /users/:id/profile)
export const getUserProfileById = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!isValidObjectId(id)) {
      throw createHttpError(400, 'Invalid user ID format');
    }

    const [user, contacts, userData] = await Promise.all([
      User.findById(id).select('-password'),
      UserContacts.findOne({ userId: id }),
      UserData.findOne({ userId: id }),
    ]);

    if (!user) {
      throw createHttpError(404, 'User not found');
    }

    res.status(200).json({
      status: 200,
      message: 'Successfully fetched profile preview',
      data: {
        user,
        contacts: contacts || null,
        userData: userData || null,
      },
    });
  } catch (error) {
    next(error);
  }
};

import status from 'http-status';
import AppError from '../../errors/AppError';
import { IUser } from './user.interface';
import { User } from './user.model';
import QueryBuilder from '../../builder/queryBuilder';
import { userSearchableFields } from './user.constant';
import { Types } from 'mongoose';

const createUserIntoDB = async (payload: IUser) => {
  const isExists = await User.findOne({ email: payload.email });
  if (isExists) {
    throw new AppError(status.NOT_FOUND, 'User already exists with this email');
  }
  const result = await User.create(payload);
  return result;
};

const updateUserIntoDB = async (id: string, payload: Partial<IUser>) => {
  const isExists = await User.findById(id);
  if (!isExists) {
    throw new AppError(status.NOT_FOUND, 'User not found');
  }

  const updateUserPayload = {
    name: payload.name || isExists.name,
    email: payload.email || isExists.email,
    address: {
      presentAddress: payload?.address?.presentAddress || isExists.address?.presentAddress,
      permanentAddress: payload?.address?.permanentAddress || isExists.address?.permanentAddress,
    },
    phone: payload.phone || isExists.phone,
    gender: payload?.gender || isExists.gender,
    image: payload?.image || isExists.image,
  }

  const result = await User.findOneAndUpdate({ _id: id }, updateUserPayload, {
    new: true,
    runValidators: true,
  });
  return result;
};

export const userService = {
  createUserIntoDB,
  updateUserIntoDB,
};
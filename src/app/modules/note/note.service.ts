import status from "http-status";
import AppError from "../../errors/AppError";
import { INote } from "./note.interface";
import { Note } from "./note.model";
import { IUser } from "../user/user.interface";
import { User } from "../user/user.model";
import { noteSearchableFields } from "./note.constant";
import QueryBuilder from "../../builder/queryBuilder";

const createNoteIntoDB = async (user: IUser, payload: INote) => {

  const isExists = await User.findOne({ email: user.email });

  if (!isExists) {
    throw new AppError(status.NOT_FOUND, 'User not found');
  }

  const notePayload = {
    ...payload,
    userId: isExists._id
  };

  const result = await Note.create(notePayload);
  return result;
}


export default {
  createNoteIntoDB,
};

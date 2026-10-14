import { model, Schema } from 'mongoose';
import { IUser, userModel } from './user.interface';
import bcrypt from 'bcrypt';
import config from '../../config';
import { USER_STATUS } from './user.constant';

const userSchema = new Schema<IUser, userModel>(
    {
        name: { type: String, required: true },
        slug: { type: String },
        phone: { type: String },
        address: {
            presentAddress: { type: String, required: true },
            permanentAddress: { type: String, required: true },
        },
        gender: { type: String, required: true },
        email: { type: String, required: true },
        password: { type: String, required: true },
        passwordChangeAt: {
            type: Date,
        },
        interests: [{ type: String }],
        role: {
            type: String,
            enum: ['superAdmin', 'admin', 'user'],
            default: 'user',
        },
        status: {
            type: String,
            enum: USER_STATUS,
            default: 'in-progress',
        },
        isDeleted: { type: Boolean, default: false },
    },
    {
        timestamps: true,
    },
);

// Hash password before saving:
userSchema.pre('save', async function () {
    if (!this.isModified('password')) return;
    this.password = await bcrypt.hash(
        this.password,
        Number(config.bcrypt_salt_round),
    );
});

// Indexes
userSchema.index({ interests: 1 });
userSchema.index({ slug: 1 }, { unique: true, sparse: true });
userSchema.index({ phone: 1 }, { unique: true, sparse: true });
userSchema.index({ email: 1 }, { unique: true });

// Hide password after saving
userSchema.post('save', function (doc) {
    doc.password = '';
});

//check password is match:

export const User = model<IUser, UserModel>('User', userSchema);

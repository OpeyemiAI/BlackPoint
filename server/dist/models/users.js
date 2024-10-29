"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserModel = void 0;
var mongoose_1 = require("mongoose");
var userSchema = new mongoose_1.Schema({
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String },
    phoneNumber: { type: String },
    profilePicture: {
        type: String,
        default: 'https://i.imgur.com/6VBx3io.png',
    },
    rating: { type: Number, default: 0 },
    isVerified: { type: Boolean, default: false },
    subscription: { type: mongoose_1.Schema.Types.ObjectId, ref: 'Subscription' },
    status: {
        type: String,
        default: 'active',
        enum: ['active', 'blocked', 'restricted'],
    },
    googleId: { type: String, unique: true, sparse: true },
    isGoogleUser: { type: Boolean, default: false },
}, {
    timestamps: true,
    toJSON: {
        transform: function (doc, ret) {
            delete ret.password;
            delete ret.googleId;
            return ret;
        },
    },
});
exports.UserModel = (0, mongoose_1.model)('User', userSchema);

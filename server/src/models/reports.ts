import { model, Schema } from 'mongoose';
import { IReports } from '../interfaces';

const reportSchema = new Schema<IReports>(
  {
    description: {
      type: String,
      required: true,
    },
    reportedUser: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    proof: {
      type: [String],
      required: false,
    },
    status: {
      type: String,
      enum: ['pending', 'resolved', 'dismissed'],
      default: 'pending',
    },
    postedBy: { type: Schema.Types.ObjectId, ref: 'User' },
  },
  { timestamps: true, versionKey: false }
);

export const ReportModel = model('Report', reportSchema);

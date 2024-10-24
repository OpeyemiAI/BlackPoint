import { model, Schema } from 'mongoose';
import { IReports } from '../interfaces';

const reportSchema = new Schema<IReports>(
  {
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    proof: {
      type: String,
      required: false,
    },
    postedBy: { type: Schema.Types.ObjectId, ref: 'User' },
  },
  { timestamps: true }
);

export const ReportModel = model('Report', reportSchema);

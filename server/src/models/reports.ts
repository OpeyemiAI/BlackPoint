import { model, Schema } from 'mongoose';
import { IReports } from '../interfaces';

const reportSchema = new Schema<IReports>(
  {
    description: {
      type: String,
      required: true,
    },
    proof: {
      type: [String],
      required: false,
    },
    postedBy: { type: Schema.Types.ObjectId, ref: 'User' },
  },
  { timestamps: true, versionKey: false }
);

export const ReportModel = model('Report', reportSchema);

import mongoose from "mongoose";

const hospitalHour = mongoose.Schema({
    hospitalName: {
        type: String,
        required: true,
    },
    workInHour: {
        type: Number,
        required: true,
    }
})
const doctorSchema = mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    salary: {
      type: String,
      required: true,
    },
    qualification: {
      type: String,
      required: true,
    },
    experienceInYear: {
      type: Number,
      default: 0,
    },
    workInHospitals: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Hospital",
    },
    totalWork: {
        type: [hospitalHour]
    }

  },
  { timestamps: true }
);

export const Doctor = mongoose.model("Doctor", doctorSchema)
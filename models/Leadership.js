import mongoose from "mongoose";

const fileSchema = new mongoose.Schema(
  {
    filename: {
      type: String,
      required: true,
    },

    originalname: {
      type: String,
      required: true,
    },

    mimetype: {
      type: String,
      required: true,
    },

    size: {
      type: Number,
      required: true,
    },

    path: {
      type: String,
      required: true,
    },
  },
  { _id: false }
);

const galleryImageSchema = new mongoose.Schema(
  {
    image: {
      type: String,
      required: true,
    },

    imageCaptionTitle: {
      type: String,
      required: true,
      trim: true,
    },

    imageCaptionSubtitle: {
      type: String,
      required: true,
      trim: true,
    },
  },
  { _id: false }
);

const credentialSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    pdfFile: {
  type: String,
  default: "",
},
  },
  { _id: false }
);

const leadershipSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      required: true,
      trim: true,
    },

    organizationName: {
      type: String,
      required: true,
      trim: true,
    },

    organizationLogo: {
      type: String,
      required: true,
    },

    role: {
      type: String,
      required: true,
      trim: true,
    },

    duration: {
      type: String,
      required: true,
      trim: true,
    },

    programsOrganized: {
      type: String,
      required: true,
      trim: true,
    },

    tags: [
      {
        type: String,
        trim: true,
      },
    ],

    galleryImages: {
      type: [galleryImageSchema],

      validate: {
        validator: function (value) {
          return value.length <= 7;
        },

        message: "Maximum 7 gallery images allowed",
      },
    },

    credentials: {
      type: [credentialSchema],

      validate: {
        validator: function (value) {
          return value.length <= 4;
        },

        message: "Maximum 4 credentials allowed",
      },
    },
  },
  {
    timestamps: true,
  }
);

const Leadership = mongoose.model(
  "Leadership",
  leadershipSchema
);

export default Leadership;
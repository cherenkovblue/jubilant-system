const { Schema, model } = require('mongoose');

const postSchema = new Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 160
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true
    },
    author: {
      type: String,
      required: true,
      trim: true,
      maxlength: 60
    },
    body: {
      type: String,
      required: true
    },
    tags: [
      {
        type: String,
        lowercase: true,
        trim: true
      }
    ],
    publishedAt: {
      type: Date
    }
  },
  {
    timestamps: true
  }
);

module.exports = model('Post', postSchema);

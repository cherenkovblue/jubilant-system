const slugify = require('slugify');

function createSlug(input) {
  return slugify(input, {
    lower: true,
    strict: true,
    trim: true
  });
}

module.exports = {
  createSlug
};

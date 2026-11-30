// Applies to every post in src/_posts. Publishes posts at /blog/<slug>/ (not
// /_posts/<slug>/) and sets the social share image / type from each post's
// own front matter.
module.exports = {
  eleventyComputed: {
    permalink: (data) => `/blog/${data.page.fileSlug}/`,
    ogImage: (data) => (data.image ? `https://yspcollective.com${data.image}` : undefined),
    ogType: () => 'article',
  },
};

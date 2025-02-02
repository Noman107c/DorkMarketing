export default {
  name: 'post',
  title: 'Post',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Title',
      type: 'string'
    },
    {
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: { source: 'title', maxLength: 96 }
    },
    {
      name: 'publishedAt',
      title: 'Published at',
      type: 'datetime'
    },
    {
      name: 'coverImage',
      title: 'Cover image',
      type: 'image',
      options: {
        hotspot: true // enables image cropping
      }
    },
    {
      name: 'postHeaderImage',
      title: 'Post Header image',
      type: 'image',
      options: {
        hotspot: true // enables image cropping
      }
    },
    {
      name: 'excerpt',
      title: 'Excerpt',
      type: 'text'
    },
    {
      name: 'body',
      title: 'Body',
      type: 'blockContent'  // Ensure you have defined blockContent in your schemas if you want rich text
    },
    {
      name: 'keywords',
      title: 'Keywords/Tags',
      type: 'array',
      of: [{ type: 'string' }]
    }
  ]
}

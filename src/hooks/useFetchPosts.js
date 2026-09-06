// hooks/useFetchPosts.js
import { useQuery } from '@tanstack/react-query';
import { client } from "../utils/contentful"
const formatDate = (dateString) => {
  if (!dateString) return '';
  try {
    const date = new Date(dateString);
    return date.toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  } catch {
    return '';
  }
};
export function useFetchPosts(page) {


  return useQuery({
    queryKey: ['posts', page],
    queryFn: async () => {
      const response = await client.getEntries({
        content_type: 'blogPost',
        'fields.category': page,
      });

      return response.items.map(item => ({
        id: item.sys.id,
        category: item.fields.category,
        title: item.fields.tittle,
        description: item.fields.blogDescription || '',
        authorName: item.fields.authorName,
        authorAvatar: item.fields.authorPic.fields.file.url,
        date: formatDate(item.fields.dateAndTime),
        readTime: item.fields.readingMinutes,
        image: item.fields.blogPic?.fields?.file?.url,
        page: item.fields.category,
      }));
    },
  });
}
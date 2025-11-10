import axios from 'axios'
import type {IRedditPost, IRedditResponse, IRedditAPIResponse, IRedditChild} from '@/types/types.ts'

const REDDIT_URL = 'https://www.reddit.com'

const redditApi = axios.create({
  baseURL: "/api",
})

export async function fetchRedditPosts(query: string, sort: string = 'new', after: string = '', limit: number = 10): Promise<IRedditResponse> {
  const endpoint = `/search.json?q=${query}&sort=${sort}&limit=${limit}&after=${after}`
  const response: IRedditAPIResponse = await redditApi.get(endpoint)

  const posts = response.data.data.children.map((item: IRedditChild) => {
    const post = item.data
    return {
      id: post.id,
      author: post.author,
      title: post.title,
      selftext: post.selftext,
      url: `${REDDIT_URL}${post.permalink}`,
      thumbnail: post.thumbnail?.startsWith('http') ? post.thumbnail : undefined,
      previewImage: post.preview?.images?.[0]?.source?.url,
    } as IRedditPost
  })

  return {
    posts,
    after: response.data.data.after,
  }
}

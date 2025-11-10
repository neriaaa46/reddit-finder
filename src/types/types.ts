export interface IOption {
  text: string;
  value: string | number
}

export interface IRedditPost {
  id: string
  author: string
  title: string
  selftext: string
  url: string
  thumbnail?: string
  previewImage?: string
}

export interface IRedditResponse {
  posts: IRedditPost[]
  after?: string
}

export interface IRedditChild {
  data: {
    id: string
    author: string
    title: string
    selftext: string
    permalink: string
    thumbnail?: string
    preview?: {
      images?: {
        source?: { url: string }
      }[]
    }
  }
}

export interface IRedditAPIResponse {
  data: {
    data: {
      children: IRedditChild[]
      after?: string
    }
  }
}

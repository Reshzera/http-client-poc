import axios from "axios"

import type { Post } from "../types"

export const BASE_URL = "https://jsonplaceholder.typicode.com"
export const POST_PATH = "/posts/1"
export const POST_URL = `${BASE_URL}${POST_PATH}`

export type HttpResult<T> = {
  data: T
  status: number
  headers: Record<string, string>
}

export async function getPostWithFetch(): Promise<HttpResult<Post>> {
  const response = await fetch(POST_URL)

  if (!response.ok) {
    throw new Error(`Fetch error: ${response.status} ${response.statusText}`)
  }

  const data = (await response.json()) as Post
  const headers = Object.fromEntries(response.headers.entries())

  return {
    data,
    status: response.status,
    headers,
  }
}

export async function getPostWithAxios(): Promise<HttpResult<Post>> {
  const response = await axios.get<Post>(POST_URL)
  const headers: Record<string, string> = {}

  for (const [key, value] of Object.entries(response.headers ?? {})) {
    if (typeof value === "string") {
      headers[key] = value
      continue
    }

    if (Array.isArray(value)) {
      headers[key] = value.join(", ")
    }
  }

  return {
    data: response.data,
    status: response.status,
    headers,
  }
}

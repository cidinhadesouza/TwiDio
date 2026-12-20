import { getCustomRepository } from 'typeorm'
import { Post } from '../entities/Post'
import { PostRepository } from '../repositories/PostRepository'

export class SavePostService {
    private postRepository: PostRepository

    constructor (postRepository: PostRepository = getCustomRepository(PostRepository)) {
      this.postRepository = postRepository
    }

    async execute (author: string, content: string): Promise<Post> {
      const post = new Post(author, content)
      const savedPost: Post = await this.postRepository.save(post)
      return savedPost
    }
}

import { Request, Response } from 'express'
import { SavePostService } from '../services/SavePostService'

export class SavePostController {
  async handle (request: Request, response: Response): Promise<Response> {
    const { author, content } = request.body

    if (!author || !content) {
      return response.status(400).json({ message: 'Author and content are required' })
    }

    const savePostService = new SavePostService()

    try {
      const post = await savePostService.execute(author, content)
      return response.status(201).json(post)
    } catch (error) {
      return response.status(500).json({ message: 'Error' })
    }
  }
}

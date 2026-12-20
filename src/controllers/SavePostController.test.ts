import { Post } from '../entities/Post'
import { getMockContentList } from '../__mocks__/mockContentList'
import { makeMockRequest } from '../__mocks__/mockRequest'
import { makeMockResponse } from '../__mocks__/mockResponse'
import { SavePostController } from './SavePostController'

let mockExecute = jest.fn()

jest.mock('../services/SavePostService', () => {
  return {
    SavePostService: jest.fn().mockImplementation(() => {
      return {
        execute: mockExecute
      }
    })
  }
}
)

describe('SavePostController', () => {
  const mockPost: Post = getMockContentList()[0]

  it('Should return status 201 and the saved post', async () => {
    mockExecute = jest.fn().mockResolvedValue(mockPost)

    const savePostController = new SavePostController()

    const request = makeMockRequest({
      body: { author: mockPost.author, content: mockPost.content }
    })
    const response = makeMockResponse()

    await savePostController.handle(request, response)

    expect(mockExecute).toBeCalled()
    expect(response.state.status).toBe(201)
    expect(response.state.json).toMatchObject(mockPost)
  })

  it('Should return status 400 when author or content is missing', async () => {
    const savePostController = new SavePostController()

    const request = makeMockRequest({ body: {} })
    const response = makeMockResponse()

    await savePostController.handle(request, response)

    expect(response.state.status).toBe(400)
    expect(response.state.json).toMatchObject({ message: 'Author and content are required' })
  })

  it('Should return status 500 when have error server', async () => {
    mockExecute = jest.fn().mockImplementation(() => {
      throw new Error()
    })

    const savePostController = new SavePostController()

    const request = makeMockRequest({
      body: { author: mockPost.author, content: mockPost.content }
    })
    const response = makeMockResponse()

    await savePostController.handle(request, response)

    expect(mockExecute).toBeCalled()
    expect(response.state.status).toBe(500)
    expect(response.state.json).toMatchObject({ message: 'Error' })
  })
})

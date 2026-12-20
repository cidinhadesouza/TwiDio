import mockConnection from '../__mocks__/mockConnection'
import { Post } from '../entities/Post'
import { getMockContentList } from '../__mocks__/mockContentList'
import { SavePostService } from './SavePostService'

jest.mock('../repositories/PostRepository')

const postRepositoryMock = require('../repositories/PostRepository')
const savePostService = new SavePostService(postRepositoryMock)

describe('SavePostService', () => {
  const mockPost: Post = getMockContentList()[0]

  beforeEach(async () => {
    await mockConnection.create()
    postRepositoryMock.save = jest.fn()
      .mockImplementation(() => Promise.resolve(mockPost))
  })

  afterEach(async () => {
    await mockConnection.close()
  })

  it('save a post', async () => {
    const post = await savePostService.execute(mockPost.author, mockPost.content)

    expect(postRepositoryMock.save).toHaveBeenCalled()
    expect(post).toMatchObject(mockPost)
  })
})

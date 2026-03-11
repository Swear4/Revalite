jest.mock('../models/Video');
jest.mock('../models/VideoProgress');
jest.mock('../models/Formation');
jest.mock('../middleware/uploadMiddleware');

const Video = require('../models/Video');
const VideoProgress = require('../models/VideoProgress');
const videoController = require('../controllers/videoController');
const mongoose = require('mongoose');

const mockRes = () => {
  const res = {};
  res.status = jest.fn().mockReturnValue(res);
  res.json = jest.fn().mockReturnValue(res);
  return res;
};

beforeEach(() => {
  jest.clearAllMocks();
});

describe('videoController.getVideo', () => {
  test('should return 404 when video not found by ID or legacyId', async () => {
    Video.findById.mockResolvedValue(null);
    Video.findOne.mockResolvedValue(null);

    const req = { params: { id: 'nonexistent' }, user: null, headers: {} };
    const res = mockRes();

    await videoController.getVideo(req, res);

    expect(res.status).toHaveBeenCalledWith(404);
    expect(res.json).toHaveBeenCalledWith({ message: 'Video not found' });
  });

  test('should return video for free content without auth', async () => {
    const fakeVideo = {
      _id: 'vid123',
      title: 'Test Video',
      type: 'free',
      premium: false,
      toObject: jest.fn().mockReturnValue({ _id: 'vid123', title: 'Test Video', type: 'free' }),
    };

    // The ID is a valid ObjectId format
    const validObjectId = new mongoose.Types.ObjectId().toString();
    Video.findById.mockResolvedValue(fakeVideo);

    const req = { params: { id: validObjectId }, user: null, headers: {} };
    const res = mockRes();

    await videoController.getVideo(req, res);

    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith(fakeVideo);
  });

  test('should deny access to premium video for non-premium user', async () => {
    const fakeVideo = {
      _id: 'vid456',
      title: 'Premium Video',
      type: 'premium_monthly',
      premium: true,
      toObject: jest.fn().mockReturnValue({
        _id: 'vid456',
        title: 'Premium Video',
        type: 'premium_monthly',
        premium: true,
      }),
    };

    const validObjectId = new mongoose.Types.ObjectId().toString();
    Video.findById.mockResolvedValue(fakeVideo);

    const req = {
      params: { id: validObjectId },
      user: { isPremiumSilver: false, isPremiumGold: false },
      headers: {},
    };
    const res = mockRes();

    await videoController.getVideo(req, res);

    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith(
      expect.objectContaining({
        accessDenied: true,
        isPremium: true,
      })
    );
  });

  test('should allow premium user to access premium video', async () => {
    const fakeVideo = {
      _id: 'vid456',
      title: 'Premium Video',
      type: 'premium_monthly',
      premium: true,
      formation_id: null,
      views: 5,
      save: jest.fn(),
      toObject: jest.fn().mockReturnValue({
        _id: 'vid456',
        title: 'Premium Video',
        type: 'premium_monthly',
      }),
    };

    const validObjectId = new mongoose.Types.ObjectId().toString();
    Video.findById.mockResolvedValue(fakeVideo);
    VideoProgress.findOne.mockResolvedValue(null);
    VideoProgress.prototype.save = jest.fn();

    const req = {
      params: { id: validObjectId },
      user: {
        _id: 'user123',
        isPremiumSilver: true,
        isPremiumGold: false,
        purchasedFormations: [],
      },
      headers: {},
    };
    const res = mockRes();

    await videoController.getVideo(req, res);

    expect(res.status).toHaveBeenCalledWith(200);
    // Should return the video, not an access denied response
    const responseData = res.json.mock.calls[0][0];
    expect(responseData.accessDenied).toBeUndefined();
  });

  test('should try legacyId lookup when ID is not a valid ObjectId', async () => {
    const fakeVideo = {
      _id: 'vid789',
      title: 'Legacy Video',
      type: 'free',
      premium: false,
      formation_id: null,
      toObject: jest.fn(),
    };

    Video.findById.mockResolvedValue(null);
    Video.findOne.mockResolvedValue(fakeVideo);

    const req = { params: { id: 'legacy-slug-id' }, user: null, headers: {} };
    const res = mockRes();

    await videoController.getVideo(req, res);

    expect(Video.findOne).toHaveBeenCalledWith({ legacyId: 'legacy-slug-id' });
    expect(res.status).toHaveBeenCalledWith(200);
  });
});

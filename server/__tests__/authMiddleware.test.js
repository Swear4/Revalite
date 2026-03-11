const jwt = require('jsonwebtoken');

// Mock dependencies before requiring the middleware
jest.mock('../models/User');
const User = require('../models/User');
const { protect, optionalAuth, adminOnly } = require('../middleware/authMiddleware');

process.env.JWT_SECRET = 'test-secret-key';

const mockRes = () => {
  const res = {};
  res.status = jest.fn().mockReturnValue(res);
  res.json = jest.fn().mockReturnValue(res);
  return res;
};

const mockNext = jest.fn();

beforeEach(() => {
  jest.clearAllMocks();
});

describe('protect middleware', () => {
  test('should reject request with no authorization header', async () => {
    const req = { headers: {} };
    const res = mockRes();

    await protect(req, res, mockNext);

    expect(res.status).toHaveBeenCalledWith(401);
    expect(res.json).toHaveBeenCalledWith({ message: 'Accès refusé, token manquant' });
    expect(mockNext).not.toHaveBeenCalled();
  });

  test('should reject request with invalid token', async () => {
    const req = {
      headers: { authorization: 'Bearer invalid-token' }
    };
    const res = mockRes();

    await protect(req, res, mockNext);

    expect(res.status).toHaveBeenCalledWith(401);
    expect(res.json).toHaveBeenCalledWith({ message: 'Token invalide' });
    expect(mockNext).not.toHaveBeenCalled();
  });

  test('should authenticate user with valid token', async () => {
    const fakeUser = { _id: '123', username: 'testuser', email: 'test@test.com' };
    const token = jwt.sign({ id: '123' }, process.env.JWT_SECRET);

    User.findById.mockReturnValue({
      select: jest.fn().mockResolvedValue(fakeUser)
    });

    const req = {
      headers: { authorization: `Bearer ${token}` }
    };
    const res = mockRes();

    await protect(req, res, mockNext);

    expect(req.user).toEqual(fakeUser);
    expect(mockNext).toHaveBeenCalled();
  });

  test('should reject request with non-Bearer authorization', async () => {
    const req = {
      headers: { authorization: 'Basic some-credentials' }
    };
    const res = mockRes();

    await protect(req, res, mockNext);

    expect(res.status).toHaveBeenCalledWith(401);
    expect(mockNext).not.toHaveBeenCalled();
  });
});

describe('optionalAuth middleware', () => {
  test('should continue without user when no token provided', async () => {
    const req = { headers: {} };
    const res = mockRes();

    await optionalAuth(req, res, mockNext);

    expect(mockNext).toHaveBeenCalled();
    expect(req.user).toBeUndefined();
  });

  test('should set user when valid token provided', async () => {
    const fakeUser = { _id: '123', username: 'testuser' };
    const token = jwt.sign({ id: '123' }, process.env.JWT_SECRET);

    User.findById.mockReturnValue({
      select: jest.fn().mockResolvedValue(fakeUser)
    });

    const req = {
      headers: { authorization: `Bearer ${token}` }
    };
    const res = mockRes();

    await optionalAuth(req, res, mockNext);

    expect(req.user).toEqual(fakeUser);
    expect(mockNext).toHaveBeenCalled();
  });

  test('should continue with null user on invalid token', async () => {
    const req = {
      headers: { authorization: 'Bearer bad-token' }
    };
    const res = mockRes();

    await optionalAuth(req, res, mockNext);

    expect(req.user).toBeNull();
    expect(mockNext).toHaveBeenCalled();
  });
});

describe('adminOnly middleware', () => {
  test('should allow admin users', () => {
    const req = { user: { role: 'admin' } };
    const res = mockRes();

    adminOnly(req, res, mockNext);

    expect(mockNext).toHaveBeenCalled();
  });

  test('should allow super_admin users', () => {
    const req = { user: { role: 'super_admin' } };
    const res = mockRes();

    adminOnly(req, res, mockNext);

    expect(mockNext).toHaveBeenCalled();
  });

  test('should reject regular users', () => {
    const req = { user: { role: 'user' } };
    const res = mockRes();

    adminOnly(req, res, mockNext);

    expect(res.status).toHaveBeenCalledWith(403);
    expect(res.json).toHaveBeenCalledWith({
      message: 'Accès refusé. Privilèges administrateur requis.'
    });
    expect(mockNext).not.toHaveBeenCalled();
  });

  test('should reject when no user is present', () => {
    const req = { user: null };
    const res = mockRes();

    adminOnly(req, res, mockNext);

    expect(res.status).toHaveBeenCalledWith(403);
    expect(mockNext).not.toHaveBeenCalled();
  });
});

jest.mock('../models/User');
jest.mock('../utils/emailService');

const User = require('../models/User');
const { sendPasswordResetEmail, sendPasswordChangeConfirmation } = require('../utils/emailService');
const authController = require('../controllers/authController');

process.env.JWT_SECRET = 'test-secret-key';

const mockRes = () => {
  const res = {};
  res.status = jest.fn().mockReturnValue(res);
  res.json = jest.fn().mockReturnValue(res);
  return res;
};

beforeEach(() => {
  jest.clearAllMocks();
});

describe('authController.login', () => {
  test('should return user data and token on valid credentials', async () => {
    const fakeUser = {
      _id: 'user123',
      username: 'testuser',
      email: 'test@example.com',
      isPremiumSilver: false,
      isPremiumGold: false,
      role: 'user',
      matchPassword: jest.fn().mockResolvedValue(true),
    };

    User.findOne.mockResolvedValue(fakeUser);

    const req = { body: { email: 'test@example.com', password: 'password123' } };
    const res = mockRes();

    await authController.login(req, res);

    expect(User.findOne).toHaveBeenCalledWith({ email: 'test@example.com' });
    expect(fakeUser.matchPassword).toHaveBeenCalledWith('password123');
    expect(res.json).toHaveBeenCalledWith(
      expect.objectContaining({
        _id: 'user123',
        username: 'testuser',
        email: 'test@example.com',
        token: expect.any(String),
      })
    );
  });

  test('should return 401 for invalid password', async () => {
    const fakeUser = {
      matchPassword: jest.fn().mockResolvedValue(false),
    };
    User.findOne.mockResolvedValue(fakeUser);

    const req = { body: { email: 'test@example.com', password: 'wrong' } };
    const res = mockRes();

    await authController.login(req, res);

    expect(res.status).toHaveBeenCalledWith(401);
    expect(res.json).toHaveBeenCalledWith({ message: 'Invalid email or password' });
  });

  test('should return 401 for non-existent user', async () => {
    User.findOne.mockResolvedValue(null);

    const req = { body: { email: 'ghost@example.com', password: 'pass' } };
    const res = mockRes();

    await authController.login(req, res);

    expect(res.status).toHaveBeenCalledWith(401);
  });

  test('should return 500 on database error', async () => {
    User.findOne.mockRejectedValue(new Error('DB connection failed'));

    const req = { body: { email: 'test@example.com', password: 'pass' } };
    const res = mockRes();

    await authController.login(req, res);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.json).toHaveBeenCalledWith({ message: 'DB connection failed' });
  });
});

describe('authController.register', () => {
  test('should create user and return data with token', async () => {
    User.findOne.mockResolvedValue(null);
    User.create.mockResolvedValue({
      _id: 'new123',
      username: 'newuser',
      email: 'new@example.com',
      isPremiumSilver: false,
      isPremiumGold: false,
      role: 'user',
    });

    const req = {
      body: { username: 'newuser', email: 'new@example.com', password: 'pass123' }
    };
    const res = mockRes();

    await authController.register(req, res);

    expect(res.status).toHaveBeenCalledWith(201);
    expect(res.json).toHaveBeenCalledWith(
      expect.objectContaining({
        _id: 'new123',
        username: 'newuser',
        token: expect.any(String),
      })
    );
  });

  test('should return 400 if user already exists', async () => {
    User.findOne.mockResolvedValue({ _id: 'existing' });

    const req = {
      body: { username: 'existing', email: 'exists@example.com', password: 'pass' }
    };
    const res = mockRes();

    await authController.register(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.json).toHaveBeenCalledWith({ message: 'User already exists' });
  });
});

describe('authController.getProfile', () => {
  test('should return user profile data', async () => {
    const fakeUser = {
      _id: 'user123',
      username: 'testuser',
      email: 'test@example.com',
      isPremiumSilver: true,
      isPremiumGold: false,
      role: 'user',
      subscriptionType: 'premium_silver_monthly',
      purchasedFormations: [],
      settings: {},
      lastLogin: null,
      createdAt: new Date('2025-01-01'),
    };

    User.findById.mockReturnValue({
      select: jest.fn().mockResolvedValue(fakeUser)
    });

    const req = { user: { _id: 'user123' } };
    const res = mockRes();

    await authController.getProfile(req, res);

    expect(res.json).toHaveBeenCalledWith(
      expect.objectContaining({
        _id: 'user123',
        username: 'testuser',
        isPremiumSilver: true,
      })
    );
  });

  test('should return 404 if user not found', async () => {
    User.findById.mockReturnValue({
      select: jest.fn().mockResolvedValue(null)
    });

    const req = { user: { _id: 'ghost' } };
    const res = mockRes();

    await authController.getProfile(req, res);

    expect(res.status).toHaveBeenCalledWith(404);
    expect(res.json).toHaveBeenCalledWith({ message: 'User not found' });
  });
});

describe('authController.resetPassword', () => {
  test('should reject password shorter than 6 characters', async () => {
    const req = { body: { token: 'some-token', password: '123' } };
    const res = mockRes();

    await authController.resetPassword(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.json).toHaveBeenCalledWith({
      message: 'Le mot de passe doit contenir au moins 6 caractères.'
    });
  });

  test('should reject invalid or expired token', async () => {
    User.findOne.mockResolvedValue(null);

    const req = { body: { token: 'expired-token', password: 'newpassword123' } };
    const res = mockRes();

    await authController.resetPassword(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.json).toHaveBeenCalledWith({ message: 'Token invalide ou expiré.' });
  });
});

const express = require('express')
const router = express.Router()
const jwt = require('jsonwebtoken')
const speakeasy = require('speakeasy')
const QRCode = require('qrcode')
const { body, validationResult } = require('express-validator')
const User = require('../models/User')
const { protect } = require('../middleware/auth')
const logger = require('../utils/logger')

// Generate JWT Token
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET || 'metrosphere_secret_key', {
    expiresIn: process.env.JWT_EXPIRE || '15m',
  })
}

const generateRefreshToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_REFRESH_SECRET || 'metrosphere_refresh_secret', {
    expiresIn: process.env.JWT_REFRESH_EXPIRE || '7d',
  })
}

// @route   POST /api/auth/register
// @desc    Register new user
// @access  Public
router.post('/register', [
  body('name').trim().isLength({ min: 2 }).withMessage('Name must be at least 2 characters'),
  body('email').isEmail().normalizeEmail().withMessage('Please provide a valid email'),
  body('password').isLength({ min: 8 }).withMessage('Password must be at least 8 characters'),
], async (req, res) => {
  try {
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() })
    }

    const { name, email, password, department, phone } = req.body

    // Check if user exists
    const userExists = await User.findOne({ email })
    if (userExists) {
      return res.status(400).json({ success: false, message: 'User already exists' })
    }

    // Create user
    const user = await User.create({
      name,
      email,
      password,
      department: department || 'general',
      phone,
      role: 'user',
    })

    const token = generateToken(user._id)
    const refreshToken = generateRefreshToken(user._id)

    // Save refresh token
    user.refreshTokens.push({
      token: refreshToken,
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    })
    await user.save()

    logger.info(`New user registered: ${email}`)

    res.status(201).json({
      success: true,
      token,
      refreshToken,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        department: user.department,
      },
    })
  } catch (error) {
    logger.error('Registration error:', error)
    res.status(500).json({ success: false, message: 'Server error during registration' })
  }
})

// @route   POST /api/auth/login
// @desc    Login user
// @access  Public
router.post('/login', [
  body('email').isEmail().normalizeEmail(),
  body('password').exists(),
], async (req, res) => {
  try {
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() })
    }

    const { email, password, otp } = req.body

    // Check for user
    const user = await User.findOne({ email }).select('+password')
    if (!user) {
      return res.status(401).json({ success: false, message: 'Invalid credentials' })
    }

    // Check if account is locked
    if (user.isLocked()) {
      return res.status(423).json({
        success: false,
        message: 'Account is temporarily locked due to too many failed attempts. Try again later.',
      })
    }

    // Check password
    const isMatch = await user.comparePassword(password)
    if (!isMatch) {
      await user.incrementLoginAttempts()
      return res.status(401).json({ success: false, message: 'Invalid credentials' })
    }

    // Check 2FA if enabled
    if (user.twoFactorEnabled) {
      if (!otp) {
        return res.status(401).json({
          success: false,
          requiresOTP: true,
          message: '2FA required. Please provide OTP code.',
        })
      }

      const verified = speakeasy.totp.verify({
        secret: user.twoFactorSecret,
        encoding: 'base32',
        token: otp,
        window: 2,
      })

      if (!verified) {
        return res.status(401).json({ success: false, message: 'Invalid OTP code' })
      }
    }

    // Reset login attempts
    user.loginAttempts = 0
    user.lockUntil = undefined
    user.lastLogin = new Date()

    const token = generateToken(user._id)
    const refreshToken = generateRefreshToken(user._id)

    user.refreshTokens.push({
      token: refreshToken,
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    })

    await user.save()

    logger.info(`User logged in: ${email}`)

    res.json({
      success: true,
      token,
      refreshToken,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        department: user.department,
        permissions: user.permissions,
        lastLogin: user.lastLogin,
        twoFactorEnabled: user.twoFactorEnabled,
      },
    })
  } catch (error) {
    logger.error('Login error:', error)
    res.status(500).json({ success: false, message: 'Server error during login' })
  }
})

// @route   GET /api/auth/verify
// @desc    Verify token
// @access  Private
router.get('/verify', protect, async (req, res) => {
  try {
    const user = await User.findById(req.user.id)
    res.json({
      success: true,
      valid: true,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        department: user.department,
        permissions: user.permissions,
      },
    })
  } catch (error) {
    res.status(401).json({ success: false, valid: false, message: 'Invalid token' })
  }
})

// @route   POST /api/auth/refresh
// @desc    Refresh access token
// @access  Public
router.post('/refresh', async (req, res) => {
  try {
    const { refreshToken } = req.body

    if (!refreshToken) {
      return res.status(401).json({ success: false, message: 'No refresh token provided' })
    }

    const decoded = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET || 'metrosphere_refresh_secret')
    const user = await User.findById(decoded.id)

    if (!user) {
      return res.status(401).json({ success: false, message: 'Invalid refresh token' })
    }

    // Check if refresh token exists in user's tokens
    const tokenExists = user.refreshTokens.some(t => t.token === refreshToken)
    if (!tokenExists) {
      return res.status(401).json({ success: false, message: 'Refresh token revoked' })
    }

    const newToken = generateToken(user._id)
    const newRefreshToken = generateRefreshToken(user._id)

    // Remove old refresh token and add new one
    user.refreshTokens = user.refreshTokens.filter(t => t.token !== refreshToken)
    user.refreshTokens.push({
      token: newRefreshToken,
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    })
    await user.save()

    res.json({
      success: true,
      token: newToken,
      refreshToken: newRefreshToken,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    })
  } catch (error) {
    res.status(401).json({ success: false, message: 'Invalid refresh token' })
  }
})

// @route   POST /api/auth/2fa/enable
// @desc    Enable 2FA
// @access  Private
router.post('/2fa/enable', protect, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('+twoFactorSecret')

    const secret = speakeasy.generateSecret({
      name: `MetroSphere:${user.email}`,
      length: 32,
    })

    user.twoFactorSecret = secret.base32
    await user.save()

    const qrCodeUrl = await QRCode.toDataURL(secret.otpauth_url)

    res.json({
      success: true,
      secret: secret.base32,
      qrCode: qrCodeUrl,
    })
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error enabling 2FA' })
  }
})

// @route   POST /api/auth/2fa/verify
// @desc    Verify and activate 2FA
// @access  Private
router.post('/2fa/verify', protect, async (req, res) => {
  try {
    const { code } = req.body
    const user = await User.findById(req.user.id).select('+twoFactorSecret')

    const verified = speakeasy.totp.verify({
      secret: user.twoFactorSecret,
      encoding: 'base32',
      token: code,
      window: 2,
    })

    if (verified) {
      user.twoFactorEnabled = true
      await user.save()
      res.json({ success: true, message: '2FA enabled successfully' })
    } else {
      res.status(400).json({ success: false, message: 'Invalid verification code' })
    }
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error verifying 2FA' })
  }
})

// @route   PUT /api/auth/profile
// @desc    Update profile
// @access  Private
router.put('/profile', protect, async (req, res) => {
  try {
    const { name, email, avatar } = req.body
    const user = await User.findByIdAndUpdate(
      req.user.id,
      { name, email, avatar },
      { new: true, runValidators: true }
    )

    res.json({
      success: true,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        avatar: user.avatar,
      },
    })
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error updating profile' })
  }
})

// @route   PUT /api/auth/change-password
// @desc    Change password
// @access  Private
router.put('/change-password', protect, async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body
    const user = await User.findById(req.user.id).select('+password')

    const isMatch = await user.comparePassword(currentPassword)
    if (!isMatch) {
      return res.status(400).json({ success: false, message: 'Current password is incorrect' })
    }

    user.password = newPassword
    await user.save()

    res.json({ success: true, message: 'Password updated successfully' })
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error changing password' })
  }
})

module.exports = router

import jwt from 'jsonwebtoken';

export function signToken(user) {
  return jwt.sign(
    { id: user._id || user.id, email: user.email, role: user.role || 'user' },
    process.env.JWT_SECRET || 'rootverse',
    { expiresIn: '7d' }
  );
}

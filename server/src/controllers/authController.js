import bcrypt from 'bcryptjs';
import { User } from '../models/User.js';
import { signToken } from '../utils/jwt.js';

const users = new Map([
  ['admin@rootverse.dev', { id: 'admin-1', name: 'Root Admin', email: 'admin@rootverse.dev', password: bcrypt.hashSync('admin123', 10), role: 'admin', favorites: [] }],
  ['user@rootverse.dev', { id: 'user-1', name: 'Dev Explorer', email: 'user@rootverse.dev', password: bcrypt.hashSync('user123', 10), role: 'user', favorites: ['docker', 'grafana'] }]
]);

function safeUser(user) {
  return {
    id: user.id || user._id,
    name: user.name,
    email: user.email,
    role: user.role,
    favorites: user.favorites || []
  };
}

export async function register(req, res) {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ message: 'Name, email, and password are required' });
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const user = new User({ name, email, password: hashedPassword, role: 'user' });
  await user.save().catch(() => null);

  return res.status(201).json({ user: safeUser(user), token: signToken(user) });
}

export async function login(req, res) {
  const { email, password } = req.body;
  const user = users.get(email);

  if (!user) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }

  const isValid = await bcrypt.compare(password, user.password);
  if (!isValid) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }

  return res.json({ user: safeUser(user), token: signToken(user) });
}

export function me(req, res) {
  return res.json({ user: req.user });
}

// server/usersManager.js - Persistent User Account & Profile Manager
// Handles User Registration, Login, Session Management, and Linked Accounts (Google & GitHub)

import fs from 'fs-extra';
import path from 'path';
import { fileURLToPath } from 'url';
import { hashPassword, verifyPassword } from './auth.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const USERS_FILE = path.join(__dirname, 'data', 'users.json');

// Ensure users directory and data file exist
fs.ensureDirSync(path.dirname(USERS_FILE));

function getDefaultUsers() {
  const now = new Date().toISOString();
  return [
    {
      id: 'usr_rohan_developer',
      name: 'Rohan Verma',
      email: 'rohan.verma@gmail.com',
      avatar: 'https://api.dicebear.com/7.x/initials/svg?seed=Rohan%20Verma&backgroundColor=4285F4',
      provider: 'google',
      google: {
        email: 'rohan.verma@gmail.com',
        name: 'Rohan Verma',
        verified: true,
        linkedAt: now,
      },
      github: {
        username: 'rohan-developer',
        name: 'rohan-developer',
        avatar: 'https://avatars.githubusercontent.com/u/106337677?v=4',
        verified: true,
        linkedAt: now,
      },
      role: 'developer',
      createdAt: now,
      lastLoginAt: now,
    }
  ];
}

let cachedUsers = null;

export function loadUsers() {
  if (cachedUsers) return cachedUsers;
  try {
    if (fs.existsSync(USERS_FILE)) {
      const data = fs.readJsonSync(USERS_FILE);
      if (Array.isArray(data)) {
        cachedUsers = data;
        return cachedUsers;
      }
    }
  } catch (err) {
    console.warn('[UsersManager] Failed to read users.json, creating initial user:', err.message);
  }
  cachedUsers = getDefaultUsers();
  saveUsers(cachedUsers);
  return cachedUsers;
}

export function saveUsers(usersList) {
  try {
    fs.ensureDirSync(path.dirname(USERS_FILE));
    fs.writeJsonSync(USERS_FILE, usersList, { spaces: 2 });
    cachedUsers = usersList;
  } catch (err) {
    console.error('[UsersManager] Failed to persist users:', err.message);
  }
}

export function findUserById(userId) {
  if (!userId) return null;
  const users = loadUsers();
  return users.find(u => u.id === userId) || null;
}

export function findUserByEmail(email) {
  if (!email) return null;
  const users = loadUsers();
  const cleanEmail = email.trim().toLowerCase();
  return users.find(u => u.email && u.email.toLowerCase() === cleanEmail) || null;
}

export function createOrUpdateUser({ id, name, email, avatar, provider = 'email', google = null, github = null }) {
  const users = loadUsers();
  const now = new Date().toISOString();
  const cleanEmail = email ? email.trim().toLowerCase() : null;

  // Find existing by ID or Email
  let userIndex = -1;
  if (id) {
    userIndex = users.findIndex(u => u.id === id);
  }
  if (userIndex === -1 && cleanEmail) {
    userIndex = users.findIndex(u => u.email && u.email.toLowerCase() === cleanEmail);
  }

  if (userIndex >= 0) {
    // Update existing user
    const existing = users[userIndex];
    const updated = {
      ...existing,
      name: name || existing.name,
      avatar: avatar || existing.avatar,
      lastLoginAt: now,
      provider: provider || existing.provider,
      google: google ? { ...existing.google, ...google, linkedAt: now } : existing.google,
      github: github ? { ...existing.github, ...github, linkedAt: now } : existing.github,
    };
    users[userIndex] = updated;
    saveUsers(users);
    return updated;
  }

  // Create new user
  const newUserId = id || `usr_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`;
  const cleanName = name || (cleanEmail ? cleanEmail.split('@')[0] : 'Veyqora User');
  const userAvatar = avatar || `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(cleanName)}&backgroundColor=4F46E5`;

  const newUser = {
    id: newUserId,
    name: cleanName,
    email: cleanEmail || `${newUserId}@user.veyqora.io`,
    avatar: userAvatar,
    provider,
    google: google ? { ...google, linkedAt: now } : null,
    github: github ? { ...github, linkedAt: now } : null,
    role: 'creator',
    createdAt: now,
    lastLoginAt: now,
  };

  users.push(newUser);
  saveUsers(users);
  return newUser;
}

export function linkProviderToUser(userId, providerName, providerData) {
  const users = loadUsers();
  const userIndex = users.findIndex(u => u.id === userId);
  if (userIndex === -1) return null;

  const now = new Date().toISOString();
  users[userIndex][providerName] = { ...providerData, linkedAt: now };
  if (providerData.avatar && !users[userIndex].avatar) {
    users[userIndex].avatar = providerData.avatar;
  }
  saveUsers(users);
  return users[userIndex];
}

export function sanitizeUser(user) {
  if (!user) return null;
  const { passwordHash, ...safe } = user;
  return safe;
}

export function registerWithPassword({ name, email, password }) {
  const cleanEmail = (email || '').trim().toLowerCase();
  if (!cleanEmail || !cleanEmail.includes('@')) {
    const err = new Error('Please enter a valid email address.');
    err.statusCode = 400;
    throw err;
  }
  if (!password || password.length < 6) {
    const err = new Error('Password must be at least 6 characters.');
    err.statusCode = 400;
    throw err;
  }

  const users = loadUsers();
  const existing = users.find(u => u.email && u.email.toLowerCase() === cleanEmail);
  if (existing && existing.passwordHash) {
    const err = new Error('An account with this email already exists. Please sign in.');
    err.statusCode = 409;
    throw err;
  }

  const now = new Date().toISOString();
  const cleanName = (name || cleanEmail.split('@')[0]).trim();
  const pwHash = hashPassword(password);

  if (existing) {
    existing.passwordHash = pwHash;
    existing.name = cleanName || existing.name;
    existing.lastLoginAt = now;
    saveUsers(users);
    return sanitizeUser(existing);
  }

  const newUser = {
    id: `usr_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
    name: cleanName,
    email: cleanEmail,
    passwordHash: pwHash,
    avatar: `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(cleanName)}&backgroundColor=4F46E5`,
    provider: 'email',
    google: null,
    github: null,
    role: 'creator',
    createdAt: now,
    lastLoginAt: now,
  };
  users.push(newUser);
  saveUsers(users);
  return sanitizeUser(newUser);
}

export function authenticateWithPassword({ email, password }) {
  const cleanEmail = (email || '').trim().toLowerCase();
  const users = loadUsers();
  const user = users.find(u => u.email && u.email.toLowerCase() === cleanEmail);
  if (!user || !user.passwordHash || !verifyPassword(password, user.passwordHash)) {
    const err = new Error('Invalid email or password.');
    err.statusCode = 401;
    throw err;
  }
  user.lastLoginAt = new Date().toISOString();
  saveUsers(users);
  return sanitizeUser(user);
}

export function unlinkProviderFromUser(userId, providerName) {
  const users = loadUsers();
  const userIndex = users.findIndex(u => u.id === userId);
  if (userIndex === -1) return null;

  users[userIndex][providerName] = null;
  saveUsers(users);
  return users[userIndex];
}

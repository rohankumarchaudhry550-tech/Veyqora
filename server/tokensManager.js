// server/tokensManager.js - Comprehensive Persistent Token Economy Manager
// Manages 5-Day Free Trial (100 free tokens/day with 24-hr auto-refill),
// dynamic task-based deductions, top-ups (₹49 -> 300 to ₹799 -> 10,000),
// and ₹799/month Pro subscription (10,000 tokens) with multi-user isolation.

import fs from 'fs-extra';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const VAULT_FILE = path.join(__dirname, 'data', 'token_vault.json');
const ONE_DAY_MS = 24 * 60 * 60 * 1000;

export const TASK_COSTS = {
  quickEdit: 5,            // Quick prompt tweaks / single item additions
  standardSynthesis: 10,   // Standard app creation
  complexSynthesis: 15,    // Deep multi-screen autonomous app generation
  imageGeneration: 8,      // 4K Photorealistic product or hero imagery
  qaAudit: 12,             // Comprehensive 4-agent code audit & tests
  githubPush: 15,          // Direct GitHub repository creation & file push
  buildApk: 25,            // Resource-heavy headless Gradle Android APK compilation
  zipExport: 5,            // Multi-page Flutter + Express project ZIP packaging
};

export const TOP_UP_PACKS = [
  { id: 'topup_49', price: 49, tokens: 300, name: 'Starter Boost', badge: 'Entry Pack', popular: false },
  { id: 'topup_99', price: 99, tokens: 750, name: 'Creator Pack', badge: '2.5x Value', popular: false },
  { id: 'topup_199', price: 199, tokens: 1800, name: 'Pro Builder Pack', badge: 'Great Value', popular: true },
  { id: 'topup_399', price: 399, tokens: 4500, name: 'Studio Power Pack', badge: 'Power User', popular: false },
  { id: 'topup_799', price: 799, tokens: 10000, name: 'Ultimate 10K Pack', badge: 'Best Value', popular: true },
];

export const PRO_SUBSCRIPTION = {
  id: 'sub_pro_799',
  price: 799,
  currency: 'INR',
  tokens: 10000,
  period: 'month',
  name: 'Pro Builder Subscription',
  features: [
    '10,000 High-Speed Inference Tokens per month',
    'Priority Cloud Gradle Android 15 APK builds',
    'Unlimited 1-Click GitHub Repository Syncs',
    'All 18 Interactive Device Viewport Simulators',
    'Clean Light Material 3 + Node.js Backend Code Export',
    'Commercial Production License'
  ]
};

function createNewUserState(userId = 'default') {
  const now = Date.now();
  return {
    userId,
    tokens: 100,
    maxTokens: 100,
    tier: 'free', // 'free' | 'pro' | 'topup'
    startDate: now,
    lastRefillTime: now,
    currentDay: 1,
    totalFreeDays: 5,
    isTrialExpired: false,
    history: [
      {
        id: `tx_${now}`,
        timestamp: now,
        type: 'initial_grant',
        amount: 100,
        balanceAfter: 100,
        description: 'Welcome to Veyqora: Day 1/5 Free 100 Tokens Granted'
      }
    ]
  };
}

let cachedVault = null;

function loadVault() {
  if (cachedVault) return cachedVault;
  try {
    if (fs.existsSync(VAULT_FILE)) {
      const data = fs.readJsonSync(VAULT_FILE);
      if (typeof data === 'object' && data !== null) {
        cachedVault = data;
        if (!cachedVault.users) {
          cachedVault.users = {};
        }
        // If legacy root state exists, ensure 'default' user has it
        if (typeof cachedVault.tokens === 'number' && !cachedVault.users['default']) {
          cachedVault.users['default'] = {
            userId: 'default',
            tokens: cachedVault.tokens,
            maxTokens: cachedVault.maxTokens || 100,
            tier: cachedVault.tier || 'free',
            startDate: cachedVault.startDate || Date.now(),
            lastRefillTime: cachedVault.lastRefillTime || Date.now(),
            currentDay: cachedVault.currentDay || 1,
            totalFreeDays: cachedVault.totalFreeDays || 5,
            isTrialExpired: !!cachedVault.isTrialExpired,
            history: cachedVault.history || []
          };
        }
        return cachedVault;
      }
    }
  } catch (err) {
    console.warn('[TokensManager] Could not read token_vault.json, initializing fresh vault:', err.message);
  }

  const defaultUser = createNewUserState('default');
  cachedVault = {
    ...defaultUser,
    users: {
      default: defaultUser
    }
  };
  saveVault();
  return cachedVault;
}

function saveVault() {
  if (!cachedVault) return;
  try {
    fs.ensureDirSync(path.dirname(VAULT_FILE));
    fs.writeJsonSync(VAULT_FILE, cachedVault, { spaces: 2 });
  } catch (err) {
    console.error('[TokensManager] Failed to save token vault:', err.message);
  }
}

function getUserState(userId = 'default') {
  const vault = loadVault();
  const safeId = userId || 'default';
  if (!vault.users) vault.users = {};
  if (!vault.users[safeId]) {
    vault.users[safeId] = createNewUserState(safeId);
    saveVault();
  }
  return vault.users[safeId];
}

/**
 * Checks and automatically applies 24-hour daily free refill if eligible.
 */
function checkAndApplyAutoRefill(state) {
  const now = Date.now();
  const timeSinceLastRefill = now - state.lastRefillTime;

  if (state.tier === 'free') {
    if (timeSinceLastRefill >= ONE_DAY_MS) {
      const daysPassed = Math.floor(timeSinceLastRefill / ONE_DAY_MS);
      const newDay = state.currentDay + daysPassed;

      if (newDay <= state.totalFreeDays) {
        state.currentDay = newDay;
        state.tokens = 100;
        state.maxTokens = 100;
        state.lastRefillTime = now;
        state.isTrialExpired = false;
        state.history.unshift({
          id: `tx_${now}_autorefill`,
          timestamp: now,
          type: 'auto_refill',
          amount: 100,
          balanceAfter: 100,
          description: `24-Hour Auto-Refill: 100 Free Tokens Granted (Day ${newDay}/${state.totalFreeDays})`
        });
      } else {
        state.currentDay = state.totalFreeDays;
        state.isTrialExpired = true;
      }
      saveVault();
    }
  }
}

/**
 * Returns current token balance and status for a user
 */
export function getTokenBalance(userId = 'default') {
  const state = getUserState(userId);
  checkAndApplyAutoRefill(state);

  const now = Date.now();
  const timeSinceLastRefill = now - state.lastRefillTime;
  const timeUntilNextRefillMs = Math.max(0, ONE_DAY_MS - timeSinceLastRefill);

  return {
    success: true,
    userId: state.userId,
    tokens: state.tokens,
    maxTokens: state.maxTokens,
    tier: state.tier,
    currentDay: state.currentDay,
    totalFreeDays: state.totalFreeDays,
    isTrialExpired: state.isTrialExpired,
    lastRefillTime: state.lastRefillTime,
    nextRefillTime: state.lastRefillTime + ONE_DAY_MS,
    timeUntilNextRefillMs,
    taskCosts: TASK_COSTS,
    topUpPacks: TOP_UP_PACKS,
    subscription: PRO_SUBSCRIPTION,
    history: (state.history || []).slice(0, 20)
  };
}

/**
 * Consumes tokens for a specific task.
 */
export function consumeTokens(amountOrTask, taskName = 'Task Execution', details = '', userId = 'default') {
  const state = getUserState(userId);
  checkAndApplyAutoRefill(state);

  let cost = 10;
  if (typeof amountOrTask === 'number') {
    cost = amountOrTask;
  } else if (typeof amountOrTask === 'string' && TASK_COSTS[amountOrTask]) {
    cost = TASK_COSTS[amountOrTask];
    taskName = amountOrTask;
  }

  if (state.tokens < cost) {
    const err = new Error(
      `Insufficient tokens. Required ${cost} tokens, but you have ${state.tokens} remaining. Upgrade to Pro (10,000 tokens for ₹799) or add a Top-Up pack to continue.`
    );
    err.statusCode = 402;
    err.tokens = state.tokens;
    err.required = cost;
    err.isExhausted = state.tokens === 0;
    throw err;
  }

  state.tokens = Math.max(0, state.tokens - cost);

  const now = Date.now();
  state.history.unshift({
    id: `tx_${now}`,
    timestamp: now,
    type: 'deduction',
    amount: cost,
    balanceAfter: state.tokens,
    description: `Used ${cost} tokens for ${taskName}${details ? ` (${details})` : ''}`
  });

  saveVault();

  return {
    success: true,
    consumed: cost,
    remaining: state.tokens,
    taskName,
    isExhausted: state.tokens === 0
  };
}

/**
 * Refills free 100 tokens if 24 hours have passed, or returns remaining cooldown time.
 */
export function refillTokens(force = false, userId = 'default') {
  const state = getUserState(userId);
  const now = Date.now();
  const timeSinceLast = now - state.lastRefillTime;

  if (!force && state.tier === 'free' && timeSinceLast < ONE_DAY_MS) {
    const hoursLeft = Math.ceil((ONE_DAY_MS - timeSinceLast) / (1000 * 60 * 60));
    return {
      success: false,
      error: `Daily 100 free tokens auto-refill is available after 24 hours. Next refill in ~${hoursLeft} hours (Day ${state.currentDay} of 5).`,
      tokens: state.tokens,
      timeUntilNextRefillMs: ONE_DAY_MS - timeSinceLast
    };
  }

  if (state.currentDay < state.totalFreeDays || force) {
    if (!force) state.currentDay += 1;
    state.tokens = 100;
    state.maxTokens = 100;
    state.lastRefillTime = now;
    state.isTrialExpired = false;
    state.history.unshift({
      id: `tx_${now}`,
      timestamp: now,
      type: 'manual_refill',
      amount: 100,
      balanceAfter: 100,
      description: `Daily Free Refill: 100 Tokens Loaded (Day ${state.currentDay}/${state.totalFreeDays})`
    });
    saveVault();

    return {
      success: true,
      tokens: state.tokens,
      currentDay: state.currentDay,
      message: `100 Free Tokens granted successfully for Day ${state.currentDay}/${state.totalFreeDays}!`
    };
  }

  return {
    success: false,
    error: `5-Day Free Trial cycle has concluded. Upgrade to Pro Subscription (10,000 tokens for ₹799) or choose a Top-Up pack to continue.`,
    isTrialExpired: true,
    tokens: state.tokens
  };
}

/**
 * Applies purchased Top-Up pack (from ₹49 -> 300 to ₹799 -> 10,000).
 */
export function applyTopUp(packId, paymentId = 'simulated', userId = 'default') {
  const state = getUserState(userId);
  const pack = TOP_UP_PACKS.find(p => p.id === packId) || TOP_UP_PACKS[0];

  state.tokens += pack.tokens;
  state.maxTokens = Math.max(state.maxTokens, state.tokens);
  state.tier = state.tier === 'pro' ? 'pro' : 'topup';
  state.isTrialExpired = false;

  const now = Date.now();
  state.history.unshift({
    id: `tx_${now}_topup`,
    timestamp: now,
    type: 'topup',
    amount: pack.tokens,
    balanceAfter: state.tokens,
    description: `Purchased Top-Up: ${pack.name} (₹${pack.price}) +${pack.tokens.toLocaleString()} Tokens [${paymentId}]`
  });

  saveVault();

  return {
    success: true,
    tokens: state.tokens,
    added: pack.tokens,
    packName: pack.name,
    amountInr: pack.price,
    message: `Payment of ₹${pack.price} Successful! ${pack.tokens.toLocaleString()} tokens added to your vault.`
  };
}

/**
 * Applies Pro Builder Subscription (₹799/month -> 10,000 Tokens, or Annual).
 */
export function applySubscription(paymentId = 'simulated', userId = 'default', opts = {}) {
  const state = getUserState(userId);
  const sub = PRO_SUBSCRIPTION;
  const tokensAdded = opts.tokensOverride || sub.tokens;
  const amountInr = opts.amountInrOverride || sub.price;
  const planName = opts.planNameOverride || sub.name;

  state.tokens += tokensAdded;
  state.maxTokens = Math.max(10000, state.tokens);
  state.tier = 'pro';
  state.isTrialExpired = false;

  const now = Date.now();
  state.history.unshift({
    id: `tx_${now}_sub`,
    timestamp: now,
    type: 'subscription',
    amount: tokensAdded,
    balanceAfter: state.tokens,
    description: `Activated ${planName}: +${tokensAdded.toLocaleString()} Tokens Granted [${paymentId}]`
  });

  saveVault();

  return {
    success: true,
    tokens: state.tokens,
    tier: 'pro',
    added: tokensAdded,
    planName,
    amountInr,
    message: `Welcome to ${planName}! ${tokensAdded.toLocaleString()} tokens activated.`
  };
}

/**
 * Refunds tokens if a server-side operation fails after pre-deduction.
 */
export function refundTokens(amount, reason = 'Operation failed refund', userId = 'default') {
  if (!amount || amount <= 0) return null;
  const state = getUserState(userId);
  state.tokens += amount;
  const now = Date.now();
  state.history.unshift({
    id: `tx_${now}_refund`,
    timestamp: now,
    type: 'refund',
    amount,
    balanceAfter: state.tokens,
    description: `Refunded ${amount} tokens: ${reason}`
  });
  saveVault();
  return state.tokens;
}

/**
 * Helper to determine token cost based on prompt or task
 */
export function calculatePromptCost(promptText, currentApp) {
  if (!promptText || promptText.trim().length === 0) return TASK_COSTS.standardSynthesis;
  const trimmed = promptText.trim();
  const lower = trimmed.toLowerCase();

  const isMinorEdit = currentApp && (
    lower.includes('change color') || lower.includes('rename') || 
    lower.includes('theme') || lower.includes('add item') || 
    lower.includes('remove') || trimmed.length < 35
  );
  if (isMinorEdit) return TASK_COSTS.quickEdit;

  const isComplex = trimmed.length > 90 || 
    (lower.includes('and') && lower.includes('with') && lower.includes('screen')) ||
    lower.includes('authentication') || lower.includes('payment') || lower.includes('full app');

  if (isComplex) return TASK_COSTS.complexSynthesis;

  return TASK_COSTS.standardSynthesis;
}

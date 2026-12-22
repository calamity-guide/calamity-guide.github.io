export interface GameCode {
  code: string;
  reward: string;
  status: 'active' | 'expired';
  addedDate: string;
  notes?: string;
}

export const CODES_META = {
  status: 'no-system-yet' as 'no-system-yet' | 'active',
  lastCheckedIso: '2026-12-21',
  lastCheckedHuman: 'December 21, 2026',
  statusHeadline: 'No Active Codes Yet (Early Access)',
  statusSummary:
    'Sushi Deluxe Studios has not added an in-game code redemption UI during CALAMITY Early Access yet. We check the official Discord announcements and Roblox game page daily and will list working codes the minute the system launches.',
};

export const ACTIVE_CODES: GameCode[] = [];

export const EXPIRED_CODES: GameCode[] = [];

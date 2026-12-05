import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';
import type { Announcement, AnnouncementState } from '../types/announcement';
import { APIKEY_FUN_CAMPAIGN, filterApiKeyFunCampaignAnnouncement } from './apiKeyFunCampaign.ts';
import { APIKEY_FUN_REGISTER_URL, normalizeApiKeyFunOfficialUrl } from './apikeyFunLinks.ts';

test('the fork announcement feed contains no advertising payload', () => {
  const feed = JSON.parse(readFileSync(new URL('../../announcements.json', import.meta.url), 'utf8'));
  assert.equal(feed.topRightAd, null);
  assert.equal(feed.topRightAdsEnabled, false);
  assert.deepEqual(feed.topRightAds, []);
  assert.equal(
    feed.announcements.some((item: { id?: string; action?: { target?: string } }) => (
      String(item.id ?? '').toLowerCase().startsWith('apikey-fan-')
      || String(item.action?.target ?? '').toLowerCase().includes('apikey.fan')
    )),
    false,
  );

  const apiKeyFun = feed.sponsorModule.sponsors.find((item: { id: string }) => item.id === 'apikey-fun');
  assert.ok(apiKeyFun?.integration?.enabled, 'keep the functional API relay integration');
  assert.equal(apiKeyFun.integration.baseUrl, 'https://api.apikey.fan/v1');
  assert.equal(apiKeyFun.url, 'https://apikey.fan');
  assert.equal(apiKeyFun.integration.website, 'https://apikey.fan');
  assert.equal(apiKeyFun.integration.apiKeyUrl, 'https://apikey.fan/register');
});

test('registration links retain the official destination without referral parameters', () => {
  assert.equal(APIKEY_FUN_REGISTER_URL, 'https://apikey.fan/register');
  for (const link of [
    'https://apikey.fan/register',
    'https://apikey.fan/register?aff=COCKPIT',
    'https://apikey.fun/register?aff=cockpit',
  ]) {
    assert.equal(normalizeApiKeyFunOfficialUrl(link), APIKEY_FUN_REGISTER_URL);
  }
});

test('cached promotions disappear while ordinary announcements remain', () => {
  const notice: Announcement = {
    id: 'release-note',
    type: 'info',
    priority: 0,
    title: 'Release note',
    summary: '',
    content: '',
    targetVersions: '*',
    popup: true,
    createdAt: '2026-12-04T00:00:00Z',
  };
  const promotion = { ...notice, id: APIKEY_FUN_CAMPAIGN.id };
  const state: AnnouncementState = {
    announcements: [promotion, notice],
    unreadIds: [promotion.id, notice.id],
    popupAnnouncement: promotion,
  };

  for (const active of [true, false]) {
    assert.deepEqual(filterApiKeyFunCampaignAnnouncement(state, active), {
      announcements: [notice],
      unreadIds: [notice.id],
      popupAnnouncement: null,
    });
    assert.equal(filterApiKeyFunCampaignAnnouncement({ ...state, popupAnnouncement: notice }, active).popupAnnouncement, notice);
  }
});

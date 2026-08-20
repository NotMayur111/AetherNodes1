// HostingProvider abstraction — a service layer for future integration with a
// legitimate hosting control panel API (e.g. Pterodactyl). API credentials must
// never live in frontend code; real calls go through a backend function using
// server-side secrets. In DEMO_MODE these methods return simulated responses.
import { DEMO_MODE } from './config';

const delay = (ms) => new Promise((r) => setTimeout(r, ms));

export const HostingProvider = {
  async createServer({ name, product, plan, location }) {
    if (DEMO_MODE) {
      await delay(1200);
      return {
        id: 'demo-' + Math.random().toString(36).slice(2, 10),
        name,
        product,
        plan,
        location,
        status: 'installing',
        ip_address: 'demo.aethernodes.com',
        demo: true,
      };
    }
    // Real implementation: call a backend function that proxies to Pterodactyl.
    // return await base44.functions.createServer({ name, product, plan, location });
    throw new Error('Real hosting API not connected. Enable DEMO_MODE or connect a backend function.');
  },

  async startServer(serverId) {
    if (DEMO_MODE) { await delay(600); return { status: 'running', demo: true }; }
    throw new Error('Real hosting API not connected.');
  },

  async stopServer(serverId) {
    if (DEMO_MODE) { await delay(600); return { status: 'stopped', demo: true }; }
    throw new Error('Real hosting API not connected.');
  },

  async restartServer(serverId) {
    if (DEMO_MODE) { await delay(800); return { status: 'running', demo: true }; }
    throw new Error('Real hosting API not connected.');
  },

  async deleteServer(serverId) {
    if (DEMO_MODE) { await delay(500); return { deleted: true, demo: true }; }
    throw new Error('Real hosting API not connected.');
  },

  async getServerStatus(serverId) {
    if (DEMO_MODE) { return { status: 'running', cpu: 24, ram: 58, demo: true }; }
    throw new Error('Real hosting API not connected.');
  },

  async getServerStats(serverId) {
    if (DEMO_MODE) { return { cpu: 24, ram: 58, uptime: 99.9, players: 8, demo: true }; }
    throw new Error('Real hosting API not connected.');
  },

  async listFiles(serverId) {
    if (DEMO_MODE) {
      return [
        { name: 'world', type: 'folder', size: 0 },
        { name: 'server.properties', type: 'file', size: 2048 },
        { name: 'eula.txt', type: 'file', size: 64 },
        { name: 'plugins', type: 'folder', size: 0 },
      ];
    }
    throw new Error('Real hosting API not connected.');
  },

  async createBackup(serverId) {
    if (DEMO_MODE) { await delay(1000); return { id: 'bk-' + Date.now(), demo: true }; }
    throw new Error('Real hosting API not connected.');
  },

  async restoreBackup(serverId, backupId) {
    if (DEMO_MODE) { await delay(1200); return { restored: true, demo: true }; }
    throw new Error('Real hosting API not connected.');
  },
};
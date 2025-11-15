import axios from 'axios';
const API_BASE = 'https://api.sleeper.app/v1';

export async function getAllPlayers() {
  const res = await axios.get(`${API_BASE}/players/nfl`);
  return res.data;
}

export async function getProjections(season = '2024', seasonType = 'regular', week = 1) {
  const url = `${API_BASE}/projections/nfl/${season}/${seasonType}/${week}`;
  const res = await axios.get(url);
  return res.data;
}
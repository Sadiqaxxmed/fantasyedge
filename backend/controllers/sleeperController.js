import { getAllPlayers, getProjections } from '../services/sleeperService.js';

export async function fetchPlayers(req, res) {
    try {
      const players = await getAllPlayers();
      const projections = await getProjections('2024', 'regular', 1);
  
      const POSITIONS = ["QB", "RB", "WR", "TE"];
  
      const cleaned = Object.values(players)
        .filter(p => p.active)
        .filter(p => POSITIONS.includes(p.position))
        .map(p => {
          const projection = projections[p.player_id] || null;
  
          return {
            id: p.player_id,
            name: p.full_name,
            team: p.team || null,
            position: p.position,
            weeklyProjection: projection ? projection.adp_dd_ppr : null
          };
        });
  
      return res.status(200).json(cleaned);
  
    } catch (err) {
      console.error(err);
      return res.status(500).json({ error: "Could not fetch data" });
    }
  }
  
import TeamModel from '../models/teamModel.js';

class TeamController {
  // Create new team
  static async createTeam(req, res, next) {
    try {
      const { name, description, department } = req.body;
      
      // Validation
      if (!name || !department) {
        return res.status(400).json({ 
          error: 'Name and department are required' 
        });
      }

      const teamData = { name, description, department };
      const newTeam = await TeamModel.create(teamData);
      
      res.status(201).json({
        message: 'Team created successfully',
        data: newTeam
      });
    } catch (error) {
      next(error);
    }
  }

  // Get all teams
  static async getAllTeams(req, res, next) {
    try {
      const teams = await TeamModel.findAll();
      res.status(200).json({
        message: 'Teams retrieved successfully',
        count: teams.length,
        data: teams
      });
    } catch (error) {
      next(error);
    }
  }

  // Get single team
  static async getTeamById(req, res, next) {
    try {
      const { id } = req.params;
      const team = await TeamModel.findById(parseInt(id));
      
      if (!team) {
        return res.status(404).json({ error: 'Team not found' });
      }
      
      res.status(200).json({
        message: 'Team retrieved successfully',
        data: team
      });
    } catch (error) {
      next(error);
    }
  }

  // Update team
  static async updateTeam(req, res, next) {
    try {
      const { id } = req.params;
      const { name, description, department } = req.body;
      
      // Validation
      if (!name || !department) {
        return res.status(400).json({ 
          error: 'Name and department are required' 
        });
      }

      const teamData = { name, description, department };
      const updated = await TeamModel.update(parseInt(id), teamData);
      
      if (!updated) {
        return res.status(404).json({ error: 'Team not found' });
      }
      
      res.status(200).json({
        message: 'Team updated successfully',
        data: { id, ...teamData }
      });
    } catch (error) {
      next(error);
    }
  }

  // Delete team
  static async deleteTeam(req, res, next) {
    try {
      const { id } = req.params;
      const deleted = await TeamModel.delete(parseInt(id));
      
      if (!deleted) {
        return res.status(404).json({ error: 'Team not found' });
      }
      
      res.status(204).send();
    } catch (error) {
      next(error);
    }
  }
}

export default TeamController;
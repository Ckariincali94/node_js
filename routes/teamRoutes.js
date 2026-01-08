import express from 'express';
import TeamController from '../controllers/teamController.js';

const router = express.Router();

// CRUD Routes
router.post('/', TeamController.createTeam);          // CREATE
router.get('/', TeamController.getAllTeams);          // READ ALL
router.get('/:id', TeamController.getTeamById);       // READ ONE
router.put('/:id', TeamController.updateTeam);        // UPDATE
router.delete('/:id', TeamController.deleteTeam);     // DELETE

export default router;
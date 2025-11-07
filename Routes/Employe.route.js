import express from 'express';
import { createEmploye, deleteEmploye, employes, login, signup, updateEmploye } from '../Controller/employe.controller.js';
const router = express.Router();


router.post('/login', login);
router.post('/signup', signup);
router.get('/employes', employes);
router.put('/employe/:id', updateEmploye);
router.delete('/employe/:id', deleteEmploye);
router.post('/addEmploye', createEmploye);

export default router;
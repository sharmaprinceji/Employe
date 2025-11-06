import express from 'express';
import { deleteEmploye, employes, login, signup, updateEmploye } from '../Controller/employe.controller.js';
const router = express.Router();


router.post('/login', login);
router.post('/signup', signup);
router.get('/employes', employes);
router.put('/employe/:id', updateEmploye);
router.delete('/employe/:id', deleteEmploye);

export default router;
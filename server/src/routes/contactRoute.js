import express from 'express';
import { createContact } from '../controllers/contactController.js';





const route = express.Router();


route.post("/", createContact);


export default route;
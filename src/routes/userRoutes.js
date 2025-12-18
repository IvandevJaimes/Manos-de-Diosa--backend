import express from 'express';
import { getUser, postUser, deleteUser, putUser, getUserById} from '../controllers/userController.js';
import { idValidator } from '../middlewares/idValidator.js';
import { authLimiter } from '../middlewares/ipLimiters.js';
import { verifyAdmin } from '../middlewares/verifyToken.js';

const router = express.Router();

router.get('/users',verifyAdmin, getUser)

router.post('/users',verifyAdmin, postUser);

router.route('/user/:id')
    .all(idValidator)
    .get(verifyAdmin, getUserById)
    .put(verifyAdmin, putUser)
    .delete(verifyAdmin, deleteUser);

router.all('/user', (_, res) => {
    res.status(400).json({ message: "Debe proporcionar una ID válida" });
});
    
export default router;


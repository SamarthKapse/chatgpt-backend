import express from 'express'
import authUsers_middleware from '../middlewares/authUsers_middleware.js'
import {createChats , recentChats ,singleChat ,deleteChat} from '../controller/chatController.js'

const chatRouter = express.Router()

// recentChats : 20 , recentChats , singleChat , deleteChat

chatRouter.use(authUsers_middleware)

chatRouter.post('/createChats' ,createChats )
chatRouter.get('/recentChats' , recentChats)
chatRouter.get('/:chatID' , singleChat)
chatRouter.delete('/:chatID',deleteChat)

/*

// When GET /recentChats comes
// Express internally does something like:

recentChats(req, res)

*/


export default chatRouter
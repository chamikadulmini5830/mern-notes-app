const express = require("express")
const router = express.Router()

const auth = require("../middleware/authMiddleware")

const {

createNote,
getNotes,
deleteNote,
searchNotes

} = require("../controllers/noteController")

router.post("/",auth,createNote)
router.get("/",auth,getNotes)
router.delete("/:id",auth,deleteNote)
router.get("/search",auth,searchNotes)

module.exports = router
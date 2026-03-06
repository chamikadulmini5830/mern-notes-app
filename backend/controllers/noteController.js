const Note = require("../models/Note")

exports.createNote = async(req,res)=>{

const note = await Note.create({

title:req.body.title,

content:req.body.content,

owner:req.user.id

})

res.json(note)

}

exports.getNotes = async(req,res)=>{

const notes = await Note.find({

$or:[
{owner:req.user.id},
{collaborators:req.user.id}
]

})

res.json(notes)

}

exports.deleteNote = async(req,res)=>{

await Note.findByIdAndDelete(req.params.id)

res.json({message:"Note deleted"})

}

exports.searchNotes = async(req,res)=>{

const q = req.query.q

const notes = await Note.find({

$text:{ $search:q }

})

res.json(notes)

}
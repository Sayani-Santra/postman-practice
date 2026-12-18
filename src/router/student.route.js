const express=require('express');
const studentController = require('../controller/student.controller');
const Router=express.Router()






Router.post('/create/student',studentController.createStudent)
Router.get('/students',studentController.getStudent)
Router.get('/student/:id/',studentController.getStudentById)    
Router.put('/student/update/:id/',studentController.updateStudentById)
Router.delete('/student/delete/:id/',studentController.deleteStudentById)
Router.get('/students/search', studentController.searchStudent)
Router.get('/student/:id/', studentController.getStudentById)






module.exports=Router












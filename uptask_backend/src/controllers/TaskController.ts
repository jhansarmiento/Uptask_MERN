import type { Request, Response } from 'express'
import Task from '../models/Task.js'

export class TaskController {

    static createTask = async (req: Request, res: Response) => {
        try {

            const task = new Task(req.body)
            task.project = req.project._id
            req.project.tasks.push(task._id)
            await Promise.allSettled([task.save(), req.project.save()])
            res.send('Task created successfully')
        } catch (error) {
            console.log(error)
        }
    }

    static getTasksByProject = async (req: Request, res: Response) => {
        try {

            const tasks = await Task.find({ project: req.project._id}).populate('project')
            res.json(tasks)

        } catch (error) {
            res.status(500).send('Error fetching tasks')
        }
    }

    static getTaskById = async (req: Request, res: Response) => {
        try {

            if (req.task.project._id.toString() !== req.project._id.toString()) {
                return res.status(400).json({ msg: 'Task does not belong to the specified project' })
            }
            res.json(req.task)

        } catch (error) {
            res.status(500).send('Error fetching task')
        }
    }

    static updateTask = async (req: Request, res: Response) => {
        try {

            if (req.task.project._id.toString() !== req.project._id.toString()) {
                return res.status(400).json({ msg: 'Task does not belong to the specified project' })
            }
            req.task.name = req.body.name
            req.task.description = req.body.description

            await req.task.save()
            res.send('Task updated successfully')

        } catch (error) {
            res.status(500).send('Error updating task')
        }
    }

    static deleteTask = async (req: Request, res: Response) => {
        try {

            if (req.task.project._id.toString() !== req.project._id.toString()) {
                return res.status(400).json({ msg: 'Task does not belong to the specified project' })
            }

            req.project.tasks = req.project.tasks.filter( task => task.toString() !== req.task._id.toString())
            await Promise.allSettled([req.task.deleteOne(), req.project.save()])

            res.send('Task deleted successfully')
            
        } catch (error) {
            res.status(500).send('Error deleting task')
        }
    }

    static updateTaskStatus = async (req: Request, res: Response) => {
        try {
            
            if (req.task.project._id.toString() !== req.project._id.toString()) {
                return res.status(400).json({ msg: 'Task does not belong to the specified project' })
            }
            
            const { status } = req.body
            req.task.status = status
            await req.task.save()
            res.send('Task status updated successfully')

        } catch (error) {
            res.status(500).send('Error updating task status')
        }
    }
}
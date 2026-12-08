import type { Request, Response, NextFunction } from 'express'
import Task from '../models/Task.js'
import type { ITask } from '../models/Task.js'

declare global {
    namespace Express {
        interface Request {
            task: ITask
        }
    }
}

export async function checkTaskExists(req: Request, res: Response, next: NextFunction) {
    try { 
        const { taskId } = req.params
        const task = await Task.findById(taskId)
        if (!task) {
            const error = new Error('Task not found')
            return res.status(404).json({ msg: error.message })
        }
        req.task = task
        next()
    }
    catch (error) {
        res.status(500).json({ error: 'Server error' })
    }
}

export async function checkTaskBelongsToProject(req: Request, res: Response, next: NextFunction) {
    try { 
        if (req.task.project._id.toString() !== req.project._id.toString()) {
            return res.status(400).json({ msg: 'Task does not belong to the specified project' })
        }
        next()
    }
    catch (error) {
        res.status(500).json({ error: 'Server error' })
    }
}
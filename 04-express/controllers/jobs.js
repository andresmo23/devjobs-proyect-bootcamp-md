import { JobModel } from "../models/job";

export class JobController {
  static async getAll(request, response) {
    const {
      limit = DEFAULT.LIMIT_PAGINATION,
      technology,
      offset = DEFAULT.LIMIT_OFFSET,
      text,
      level,
      title,
    } = request.query;

    const paginatedJobs = await JobModel.getAll(limit, technology, offset, text, level, title);

    return response.json({
      data: paginatedJobs,
      total: filteredJobs.length,
      limit: limitNumber,
      offset: offsetNumber,
    });
  }

  static async getId(req, res) {
    const { id } = req.params;
    const job = await JobModel.getById(id);

    if (!job) {
      return res.status(404).json({ error: "Job Not Found" });
    }

    return res.json(job);
  }

  static async create(req, res) {
    const { titulo, empresa, ubicacion, descripcion, data } = req.body;
    const newJob = await JobModel.create(titulo, empresa, ubicacion, descripcion, data);

    jobs.push(newJob); // ESTO SE HARÁ EN UNA BASE DE DATOS CON UN INSERT

    return res.status(201).json(newJob);
  }

  static async update(req, res) {}
  static async partialUpdate(req, res) {}
  static async delete(req, res) {}
}

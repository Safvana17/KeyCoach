import { Model, Types, UpdateQuery } from "mongoose";
import { IBaseRepository } from "../../Domain/repositories/iBase.repository";

export abstract class BaseRepository<
T extends { id: string },
D extends {_id: Types.ObjectId}> implements IBaseRepository <T>{
    constructor(
        private _model: Model<D>
    ) {}

    async findById(id: string): Promise<T | null> {
        const document = await this._model.findById(id)
        if(!document) return null
        return this.mapToentity(document)
    }

    async create(entity: T): Promise<T> {
        const document = this.mapToDocument(entity)
        const data = await this._model.create(document)
        return this.mapToentity(data)
    }

    async update(id: string, data: Partial<T>): Promise<T | null> {
        const document = this.mapToDocument(data)
        const updatedDoc = await this._model.findByIdAndUpdate(id, document as UpdateQuery<D>, { new: true})
        if(!updatedDoc) return null
        return this.mapToentity(updatedDoc)
    }

    protected abstract mapToentity(doc: D): T
    protected abstract mapToDocument(entity: Partial<T>): Partial<D>
}
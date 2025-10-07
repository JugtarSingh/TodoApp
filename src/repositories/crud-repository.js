class CrudRepository {
    constructor(model){
        this.model = model;
    }
    async create(data){
        console.log(this.model)
        const response = await this.model.create(data);
        return response;
    }
    async getAll(){
        const data = await this.model.findAll();
        return data;
    }
}

module.exports = CrudRepository;
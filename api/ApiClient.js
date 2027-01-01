
class ApiClient {
  constructor(request) {
    this.request = request;
    this.baseURL = 'https://jsonplaceholder.typicode.com';
  }

  async get(endpoint) {
    return await this.request.get(`${this.baseURL}${endpoint}`);
  }

  async post(endpoint, data) {
    return await this.request.post(`${this.baseURL}${endpoint}`, {
      data
    });
  }

  async put(endpoint, data) {
    return await this.request.put(`${this.baseURL}${endpoint}`, {
      data
    });
  }

  async delete(endpoint) {
    return await this.request.delete(`${this.baseURL}${endpoint}`);
  }
}

module.exports = { ApiClient };

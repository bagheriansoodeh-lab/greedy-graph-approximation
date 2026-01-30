// graph.js

class Graph {
  constructor() {
    this.edges = {};
  }

  addEdge(u, v) {
    if (!this.edges[u]) {
      this.edges[u] = [];
    }
    this.edges[u].push(v);
  }

  getNeighbors(node) {
    return this.edges[node] || [];
  }
}

module.exports = Graph;


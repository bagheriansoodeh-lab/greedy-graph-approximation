// greedyHittingSet.js

const Graph = require("./graph");

// Find all paths from u to v with max length
function findAllPaths(graph, u, v, maxLength) {
  const paths = [];

  function dfs(current, target, path) {
    if (path.length > maxLength) return;

    if (current === target) {
      paths.push([...path]);
      return;
    }

    for (const neighbor of graph.getNeighbors(current)) {
      if (!path.includes(neighbor)) {
        path.push(neighbor);
        dfs(neighbor, target, path);
        path.pop();
      }
    }
  }

  dfs(u, v, [u]);
  return paths;
}

// Convert path to edges
function getEdgesFromPath(path) {
  const edges = [];
  for (let i = 0; i < path.length - 1; i++) {
    edges.push(`${path[i]}-${path[i + 1]}`);
  }
  return edges;
}

// Greedy selection of edge
function greedyHittingSet(paths) {
  const frequency = {};

  paths.forEach(path => {
    getEdgesFromPath(path).forEach(edge => {
      frequency[edge] = (frequency[edge] || 0) + 1;
    });
  });

  let bestEdge = null;
  let max = 0;
  for (const edge in frequency) {
    if (frequency[edge] > max) {
      max = frequency[edge];
      bestEdge = edge;
    }
  }

  return bestEdge;
}

// Example usage
const graph = new Graph();
graph.addEdge("u", "a");
graph.addEdge("a", "v");
graph.addEdge("u", "b");
graph.addEdge("b", "v");

const paths = findAllPaths(graph, "u", "v", 3);
console.log("All short paths:", paths);

const chosenEdge = greedyHittingSet(paths);
console.log("Chosen edge:", chosenEdge);

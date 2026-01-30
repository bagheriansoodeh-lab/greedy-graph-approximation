# Greedy Graph Approximation

## Description
This project implements a greedy approximation algorithm for selecting a small set
of edges that block all short paths between two vertices in a graph.

## Problem
Given a graph and two vertices u and v, we consider all paths from u to v with length
at most d(u,v) + 1. The goal is to select edges that intersect every such path.

## Approach
- The graph is represented using an adjacency list.
- All short paths are generated using depth-first search (DFS).
- Each path is converted into a set of edges.
- A greedy strategy selects the edge that appears in the maximum number of paths.

## Concepts Demonstrated
- Graph representation
- Depth-first search
- Greedy algorithms
- Approximation strategies
- Algorithmic reasoning

## Technologies
- JavaScript (Node.js)

## Motivation
This project was implemented independently to strengthen my foundations in
computer science and algorithmic thinking.

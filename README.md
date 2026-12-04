
# SOCIAL NETWORK INTELLIGENCE

### Matrix-Based Social Network Analysis & Visualization

<p align="center">
  A mathematical approach to understanding network structures
  through adjacency matrices, graph theory and interactive visualization.
</p>

---

## PROJECT OVERVIEW

Social Network Intelligence is an interactive web-based application
that demonstrates how mathematical matrices can be used to
represent, analyse and visualize social network structures.

The application transforms network connections into adjacency
matrices and applies mathematical operations to identify
connection patterns, node degrees, network density and
connectivity.

This project combines Mathematics, Graph Theory and
JavaScript-based visualization into a single interactive platform.

---

## KEY FEATURES

- Interactive social network visualization
- Adjacency matrix generation
- Weighted adjacency matrix
- Matrix symmetry verification
- Node degree calculation
- Network density calculation
- Most-connected node identification
- Connected component analysis
- Common neighbour identification
- Two-step connection analysis
- Matrix transpose
- Matrix multiplication
- Interactive node selection
- Draggable graph nodes
- Search functionality
- CSV matrix export
- Responsive dashboard interface

---

## MATHEMATICAL FOUNDATION

### 1. Adjacency Matrix

An adjacency matrix represents connections between nodes.

For a network containing N nodes, the adjacency matrix is
represented as:

A = [aij]

Where:

- aij = 1 when a connection exists.
- aij = 0 when no connection exists.

### 2. Node Degree

The degree of a node represents the number of
connections associated with that node.

For node i:

Degree(i) = Σ aij

### 3. Network Density

Network density measures the proportion of actual
connections compared with all possible connections.

D = 2E / N(N - 1)

Where:

- E = Number of edges
- N = Number of nodes

### 4. Matrix Multiplication

The square of an adjacency matrix can identify
the number of two-step walks between pairs of nodes.

A² = A × A

### 5. Matrix Symmetry

For an undirected network:

A = Aᵀ

This means the adjacency matrix is symmetric.

---

## TECHNOLOGY STACK

| Technology | Purpose |
|---|---|
| HTML5 | Application structure |
| CSS3 | Interface design |
| JavaScript | Application logic |
| HTML Canvas | Graph visualization |
| Matrix Algebra | Mathematical analysis |
| Graph Theory | Network representation |

No external API or paid visualization library is required.

---

## PROJECT STRUCTURE

SOCIAL-NETWORK-INTELLIGENCE/

├── index.html
├── style.css
├── matrix.js
├── graph.js
├── script.js
├── README.md
└── LICENSE

---

## APPLICATION MODULES

### 1. Dashboard Module

Displays the overall network statistics,
including node count, edge count, density
and central node.

### 2. Matrix Engine

Generates adjacency matrices and performs
mathematical operations.

### 3. Graph Visualization

Displays nodes and connections using
HTML Canvas.

### 4. Network Analysis

Calculates connectivity, node degrees,
network density and connected components.

### 5. Export Module

Exports the adjacency matrix into CSV format.

---

## HOW TO RUN

1. Open the GitHub repository.
2. Download or clone the project.
3. Open index.html in a modern web browser.
4. Explore the interactive network dashboard.
5. Add nodes and inspect network statistics.
6. Export the adjacency matrix as CSV.

The application runs directly in a browser.

---

## EDUCATIONAL PURPOSE

This project demonstrates the practical application
of mathematical concepts in computing.

It connects:

- Linear Algebra
- Matrix Operations
- Graph Theory
- Network Representation
- Data Visualization
- Computational Thinking

The network examples are simulated educational
data and are not validated tools for identifying
malicious accounts or real-world threats.

---

## FUTURE ENHANCEMENTS

- Advanced network visualization
- Larger network datasets
- Directed graph analysis
- Community detection algorithms
- Additional matrix-based metrics
- Interactive mathematical explanations
- Network data import functionality

---

## PROJECT INFORMATION

**Project Title:** Social Network Intelligence

**Developed By:** Sabarish P

**Department:** Information Technology

**Institution:** Nehru Institute of Technology

**Location:** Coimbatore, Tamil Nadu, India

**Project Category:** Mathematics & Computing

---

## LICENSE

This project is distributed under the MIT License.

See the LICENSE file for details.

---

<p align="center">
  <b>SOCIAL NETWORK INTELLIGENCE</b>
  <br>
  Mathematics Meets Network Visualization
  <br><br>
  Developed by Sabarish P
</p>

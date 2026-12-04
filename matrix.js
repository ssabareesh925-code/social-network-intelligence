
/* ============================================================
   SOCIAL NETWORK INTELLIGENCE
   FILE: matrix.js
   Mathematical Engine - Adjacency Matrix & Graph Analysis

   Developed by: Sabarish P
   Department: Information Technology
   ============================================================ */

"use strict";

/* ============================================================
   1. MATRIX ENGINE
   ============================================================ */

const MatrixEngine = (() => {

    /* Generate adjacency matrix */

    function generateAdjacencyMatrix(nodes, edges) {

        const size = nodes.length;

        const matrix = Array.from(
            { length: size },
            () => Array(size).fill(0)
        );

        const nodeIndex = new Map(
            nodes.map((node, index) => [node.id, index])
        );

        edges.forEach(edge => {

            const source = nodeIndex.get(edge.source);
            const target = nodeIndex.get(edge.target);

            if (
                source !== undefined &&
                target !== undefined &&
                source !== target
            ) {

                matrix[source][target] = 1;
                matrix[target][source] = 1;

            }

        });

        return matrix;

    }


    /* Generate weighted adjacency matrix */

    function generateWeightedMatrix(nodes, edges) {

        const size = nodes.length;

        const matrix = Array.from(
            { length: size },
            () => Array(size).fill(0)
        );

        const nodeIndex = new Map(
            nodes.map((node, index) => [node.id, index])
        );

        edges.forEach(edge => {

            const source = nodeIndex.get(edge.source);
            const target = nodeIndex.get(edge.target);

            if (
                source !== undefined &&
                target !== undefined &&
                source !== target
            ) {

                const weight = Number(edge.weight) || 1;

                matrix[source][target] = weight;
                matrix[target][source] = weight;

            }

        });

        return matrix;

    }


    /* ========================================================
       2. MATRIX VALIDATION
       ======================================================== */

    function isSquareMatrix(matrix) {

        if (!Array.isArray(matrix)) {
            return false;
        }

        return matrix.every(
            row => Array.isArray(row) && row.length === matrix.length
        );

    }


    function isSymmetric(matrix) {

        if (!isSquareMatrix(matrix)) {
            return false;
        }

        const size = matrix.length;

        for (let i = 0; i < size; i++) {

            for (let j = 0; j < size; j++) {

                if (matrix[i][j] !== matrix[j][i]) {
                    return false;
                }

            }

        }

        return true;

    }


    function hasZeroDiagonal(matrix) {

        if (!isSquareMatrix(matrix)) {
            return false;
        }

        return matrix.every(
            (row, index) => row[index] === 0
        );

    }


    /* ========================================================
       3. NODE DEGREE CALCULATION
       ======================================================== */

    function calculateDegrees(matrix) {

        if (!isSquareMatrix(matrix)) {
            return [];
        }

        return matrix.map(
            row => row.reduce((sum, value) => sum + value, 0)
        );

    }


    /* ========================================================
       4. NETWORK DENSITY
       ======================================================== */

    function calculateDensity(matrix) {

        if (!isSquareMatrix(matrix)) {
            return 0;
        }

        const size = matrix.length;

        if (size < 2) {
            return 0;
        }

        const edgeCount = matrix.reduce(
            (sum, row) => sum + row.reduce(
                (rowSum, value) => rowSum + value,
                0
            ),
            0
        ) / 2;

        const maximumEdges = (size * (size - 1)) / 2;

        return edgeCount / maximumEdges;

    }


    /* ========================================================
       5. EDGE COUNT
       ======================================================== */

    function calculateEdgeCount(matrix) {

        if (!isSquareMatrix(matrix)) {
            return 0;
        }

        let count = 0;

        for (let i = 0; i < matrix.length; i++) {

            for (let j = i + 1; j < matrix.length; j++) {

                if (matrix[i][j] !== 0) {
                    count++;
                }

            }

        }

        return count;

    }


    /* ========================================================
       6. MOST CONNECTED NODE
       ======================================================== */

    function findMostConnectedNode(nodes, matrix) {

        if (!isSquareMatrix(matrix) || nodes.length !== matrix.length) {
            return null;
        }

        if (nodes.length === 0) {
            return null;
        }

        const degrees = calculateDegrees(matrix);

        let maximum = Math.max(...degrees);

        const index = degrees.indexOf(maximum);

        return {

            node: nodes[index],

            index: index,

            degree: maximum,

            tiedNodes: nodes.filter(
                (_, i) => degrees[i] === maximum
            )

        };

    }


    /* ========================================================
       7. CONNECTIVITY ANALYSIS
       ======================================================== */

    function findConnectedComponents(matrix) {

        if (!isSquareMatrix(matrix)) {
            return [];
        }

        const size = matrix.length;

        const visited = Array(size).fill(false);

        const components = [];

        for (let start = 0; start < size; start++) {

            if (visited[start]) {
                continue;
            }

            const component = [];

            const queue = [start];

            visited[start] = true;

            while (queue.length > 0) {

                const current = queue.shift();

                component.push(current);

                for (let neighbor = 0; neighbor < size; neighbor++) {

                    if (
                        matrix[current][neighbor] !== 0 &&
                        !visited[neighbor]
                    ) {

                        visited[neighbor] = true;

                        queue.push(neighbor);

                    }

                }

            }

            components.push(component);

        }

        return components;

    }


    function isConnected(matrix) {

        if (!isSquareMatrix(matrix)) {
            return false;
        }

        if (matrix.length === 0) {
            return false;
        }

        return findConnectedComponents(matrix).length === 1;

    }


    /* ========================================================
       8. COMMON NEIGHBOURS
       ======================================================== */

    function findCommonNeighbors(matrix, first, second) {

        if (!isSquareMatrix(matrix)) {
            return [];
        }

        if (
            first < 0 ||
            second < 0 ||
            first >= matrix.length ||
            second >= matrix.length
        ) {
            return [];
        }

        const common = [];

        for (let i = 0; i < matrix.length; i++) {

            if (
                matrix[first][i] &&
                matrix[second][i]
            ) {

                common.push(i);

            }

        }

        return common;

    }


    /* ========================================================
       9. TWO-STEP CONNECTIONS
       ======================================================== */

    function calculateTwoStepConnections(matrix) {

        if (!isSquareMatrix(matrix)) {
            return [];
        }

        const size = matrix.length;

        const result = Array.from(
            { length: size },
            () => Array(size).fill(0)
        );

        for (let i = 0; i < size; i++) {

            for (let j = 0; j < size; j++) {

                for (let k = 0; k < size; k++) {

                    result[i][j] +=
                        matrix[i][k] * matrix[k][j];

                }

            }

        }

        return result;

    }


    /* ========================================================
       10. MATRIX TRANSPOSE
       ======================================================== */

    function transposeMatrix(matrix) {

        if (!isSquareMatrix(matrix)) {
            return [];
        }

        const size = matrix.length;

        return Array.from(
            { length: size },
            (_, row) => Array.from(
                { length: size },
                (_, col) => matrix[col][row]
            )
        );

    }


    /* ========================================================
       11. MATRIX MULTIPLICATION
       ======================================================== */

    function multiplyMatrices(first, second) {

        if (!Array.isArray(first) || !Array.isArray(second)) {
            return [];
        }

        if (
            first.length === 0 ||
            second.length === 0 ||
            !first.every(Array.isArray) ||
            !second.every(Array.isArray)
        ) {
            return [];
        }

        const firstColumns = first[0].length;
        const secondRows = second.length;

        if (
            first.some(row => row.length !== firstColumns) ||
            second.some(row => row.length !== second[0].length) ||
            firstColumns !== secondRows
        ) {
            return [];
        }

        const result = Array.from(
            { length: first.length },
            () => Array(second[0].length).fill(0)
        );

        for (let i = 0; i < first.length; i++) {

            for (let j = 0; j < second[0].length; j++) {

                for (let k = 0; k < firstColumns; k++) {

                    result[i][j] +=
                        first[i][k] * second[k][j];

                }

            }

        }

        return result;

    }


    /* ========================================================
       12. MATRIX TO CSV
       ======================================================== */

    function exportMatrixCSV(nodes, matrix) {

        if (!isSquareMatrix(matrix) || nodes.length !== matrix.length) {
            return null;
        }

        const headers = [
            "Node",
            ...nodes.map(node => node.name)
        ];

        const rows = matrix.map((row, index) => [

            nodes[index].name,

            ...row

        ]);

        const csvContent = [
            headers,
            ...rows
        ].map(row =>

            row.map(value => {

                const escaped = String(value).replace(/"/g, '""');

                return `"${escaped}"`;

            }).join(",")

        ).join("\n");

        return csvContent;

    }


    /* ========================================================
       13. COMPLETE NETWORK ANALYSIS
       ======================================================== */

    function analyseNetwork(nodes, edges) {

        const matrix = generateAdjacencyMatrix(nodes, edges);

        const degrees = calculateDegrees(matrix);

        const edgeCount = calculateEdgeCount(matrix);

        const density = calculateDensity(matrix);

        const components = findConnectedComponents(matrix);

        const centralNode = findMostConnectedNode(nodes, matrix);

        return {

            matrix: matrix,

            degrees: degrees,

            nodeCount: nodes.length,

            edgeCount: edgeCount,

            density: density,

            densityPercentage: (density * 100).toFixed(2),

            isConnected: isConnected(matrix),

            components: components,

            componentCount: components.length,

            isSymmetric: isSymmetric(matrix),

            isSquare: isSquareMatrix(matrix),

            hasZeroDiagonal: hasZeroDiagonal(matrix),

            centralNode: centralNode,

            twoStepConnections: calculateTwoStepConnections(matrix)

        };

    }


    /* ========================================================
       14. PUBLIC API
       ======================================================== */

    return {

        generateAdjacencyMatrix,

        generateWeightedMatrix,

        isSquareMatrix,

        isSymmetric,

        hasZeroDiagonal,

        calculateDegrees,

        calculateDensity,

        calculateEdgeCount,

        findMostConnectedNode,

        findConnectedComponents,

        isConnected,

        findCommonNeighbors,

        calculateTwoStepConnections,

        transposeMatrix,

        multiplyMatrices,

        exportMatrixCSV,

        analyseNetwork

    };

})();


/* ============================================================
   END OF MATRIX ENGINE
   ============================================================ */

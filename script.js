
/* ============================================================
   SOCIAL NETWORK INTELLIGENCE
   FILE: script.js
   Main Application Controller

   Developed by: Sabarish P
   Department: Information Technology
   ============================================================ */

"use strict";

/* ============================================================
   1. APPLICATION CONFIGURATION
   ============================================================ */

const App = (() => {

    const CONFIG = {
        appName: "Social Network Intelligence",
        version: "1.0.0",
        maxNodes: 30,
        animationSpeed: 300,
        defaultTheme: "dark"
    };

    /* ========================================================
       2. APPLICATION STATE
       ======================================================== */

    let nodes = [];
    let edges = [];
    let matrix = [];
    let analysis = null;
    let graph = null;

    let selectedNode = null;
    let searchQuery = "";

    /* ========================================================
       3. DOM ELEMENT REFERENCES
       ======================================================== */

    const elements = {};

    function initializeElements() {

        const ids = [
            "networkCanvas",
            "nodeCount",
            "edgeCount",
            "networkDensity",
            "centralNode",
            "matrixContainer",
            "nodeList",
            "searchInput",
            "addNodeBtn",
            "resetBtn",
            "exportBtn",
            "refreshBtn",
            "connectionStatus",
            "analysisPanel"
        ];

        ids.forEach(id => {
            elements[id] = document.getElementById(id);
        });

    }

    /* ========================================================
       4. SAMPLE NETWORK DATA
       ======================================================== */

    function generateSampleData() {

        nodes = [
            { id: "N1", name: "Alex Morgan" },
            { id: "N2", name: "Sophia Carter" },
            { id: "N3", name: "Daniel Smith" },
            { id: "N4", name: "Emma Wilson" },
            { id: "N5", name: "Oliver Brown" },
            { id: "N6", name: "Isabella Davis" }
        ];

        edges = [
            { source: "N1", target: "N2", weight: 3 },
            { source: "N1", target: "N3", weight: 2 },
            { source: "N1", target: "N4", weight: 4 },
            { source: "N2", target: "N3", weight: 2 },
            { source: "N2", target: "N5", weight: 1 },
            { source: "N3", target: "N4", weight: 3 },
            { source: "N4", target: "N5", weight: 2 },
            { source: "N5", target: "N6", weight: 4 }
        ];

    }

    /* ========================================================
       5. NETWORK ANALYSIS
       ======================================================== */

    function performAnalysis() {

        matrix = MatrixEngine.generateAdjacencyMatrix(
            nodes,
            edges
        );

        analysis = MatrixEngine.analyseNetwork(
            nodes,
            edges
        );

    }

    /* ========================================================
       6. DASHBOARD STATISTICS
       ======================================================== */

    function updateStatistics() {

        if (!analysis) return;

        setText("nodeCount", analysis.nodeCount);
        setText("edgeCount", analysis.edgeCount);

        setText(
            "networkDensity",
            analysis.densityPercentage + "%"
        );

        setText(
            "centralNode",
            analysis.centralNode
                ? analysis.centralNode.node.name
                : "N/A"
        );

        setText(
            "connectionStatus",
            analysis.isConnected
                ? "Connected"
                : "Disconnected"
        );

    }

    function setText(id, value) {

        const element = elements[id];

        if (element) {
            element.textContent = value;
        }

    }

    /* ========================================================
       7. MATRIX VISUALIZATION
       ======================================================== */

    function renderMatrix() {

        const container = elements.matrixContainer;

        if (!container) return;

        container.replaceChildren();

        const table = document.createElement("table");

        table.className = "matrix-table";

        const thead = document.createElement("thead");
        const headerRow = document.createElement("tr");

        const emptyHeader = document.createElement("th");
        emptyHeader.textContent = "NODE";

        headerRow.appendChild(emptyHeader);

        nodes.forEach(node => {

            const th = document.createElement("th");

            th.textContent = node.id;

            headerRow.appendChild(th);

        });

        thead.appendChild(headerRow);

        const tbody = document.createElement("tbody");

        matrix.forEach((row, index) => {

            const tr = document.createElement("tr");

            const rowHeader = document.createElement("th");

            rowHeader.textContent = nodes[index].id;

            tr.appendChild(rowHeader);

            row.forEach(value => {

                const td = document.createElement("td");

                td.textContent = value;

                td.className = value
                    ? "matrix-connected"
                    : "matrix-empty";

                tr.appendChild(td);

            });

            tbody.appendChild(tr);

        });

        table.append(thead, tbody);

        container.appendChild(table);

    }

    /* ========================================================
       8. NODE LIST
       ======================================================== */

    function renderNodeList() {

        const container = elements.nodeList;

        if (!container) return;

        container.replaceChildren();

        const degrees = analysis.degrees;

        nodes.forEach((node, index) => {

            if (
                searchQuery &&
                !node.name.toLowerCase().includes(
                    searchQuery.toLowerCase()
                )
            ) {
                return;
            }

            const item = document.createElement("div");

            item.className = "node-item";

            if (selectedNode === node.id) {
                item.classList.add("selected");
            }

            const name = document.createElement("span");

            name.textContent = node.name;

            const degree = document.createElement("span");

            degree.textContent = degrees[index] + " connections";

            degree.className = "node-degree";

            item.append(name, degree);

            item.addEventListener("click", () => {

                selectedNode = node.id;

                renderNodeList();

                showNodeDetails(node);

            });

            container.appendChild(item);

        });

    }

    /* ========================================================
       9. NODE DETAILS
       ======================================================== */

    function showNodeDetails(node) {

        const panel = elements.analysisPanel;

        if (!panel) return;

        const index = nodes.findIndex(
            item => item.id === node.id
        );

        const degree = analysis.degrees[index];

        const connections = edges.filter(
            edge =>
                edge.source === node.id ||
                edge.target === node.id
        );

        panel.replaceChildren();

        const heading = document.createElement("h3");

        heading.textContent = node.name;

        const identifier = document.createElement("p");

        identifier.textContent = "Node ID: " + node.id;

        const degreeInfo = document.createElement("p");

        degreeInfo.textContent =
            "Total connections: " + degree;

        const connectionHeading = document.createElement("h4");

        connectionHeading.textContent = "Connected Nodes";

        const list = document.createElement("ul");

        connections.forEach(edge => {

            const connectedId =
                edge.source === node.id
                    ? edge.target
                    : edge.source;

            const connectedNode = nodes.find(
                item => item.id === connectedId
            );

            if (!connectedNode) return;

            const li = document.createElement("li");

            li.textContent = connectedNode.name;

            list.appendChild(li);

        });

        panel.append(
            heading,
            identifier,
            degreeInfo,
            connectionHeading,
            list
        );

    }

    /* ========================================================
       10. GRAPH VISUALIZATION
       ======================================================== */

    function initializeGraph() {

        const canvas = elements.networkCanvas;

        if (!canvas) return;

        graph = GraphRenderer.create(canvas);

        graph.update(nodes, edges);

    }

    function updateGraph() {

        if (graph) {
            graph.update(nodes, edges);
        }

    }

    /* ========================================================
       11. SEARCH FUNCTION
       ======================================================== */

    function initializeSearch() {

        const input = elements.searchInput;

        if (!input) return;

        input.addEventListener("input", event => {

            searchQuery = event.target.value.trim();

            renderNodeList();

        });

    }

    /* ========================================================
       12. ADD NODE
       ======================================================== */

    function addNode() {

        if (nodes.length >= CONFIG.maxNodes) {

            showMessage("Maximum node limit reached.");

            return;

        }

        const name = prompt("Enter node name:");

        if (!name || !name.trim()) return;

        const id = "N" + (nodes.length + 1);

        nodes.push({
            id,
            name: name.trim()
        });

        refreshApplication();

        showMessage("Node added successfully.");

    }

    /* ========================================================
       13. RESET NETWORK
       ======================================================== */

    function resetNetwork() {

        const confirmed = confirm(
            "Reset the network to its original sample data?"
        );

        if (!confirmed) return;

        generateSampleData();

        selectedNode = null;

        searchQuery = "";

        if (elements.searchInput) {
            elements.searchInput.value = "";
        }

        refreshApplication();

        showMessage("Network reset successfully.");

    }

    /* ========================================================
       14. CSV EXPORT
       ======================================================== */

    function exportCSV() {

        const csv = MatrixEngine.exportMatrixCSV(
            nodes,
            matrix
        );

        if (!csv) {

            showMessage("Unable to export matrix.");

            return;

        }

        const blob = new Blob(
            [csv],
            { type: "text/csv;charset=utf-8;" }
        );

        const url = URL.createObjectURL(blob);

        const link = document.createElement("a");

        link.href = url;

        link.download = "network-adjacency-matrix.csv";

        document.body.appendChild(link);

        link.click();

        link.remove();

        URL.revokeObjectURL(url);

        showMessage("CSV exported successfully.");

    }

    /* ========================================================
       15. APPLICATION REFRESH
       ======================================================== */

    function refreshApplication() {

        performAnalysis();

        updateStatistics();

        renderMatrix();

        renderNodeList();

        updateGraph();

    }

    /* ========================================================
       16. MESSAGE SYSTEM
       ======================================================== */

    function showMessage(message) {

        let toast = document.getElementById("appToast");

        if (!toast) {

            toast = document.createElement("div");

            toast.id = "appToast";

            toast.className = "app-toast";

            document.body.appendChild(toast);

        }

        toast.textContent = message;

        toast.classList.add("show");

        clearTimeout(toast.timer);

        toast.timer = setTimeout(() => {

            toast.classList.remove("show");

        }, 2500);

    }

    /* ========================================================
       17. EVENT LISTENERS
       ======================================================== */

    function initializeEvents() {

        if (elements.addNodeBtn) {
            elements.addNodeBtn.addEventListener(
                "click",
                addNode
            );
        }

        if (elements.resetBtn) {
            elements.resetBtn.addEventListener(
                "click",
                resetNetwork
            );
        }

        if (elements.exportBtn) {
            elements.exportBtn.addEventListener(
                "click",
                exportCSV
            );
        }

        if (elements.refreshBtn) {
            elements.refreshBtn.addEventListener(
                "click",
                () => {

                    if (graph) {
                        graph.refresh();
                    }

                    refreshApplication();

                }
            );
        }

    }

    /* ========================================================
       18. INITIALIZATION
       ======================================================== */

    function initialize() {

        initializeElements();

        generateSampleData();

        performAnalysis();

        initializeGraph();

        updateStatistics();

        renderMatrix();

        renderNodeList();

        initializeSearch();

        initializeEvents();

        console.log(
            CONFIG.appName + " v" + CONFIG.version +
            " initialized successfully."
        );

    }

    /* ========================================================
       19. PUBLIC API
       ======================================================== */

    return {

        initialize,

        refresh: refreshApplication,

        getNodes: () => [...nodes],

        getEdges: () => [...edges],

        getAnalysis: () => analysis,

        exportCSV

    };

})();

/* ============================================================
   20. START APPLICATION
   ============================================================ */

document.addEventListener("DOMContentLoaded", () => {

    App.initialize();

});

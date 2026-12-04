
/* ============================================================
   SOCIAL NETWORK INTELLIGENCE
   FILE: script.js
   Main Application Controller
   Developed by: Sabarish P
   Department: Information Technology
   ============================================================ */

"use strict";

const App = (() => {

    /* ========================================================
       1. CONFIGURATION
       ======================================================== */

    const CONFIG = {
        appName: "Social Network Intelligence",
        version: "1.0.0",
        maxNodes: 30
    };

    /* ========================================================
       2. APPLICATION STATE
       ======================================================== */

    let nodes = [];
    let edges = [];
    let matrix = [];
    let analysis = null;
    let graph = null;
    let nextNodeNumber = 7;

    /* ========================================================
       3. HTML ELEMENT REFERENCES
       ======================================================== */

    const elements = {};

    function initializeElements() {

        const ids = [
            "loader",
            "totalNodes",
            "totalEdges",
            "matrixSize",
            "networkDensity",
            "networkCanvas",
            "graphPlaceholder",
            "graphStatus",
            "centralNode",
            "connectivityResult",
            "patternResult",
            "findingCount",
            "findingsList",
            "matrixContainer",
            "exportMatrix",
            "refreshGraph",
            "resetGraph",
            "connectionForm",
            "sourceNode",
            "targetNode",
            "nodeForm",
            "newNodeName",
            "simulatorMessage",
            "resetNetwork",
            "menuToggle",
            "sidebar",
            "themeInfo",
            "notification",
            "notificationText"
        ];

        ids.forEach(id => {
            elements[id] = document.getElementById(id);
        });

    }

    /* ========================================================
       4. SAMPLE NETWORK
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

        nextNodeNumber = 7;

    }

    /* ========================================================
       5. NETWORK ANALYSIS
       ======================================================== */

    function performAnalysis() {

        if (!window.MatrixEngine) {
            throw new Error("MatrixEngine could not be loaded.");
        }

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

        setText("totalNodes", String(analysis.nodeCount).padStart(2, "0"));

        setText("totalEdges", String(analysis.edgeCount).padStart(2, "0"));

        setText(
            "matrixSize",
            `${analysis.nodeCount} × ${analysis.nodeCount}`
        );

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
            "connectivityResult",
            analysis.isConnected ? "Connected" : "Disconnected"
        );

        const maximumDegree = Math.max(
            0,
            ...analysis.degrees
        );

        const averageDegree = analysis.nodeCount
            ? (analysis.degrees.reduce((a, b) => a + b, 0) /
                analysis.nodeCount)
            : 0;

        setText(
            "patternResult",
            maximumDegree > averageDegree * 1.5
                ? "Hub-led"
                : "Distributed"
        );

    }

    function setText(id, value) {

        const element = elements[id];

        if (element) {
            element.textContent = value;
        }

    }

    /* ========================================================
       7. ADJACENCY MATRIX
       ======================================================== */

    function renderMatrix() {

        const container = elements.matrixContainer;

        if (!container) return;

        container.replaceChildren();

        const table = document.createElement("table");
        table.className = "matrix-table";

        const thead = document.createElement("thead");
        const headerRow = document.createElement("tr");

        const firstHeader = document.createElement("th");
        firstHeader.textContent = "NODE";

        headerRow.appendChild(firstHeader);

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
       8. NETWORK GRAPH
       ======================================================== */

    function initializeGraph() {

        const canvas = elements.networkCanvas;

        if (!canvas) {
            console.warn("Network canvas was not found.");
            return;
        }

        if (!window.GraphRenderer) {
            throw new Error("GraphRenderer could not be loaded.");
        }

        graph = GraphRenderer.create(canvas);

        graph.update(nodes, edges);

        if (elements.graphPlaceholder) {
            elements.graphPlaceholder.style.display = "none";
        }

        setText("graphStatus", "STATUS: ACTIVE");

    }

    function updateGraph() {

        if (graph) {
            graph.update(nodes, edges);
        }

    }

    /* ========================================================
       9. INTELLIGENCE FINDINGS
       ======================================================== */

    function renderFindings() {

        const container = elements.findingsList;

        if (!container || !analysis) return;

        container.replaceChildren();

        const central = analysis.centralNode;

        const findings = [];

        if (central) {

            findings.push({
                title: "Central Node Identified",
                description:
                    `${central.node.name} has the highest number of direct connections (${central.degree}).`
            });

        }

        findings.push({
            title: "Network Connectivity",
            description: analysis.isConnected
                ? "All nodes belong to one connected component."
                : `${analysis.componentCount} separate connected components were identified.`
        });

        findings.push({
            title: "Connection Density",
            description:
                `The network density is ${analysis.densityPercentage}%, based on the current simulated connections.`
        });

        findings.forEach((finding, index) => {

            const item = document.createElement("div");
            item.className = "finding-item";

            const number = document.createElement("span");
            number.className = "finding-number";
            number.textContent = String(index + 1).padStart(2, "0");

            const content = document.createElement("div");

            const heading = document.createElement("strong");
            heading.textContent = finding.title;

            const description = document.createElement("p");
            description.textContent = finding.description;

            content.append(heading, description);
            item.append(number, content);

            container.appendChild(item);

        });

        setText(
            "findingCount",
            `${findings.length} FINDINGS`
        );

    }

    /* ========================================================
       10. SIMULATOR DROPDOWNS
       ======================================================== */

    function renderNodeOptions() {

        const source = elements.sourceNode;
        const target = elements.targetNode;

        [source, target].forEach(select => {

            if (!select) return;

            const previousValue = select.value;

            select.replaceChildren();

            const placeholder = document.createElement("option");
            placeholder.value = "";
            placeholder.textContent = "Select node";

            select.appendChild(placeholder);

            nodes.forEach(node => {

                const option = document.createElement("option");

                option.value = node.id;
                option.textContent = `${node.name} (${node.id})`;

                select.appendChild(option);

            });

            if (nodes.some(node => node.id === previousValue)) {
                select.value = previousValue;
            }

        });

    }

    /* ========================================================
       11. NOTIFICATION SYSTEM
       ======================================================== */

    function showMessage(message) {

        const notification = elements.notification;
        const notificationText = elements.notificationText;
        const simulatorMessage = elements.simulatorMessage;

        if (notification && notificationText) {

            notificationText.textContent = message;

            notification.classList.add("show");

            clearTimeout(showMessage.timer);

            showMessage.timer = setTimeout(() => {
                notification.classList.remove("show");
            }, 2800);

        }

        if (simulatorMessage) {
            simulatorMessage.textContent = message;
        }

    }

    /* ========================================================
       12. ADD NETWORK NODE
       ======================================================== */

    function addNode(name) {

        const cleanName = String(name || "").trim();

        if (!cleanName) {
            showMessage("Please enter a node name.");
            return false;
        }

        if (nodes.length >= CONFIG.maxNodes) {
            showMessage("Maximum node limit reached.");
            return false;
        }

        const duplicate = nodes.some(
            node => node.name.toLowerCase() === cleanName.toLowerCase()
        );

        if (duplicate) {
            showMessage("A node with this name already exists.");
            return false;
        }

        const id = "N" + nextNodeNumber++;

        nodes.push({
            id,
            name: cleanName
        });

        refreshApplication();

        showMessage("Network node added successfully.");

        return true;

    }

    /* ========================================================
       13. CREATE CONNECTION
       ======================================================== */

    function addConnection(sourceId, targetId) {

        if (!sourceId || !targetId) {
            showMessage("Please select both nodes.");
            return false;
        }

        if (sourceId === targetId) {
            showMessage("A node cannot connect to itself.");
            return false;
        }

        const exists = edges.some(edge =>
            (edge.source === sourceId && edge.target === targetId) ||
            (edge.source === targetId && edge.target === sourceId)
        );

        if (exists) {
            showMessage("This connection already exists.");
            return false;
        }

        edges.push({
            source: sourceId,
            target: targetId,
            weight: 1
        });

        refreshApplication();

        showMessage("Connection created successfully.");

        return true;

    }

    /* ========================================================
       14. RESET NETWORK
       ======================================================== */

    function resetNetwork() {

        generateSampleData();

        refreshApplication();

        showMessage("Default network restored successfully.");

    }

    /* ========================================================
       15. CSV EXPORT
       ======================================================== */

    function exportCSV() {

        if (!window.MatrixEngine) {
            showMessage("Matrix engine is unavailable.");
            return;
        }

        const csv = MatrixEngine.exportMatrixCSV(
            nodes,
            matrix
        );

        if (!csv) {
            showMessage("Unable to export the matrix.");
            return;
        }

        const blob = new Blob(
            [csv],
            { type: "text/csv;charset=utf-8;" }
        );

        const url = URL.createObjectURL(blob);

        const link = document.createElement("a");

        link.href = url;
        link.download = "social-network-adjacency-matrix.csv";

        document.body.appendChild(link);
        link.click();
        link.remove();

        URL.revokeObjectURL(url);

        showMessage("CSV file exported successfully.");

    }

    /* ========================================================
       16. APPLICATION REFRESH
       ======================================================== */

    function refreshApplication() {

        performAnalysis();

        updateStatistics();

        renderMatrix();

        renderFindings();

        renderNodeOptions();

        updateGraph();

    }

    /* ========================================================
       17. EVENT LISTENERS
       ======================================================== */

    function initializeEvents() {

        /* Export matrix */

        if (elements.exportMatrix) {

            elements.exportMatrix.addEventListener(
                "click",
                exportCSV
            );

        }

        /* Refresh graph */

        if (elements.refreshGraph) {

            elements.refreshGraph.addEventListener(
                "click",
                () => {

                    if (graph) {
                        graph.refresh();
                    }

                    refreshApplication();

                    showMessage("Network analysis refreshed.");

                }
            );

        }

        /* Reset graph layout */

        if (elements.resetGraph) {

            elements.resetGraph.addEventListener(
                "click",
                () => {

                    if (graph) {
                        graph.refresh();
                    }

                    showMessage("Graph layout restored.");

                }
            );

        }

        /* Add node form */

        if (elements.nodeForm) {

            elements.nodeForm.addEventListener(
                "submit",
                event => {

                    event.preventDefault();

                    const input = elements.newNodeName;

                    if (addNode(input.value)) {
                        input.value = "";
                    }

                }
            );

        }

        /* Create connection form */

        if (elements.connectionForm) {

            elements.connectionForm.addEventListener(
                "submit",
                event => {

                    event.preventDefault();

                    addConnection(
                        elements.sourceNode.value,
                        elements.targetNode.value
                    );

                    elements.connectionForm.reset();

                }
            );

        }

        /* Restore default network */

        if (elements.resetNetwork) {

            elements.resetNetwork.addEventListener(
                "click",
                resetNetwork
            );

        }

        /* Mobile sidebar */

        if (elements.menuToggle && elements.sidebar) {

            elements.menuToggle.addEventListener(
                "click",
                () => {
                    elements.sidebar.classList.toggle("open");
                }
            );

        }

        /* Close sidebar after navigation */

        document.querySelectorAll(".nav-link").forEach(link => {

            link.addEventListener("click", () => {

                document.querySelectorAll(".nav-link").forEach(item => {
                    item.classList.remove("active");
                });

                link.classList.add("active");

                if (elements.sidebar) {
                    elements.sidebar.classList.remove("open");
                }

            });

        });

        /* Project information */

        if (elements.themeInfo) {

            elements.themeInfo.addEventListener(
                "click",
                () => {
                    showMessage(
                        `${CONFIG.appName} | Version ${CONFIG.version} | Educational Demo`
                    );
                }
            );

        }

    }

    /* ========================================================
       18. LOADING SCREEN
       ======================================================== */

    function hideLoader() {

        const loader = elements.loader ||
            document.getElementById("loader");

        if (loader) {
            loader.classList.add("hidden");
        }

    }

    /* ========================================================
       19. INITIALIZATION
       ======================================================== */

    function initialize() {

        initializeElements();

        try {

            generateSampleData();

            performAnalysis();

            initializeGraph();

            updateStatistics();

            renderMatrix();

            renderFindings();

            renderNodeOptions();

            initializeEvents();

            console.log(
                `${CONFIG.appName} v${CONFIG.version} initialized successfully.`
            );

            showMessage("Network intelligence system ready.");

        } catch (error) {

            console.error(
                "Application initialization failed:",
                error
            );

            showMessage(
                "Some application modules could not be initialized. Check the browser console."
            );

        } finally {

            // Always remove the loading screen.
            hideLoader();

        }

    }

    /* ========================================================
       20. PUBLIC API
       ======================================================== */

    return {

        initialize,

        refresh: refreshApplication,

        reset: resetNetwork,

        addNode,

        addConnection,

        exportCSV,

        getNodes: () => [...nodes],

        getEdges: () => [...edges],

        getAnalysis: () => analysis

    };

})();

/* ============================================================
   21. START APPLICATION
   ============================================================ */

if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        App.initialize,
        { once: true }
    );

} else {

    App.initialize();

}

/* ============================================================
   END OF SOCIAL NETWORK INTELLIGENCE
   ============================================================ */


"use strict";

/* ==========================================
   SOCIAL NETWORK INTELLIGENCE
   GRAPH VISUALISATION ENGINE
   ========================================== */

const GraphRenderer = (() => {
    const instances = new WeakMap();

    const COLORS = {
        background: "#080d1a",
        grid: "rgba(100, 130, 190, 0.07)",
        edge: "rgba(76, 125, 255, 0.42)",
        edgeHighlight: "#8b9cff",
        node: "#5b8cff",
        nodeGlow: "rgba(77, 130, 255, 0.35)",
        selected: "#c18cff",
        text: "#dce7ff",
        muted: "#7585a8"
    };

    function create(canvas) {
        if (!(canvas instanceof HTMLCanvasElement)) {
            throw new Error("A valid canvas element is required.");
        }

        const ctx = canvas.getContext("2d");

        if (!ctx) {
            throw new Error("Canvas rendering is not supported.");
        }

        const state = {
            canvas,
            ctx,
            nodes: [],
            edges: [],
            positions: new Map(),
            width: 0,
            height: 0,
            dpr: 1,
            draggedNode: null,
            hoveredNode: null,
            pointerDown: false,
            animationFrame: null,
            resizeObserver: null
        };

        function resize() {
            const rect = canvas.getBoundingClientRect();

            state.width = Math.max(rect.width, 300);
            state.height = Math.max(rect.height, 250);
            state.dpr = Math.min(window.devicePixelRatio || 1, 2);

            canvas.width = Math.round(state.width * state.dpr);
            canvas.height = Math.round(state.height * state.dpr);

            ctx.setTransform(
                state.dpr,
                0,
                0,
                state.dpr,
                0,
                0
            );

            draw();
        }

        function createPositions() {
            const count = state.nodes.length;

            if (!count) return;

            const centerX = state.width / 2;
            const centerY = state.height / 2;

            const radius = Math.min(
                state.width * 0.34,
                state.height * 0.35
            );

            state.nodes.forEach((node, index) => {
                if (state.positions.has(node.id)) return;

                const angle =
                    (Math.PI * 2 * index) / count - Math.PI / 2;

                const spread = count === 1 ? 0 : radius;

                state.positions.set(node.id, {
                    x: centerX + Math.cos(angle) * spread,
                    y: centerY + Math.sin(angle) * spread
                });
            });

            // Keep existing nodes inside the resized canvas.
            state.nodes.forEach(node => {
                const position = state.positions.get(node.id);

                if (!position) return;

                position.x = Math.max(
                    35,
                    Math.min(state.width - 35, position.x)
                );

                position.y = Math.max(
                    35,
                    Math.min(state.height - 35, position.y)
                );
            });
        }

        function drawGrid() {
            const spacing = 35;

            ctx.save();
            ctx.strokeStyle = COLORS.grid;
            ctx.lineWidth = 1;

            for (let x = 0; x < state.width; x += spacing) {
                ctx.beginPath();
                ctx.moveTo(x, 0);
                ctx.lineTo(x, state.height);
                ctx.stroke();
            }

            for (let y = 0; y < state.height; y += spacing) {
                ctx.beginPath();
                ctx.moveTo(0, y);
                ctx.lineTo(state.width, y);
                ctx.stroke();
            }

            ctx.restore();
        }

        function getNodePosition(id) {
            return state.positions.get(id);
        }

        function drawEdges() {
            ctx.save();

            state.edges.forEach(edge => {
                const source = getNodePosition(edge.source);
                const target = getNodePosition(edge.target);

                if (!source || !target) return;

                const gradient = ctx.createLinearGradient(
                    source.x,
                    source.y,
                    target.x,
                    target.y
                );

                gradient.addColorStop(0, "rgba(91, 140, 255, 0.65)");
                gradient.addColorStop(1, "rgba(177, 111, 255, 0.45)");

                ctx.beginPath();
                ctx.moveTo(source.x, source.y);
                ctx.lineTo(target.x, target.y);

                ctx.strokeStyle = gradient;
                ctx.lineWidth = 1.5;
                ctx.stroke();

                // Small glowing point at the centre of each connection.
                const middleX = (source.x + target.x) / 2;
                const middleY = (source.y + target.y) / 2;

                ctx.beginPath();
                ctx.arc(middleX, middleY, 2, 0, Math.PI * 2);
                ctx.fillStyle = "rgba(126, 153, 255, 0.7)";
                ctx.fill();
            });

            ctx.restore();
        }

        function drawNode(node) {
            const position = getNodePosition(node.id);

            if (!position) return;

            const isHovered = state.hoveredNode === node.id;
            const isDragged = state.draggedNode === node.id;
            const radius = isHovered || isDragged ? 12 : 9;

            ctx.save();

            // Outer glow.
            ctx.beginPath();
            ctx.arc(position.x, position.y, radius + 9, 0, Math.PI * 2);

            const glow = ctx.createRadialGradient(
                position.x,
                position.y,
                2,
                position.x,
                position.y,
                radius + 10
            );

            glow.addColorStop(0, COLORS.nodeGlow);
            glow.addColorStop(1, "rgba(77, 130, 255, 0)");

            ctx.fillStyle = glow;
            ctx.fill();

            // Main node.
            ctx.beginPath();
            ctx.arc(position.x, position.y, radius, 0, Math.PI * 2);

            const fill = ctx.createLinearGradient(
                position.x - radius,
                position.y - radius,
                position.x + radius,
                position.y + radius
            );

            fill.addColorStop(0, "#8baaff");
            fill.addColorStop(1, isHovered ? COLORS.selected : COLORS.node);

            ctx.fillStyle = fill;
            ctx.fill();

            ctx.strokeStyle = "rgba(220, 230, 255, 0.8)";
            ctx.lineWidth = 1.2;
            ctx.stroke();

            // Node label.
            ctx.font = "11px Inter, sans-serif";
            ctx.textAlign = "center";
            ctx.textBaseline = "top";
            ctx.fillStyle = isHovered ? "#ffffff" : COLORS.text;

            const label = String(node.name || node.id);

            ctx.fillText(
                label.length > 15 ? label.slice(0, 13) + "…" : label,
                position.x,
                position.y + radius + 8
            );

            ctx.restore();
        }

        function draw() {
            ctx.clearRect(0, 0, state.width, state.height);

            ctx.fillStyle = COLORS.background;
            ctx.fillRect(0, 0, state.width, state.height);

            drawGrid();
            drawEdges();

            state.nodes.forEach(drawNode);
        }

        function getPointerPosition(event) {
            const rect = canvas.getBoundingClientRect();

            return {
                x: event.clientX - rect.left,
                y: event.clientY - rect.top
            };
        }

        function findNodeAt(x, y) {
            for (let i = state.nodes.length - 1; i >= 0; i--) {
                const node = state.nodes[i];
                const position = getNodePosition(node.id);

                if (!position) continue;

                const distance = Math.hypot(
                    x - position.x,
                    y - position.y
                );

                if (distance <= 18) return node;
            }

            return null;
        }

        function handlePointerDown(event) {
            const pointer = getPointerPosition(event);
            const node = findNodeAt(pointer.x, pointer.y);

            if (!node) return;

            state.pointerDown = true;
            state.draggedNode = node.id;

            canvas.setPointerCapture(event.pointerId);
            canvas.style.cursor = "grabbing";

            draw();
        }

        function handlePointerMove(event) {
            const pointer = getPointerPosition(event);

            if (state.draggedNode !== null && state.pointerDown) {
                const position = getNodePosition(state.draggedNode);

                if (position) {
                    position.x = Math.max(
                        20,
                        Math.min(state.width - 20, pointer.x)
                    );

                    position.y = Math.max(
                        20,
                        Math.min(state.height - 20, pointer.y)
                    );
                }

                draw();
                return;
            }

            const node = findNodeAt(pointer.x, pointer.y);
            const nextHovered = node ? node.id : null;

            if (state.hoveredNode !== nextHovered) {
                state.hoveredNode = nextHovered;
                canvas.style.cursor = node ? "grab" : "default";
                draw();
            }
        }

        function handlePointerUp() {
            state.pointerDown = false;
            state.draggedNode = null;
            canvas.style.cursor = state.hoveredNode ? "grab" : "default";
            draw();
        }

        function handlePointerLeave() {
            if (!state.pointerDown) {
                state.hoveredNode = null;
                canvas.style.cursor = "default";
                draw();
            }
        }

        canvas.addEventListener("pointerdown", handlePointerDown);
        canvas.addEventListener("pointermove", handlePointerMove);
        canvas.addEventListener("pointerup", handlePointerUp);
        canvas.addEventListener("pointercancel", handlePointerUp);
        canvas.addEventListener("pointerleave", handlePointerLeave);

        if ("ResizeObserver" in window) {
            state.resizeObserver = new ResizeObserver(resize);
            state.resizeObserver.observe(canvas);
        } else {
            window.addEventListener("resize", resize);
        }

        resize();

        return {
            update(nodes, edges) {
                state.nodes = Array.isArray(nodes) ? nodes : [];
                state.edges = Array.isArray(edges) ? edges : [];

                // Remove positions for deleted nodes.
                const activeIds = new Set(
                    state.nodes.map(node => node.id)
                );

                for (const id of state.positions.keys()) {
                    if (!activeIds.has(id)) {
                        state.positions.delete(id);
                    }
                }

                createPositions();
                draw();
            },

            draw,

            refresh() {
                state.positions.clear();
                createPositions();
                draw();
            },

            destroy() {
                if (state.resizeObserver) {
                    state.resizeObserver.disconnect();
                } else {
                    window.removeEventListener("resize", resize);
                }

                canvas.removeEventListener("pointerdown", handlePointerDown);
                canvas.removeEventListener("pointermove", handlePointerMove);
                canvas.removeEventListener("pointerup", handlePointerUp);
                canvas.removeEventListener("pointercancel", handlePointerUp);
                canvas.removeEventListener("pointerleave", handlePointerLeave);

                if (state.animationFrame) {
                    cancelAnimationFrame(state.animationFrame);
                }

                instances.delete(canvas);
            }
        };
    }

    function createRenderer(canvas) {
        if (instances.has(canvas)) {
            instances.get(canvas).destroy();
        }

        const renderer = create(canvas);
        instances.set(canvas, renderer);

        return renderer;
    }

    return {
        create: createRenderer
    };
})();

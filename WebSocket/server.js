const WebSocket = require("ws");

const wss = new WebSocket.Server({ port: 8080 });

wss.on("connection", (ws) => {
    console.log("Client connecté");

    ws.on("message", (message) => {
        // نبعت الرسالة لكل الناس
        wss.clients.forEach((client) => {
            if (client.readyState === WebSocket.OPEN) {
                client.send(message.toString());
            }
        });
    });

    ws.on("close", () => {
        console.log("Client déconnecté");
    });
});

console.log("WebSocket server khadam 3la port 8080");

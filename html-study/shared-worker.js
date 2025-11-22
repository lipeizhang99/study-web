const ports = [];

onconnect = function (e) {
    const port = e.ports[0];
    ports.push(port);

    port.onmessage = (event) => {
        // 转发给所有端口（广播）
        ports.forEach(p => p.postMessage(event.data));
    };

    port.start();
};

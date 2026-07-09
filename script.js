let intervalId = null;
let ipESP = "";

function conectarESP() {
    // Pega o IP digitado pelo usuário
    ipESP = document.getElementById('espIP').value.trim();
    const statusDiv = document.getElementById('status');
    
    if (!ipESP) {
        alert("Por favor, digite o IP do ESP8266!");
        return;
    }

    // Limpa intervalos anteriores se existirem
    if (intervalId) clearInterval(intervalId);

    statusDiv.className = "status conectado";
    statusDiv.innerText = "Conectado ao IP: " + ipESP;

    // Inicia a busca de dados a cada 300ms
    intervalId = setInterval(buscarDados, 300);
}

function buscarDados() {
    const statusDiv = document.getElementById('status');
    
    // Faz a requisição HTTP direto para o IP do seu circuito na rede local
    fetch(`http://${ipESP}/dados`)
        .then(response => {
            if (!response.ok) throw new Error("Erro na resposta do ESP");
            return response.json();
        })
        .then(data => {
            document.getElementById('alturaAgua').style.height = data.porcentagem + '%';
            document.getElementById('percentual').innerText = data.porcentagem;
            document.getElementById('adc').innerText = data.raw;
        })
        .catch(err => {
            console.error('Falha ao ler dados do ESP8266:', err);
            statusDiv.className = "status desconectado";
            statusDiv.innerText = "Erro de Comunicação. Verifique o IP e a Rede!";
            if (intervalId) clearInterval(intervalId);
        });
}
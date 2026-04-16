let detectados = localStorage.getItem("detectados") || 0;
let suspeitos = localStorage.getItem("suspeitos") || 0;

// Atualiza valores ao carregar
window.onload = function () {
    atualizarTela();

    if (localStorage.getItem("logado") === "true") {
        mostrarSecao("inicio");
    } else {
        mostrarSecao("login");
    }
};

function mostrarSecao(secao) {
    let secoes = document.querySelectorAll(".secao");
    secoes.forEach(s => s.style.display = "none");

    document.getElementById(secao).style.display = "block";
}

function detectar() {
    detectados++;
    suspeitos++;

    salvarDados();
    atualizarTela();
    gerarGrafico();

    alert("⚠️ Dispositivo suspeito detectado!");
}

function salvarDados() {
    localStorage.setItem("detectados", detectados);
    localStorage.setItem("suspeitos", suspeitos);
}

function atualizarTela() {
    document.getElementById("detectados").innerText = detectados;
    document.getElementById("suspeitos").innerText = suspeitos;

    document.getElementById("relDetectados").innerText = detectados;
    document.getElementById("relSuspeitos").innerText = suspeitos;
}


let chart;

function gerarGrafico() {
    let ctx = document.getElementById("grafico").getContext("2d");

    if (chart) {
        chart.destroy();
    }

    chart = new Chart(ctx, {
        type: "bar",
        data: {
            labels: ["Detectados", "Suspeitos"],
            datasets: [{
                label: "Dados",
                data: [detectados, suspeitos],
                backgroundColor: ["green", "red"]
            }]
        }
    });
}

function login() {
    let usuario = document.getElementById("usuario").value;
    let senha = document.getElementById("senha").value;

    if (usuario === "admin" && senha === "123") {
        localStorage.setItem("logado", "true");
        alert("✅ Login realizado!");
        mostrarSecao("inicio");
    } else {
        alert("❌ Dados incorretos!");
    }
}

function logout() {
    localStorage.removeItem("logado");
    alert("Você saiu!");
    mostrarSecao("login");
}

function limparDados() {
    localStorage.clear();
    detectados = 0;
    suspeitos = 0;

    atualizarTela();
    gerarGrafico();

    alert("Dados apagados!");
}

function gerarPDF() {
    const { jsPDF } = window.jspdf;
    let doc = new jsPDF();

    doc.text("Relatório VisionShield", 20, 20);
    doc.text("Dispositivos detectados: " + detectados, 20, 40);
    doc.text("Acessos suspeitos: " + suspeitos, 20, 50);

    doc.save("relatorio.pdf");
}
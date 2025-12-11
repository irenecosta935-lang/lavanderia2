const PRECOS_SERVICO = {
    'lavar': 8.00,
    'secar': 5.00,
    'passar': 10.00,
    'pacote-completo': 18.00 // Lavar, secar, passar [cite: 52]
};


let itensOrdem = [];



document.addEventListener('DOMContentLoaded', () => {
  
    document.getElementById('btn-adicionar').addEventListener('click', adicionarPeca);
    
   
    document.getElementById('btn-registrar').addEventListener('click', registrarOrdem);
});




function adicionarPeca() {
    const tipo = document.getElementById('tipo-peca').value.trim();
    const servicoId = document.getElementById('servico-desejado').value;
    const servicoNome = document.getElementById('servico-desejado').options[document.getElementById('servico-desejado').selectedIndex].text;
    
    if (!tipo || !servicoId) {
        alert('Por favor, preencha o tipo da peça e selecione o serviço.');
        return;
    }

    const preco = PRECOS_SERVICO[servicoId];  

   
    const novoItem = {
        tipoPeca: tipo,
        servicoId: servicoId,
        servicoNome: servicoNome,
        preco: preco
    };

    itensOrdem.push(novoItem);
    
   
    document.getElementById('tipo-peca').value = '';
    document.getElementById('servico-desejado').value = '';

    
    atualizarTabelaEtotal();
}


function removerItem(index) {
    itensOrdem.splice(index, 1); // Remove o item da lista
    atualizarTabelaEtotal();
}


function calcularTotal() {
    let total = 0;
    
  
    total = itensOrdem.reduce((soma, item) => soma + item.preco, 0);

    const MIN_ITENS_PARA_DESCONTO = 5;
    const PERCENTUAL_DESCONTO = 0.10; // 10%
    
    if (itensOrdem.length >= MIN_ITENS_PARA_DESCONTO) {
        const desconto = total * PERCENTUAL_DESCONTO;
        total -= desconto;
        console.log(`Desconto de ${PERCENTUAL_DESCONTO * 100}% aplicado!`);
    }

    return total;
}


function atualizarTabelaEtotal() {
    const listaItensTbody = document.getElementById('lista-itens');
    listaItensTbody.innerHTML = ''; // Limpa a tabela

    itensOrdem.forEach((item, index) => {
        const novaLinha = listaItensTbody.insertRow();
        
        novaLinha.insertCell(0).textContent = item.tipoPeca;
        novaLinha.insertCell(1).textContent = item.servicoNome;
        novaLinha.insertCell(2).textContent = item.preco.toFixed(2);
       
        const cellAcao = novaLinha.insertCell(3);
        const btnRemover = document.createElement('button');
        btnRemover.textContent = 'Remover';
        btnRemover.className = 'btn-remover';
      
        btnRemover.onclick = () => removerItem(index);
        cellAcao.appendChild(btnRemover);
    });

    const totalCalculado = calcularTotal();
    document.getElementById('total-valor').textContent = `R$ ${totalCalculado.toFixed(2)}`;
}


function registrarOrdem() {
    const cliente = document.getElementById('cliente').value.trim();
    const telefone = document.getElementById('telefone').value.trim();
    
    if (!cliente || !telefone || itensOrdem.length === 0) {
        alert('Por favor, preencha os dados do cliente e adicione pelo menos uma peça para registrar a ordem.');
        return;
    }
    
   
    const ordemFinal = {
        cliente: { nome: cliente, telefone: telefone },
        itens: itensOrdem,
        total: calcularTotal()
    };
    
    console.log("Ordem de Serviço Finalizada:", ordemFinal);

    alert(`Ordem de Serviço Registrada com Sucesso!\nCliente: ${cliente}\nTotal: R$ ${ordemFinal.total.toFixed(2)}`);
    
    
    itensOrdem = [];
    document.getElementById('cliente').value = '';
    document.getElementById('telefone').value = '';
    atualizarTabelaEtotal();
}
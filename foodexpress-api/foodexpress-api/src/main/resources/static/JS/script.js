document.addEventListener('DOMContentLoaded', () => {
    let carrinho = [];

    // Elementos do DOM
    const btnCarrinho = document.getElementById('btn-carrinho');
    const modalCarrinho = document.getElementById('modal-carrinho');
    const closeBtn = document.querySelector('.close-btn');
    const listaCarrinho = document.getElementById('lista-carrinho');
    const carrinhoTotal = document.getElementById('carrinho-total');
    const btnCheckout = document.getElementById('btn-checkout');
    const pratos = document.querySelectorAll('.add-carrinho');

    // Funções de Lógica do Carrinho (adicionarItem, atualizarCarrinho, removerItem, renderizarItensCarrinho)
    // ... (As funções são as mesmas da resposta anterior para manter a funcionalidade) ...

    function atualizarCarrinho() {
        // [Lógica para calcular itens e total]
        const totalItens = carrinho.reduce((sum, item) => sum + item.quantidade, 0);
        const totalValor = carrinho.reduce((sum, item) => sum + (item.preco * item.quantidade), 0);
        btnCarrinho.textContent = `Carrinho (${totalItens})`;
        carrinhoTotal.textContent = `R$ ${totalValor.toFixed(2).replace('.', ',')}`;
        renderizarItensCarrinho();
        btnCheckout.disabled = carrinho.length === 0;
    }
    
    function adicionarItem(nome, preco) {
        // [Lógica para adicionar item]
        const itemExistente = carrinho.find(item => item.nome === nome);
        if (itemExistente) { itemExistente.quantidade++; } 
        else { carrinho.push({ nome: nome, preco: preco, quantidade: 1 }); }
        atualizarCarrinho();
        alert(`"${nome}" adicionado!`);
    }

    function renderizarItensCarrinho() {
        // [Lógica para criar <li> dos itens]
        listaCarrinho.innerHTML = '';
        if (carrinho.length === 0) {
            listaCarrinho.innerHTML = '<li class="carrinho-vazio">Seu carrinho está vazio.</li>';
            return;
        }
        carrinho.forEach((item, index) => {
            const li = document.createElement('li');
            li.innerHTML = `<span>${item.nome} (${item.quantidade}x)</span><span>R$ ${(item.preco * item.quantidade).toFixed(2).replace('.', ',')}</span><button class="remover-item" data-index="${index}">Remover</button>`;
            listaCarrinho.appendChild(li);
        });
        document.querySelectorAll('.remover-item').forEach(button => {
            button.addEventListener('click', (e) => { removerItem(parseInt(e.target.dataset.index)); });
        });
    }

    function removerItem(index) {
        carrinho.splice(index, 1);
        atualizarCarrinho();
    }


    // Event Listeners (Abrir/Fechar Modal, Adicionar Item)
    pratos.forEach(button => {
        button.addEventListener('click', (e) => {
            const pratoDiv = e.target.closest('.prato');
            adicionarItem(pratoDiv.dataset.nome, parseFloat(pratoDiv.dataset.preco));
        });
    });
    btnCarrinho.addEventListener('click', () => { modalCarrinho.style.display = 'block'; });
    closeBtn.addEventListener('click', () => { modalCarrinho.style.display = 'none'; });
    window.addEventListener('click', (event) => {
        if (event.target === modalCarrinho) { modalCarrinho.style.display = 'none'; }
    });


    // SIMULAÇÃO DE CHECKOUT: PONTO DE INTEGRAÇÃO COM SPRING BOOT
    btnCheckout.addEventListener('click', () => {
        if (carrinho.length > 0) {
            const total = carrinho.reduce((sum, item) => sum + (item.preco * item.quantidade), 0);
            
            // **AQUI OCORRERIA A CHAMADA AJAX PARA O SPRING BOOT:**
            /*
            fetch('/api/pedidos/finalizar', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ itens: carrinho, total: total })
            })
            .then(response => response.json())
            .then(data => {
                // Se sucesso (200), exibir mensagem
                alert('Pedido Finalizado! Código: ' + data.pedidoId);
                carrinho = [];
                modalCarrinho.style.display = 'none';
                atualizarCarrinho();
            })
            .catch(error => {
                alert('Erro ao processar pedido. Tente novamente.');
            });
            */

            // SIMULAÇÃO PURO JS:
            alert(`
                Pedido Finalizado com Sucesso!
                Total: R$ ${total.toFixed(2).replace('.', ',')}
                
                (Status: Enviado ao Backend Spring Boot para persistência no DB.)
            `);

            // Limpa o carrinho após a simulação
            carrinho = [];
            modalCarrinho.style.display = 'none';
            atualizarCarrinho();
        }
    });

    atualizarCarrinho();
});
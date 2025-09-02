$(document).ready(function() {

    $("#btn-buscar-ativo").click(function() {
        const tickerInput = $("#ativo").val() || '';
        const ticker = tickerInput.trim();
        const $botao = $(this);

        if (!ticker) {
            alert('Digite o símbolo do ativo (ex: BTC) antes de buscar.');
            return;
        }

        const symbol = ticker.toUpperCase().endsWith('USDT') ? ticker.toUpperCase() : ticker.toUpperCase() + 'USDT';
        const endpoint = `https://api.binance.com/api/v3/ticker/price?symbol=${symbol}`;

        // Mostrar spinner
        $botao.find('i').addClass('d-none');
        $botao.find('span').removeClass('d-none');

        fetch(endpoint)
            .then(function(response) {
                if (!response.ok) {
                    return response.json().then(function(err) {
                        throw new Error(err.msg || response.statusText || 'Erro na API');
                    }).catch(function() {
                        throw new Error(response.statusText || 'Erro na requisição');
                    });
                }
                return response.json();
            })
            .then(function(json) {
                const price = json && json.price;
                if (price === undefined) {
                    throw new Error('Ativo não encontrado ou resposta inválida');
                }
                $("#preco-atual").val(price);
            })
            .catch(function(erro) {
                alert('Ocorreu um erro ao buscar o ativo: ' + (erro && erro.message ? erro.message : erro));
                console.error(erro);
            })
            .finally(function() {
                setTimeout(function() {
                    $botao.find('i').removeClass('d-none');
                    $botao.find('span').addClass('d-none');
                }, 1000);
            });
    });

    
    $('#formulario-pedido').on('submit', function(evento) {
        evento.preventDefault();

        const nome = $('#nome').val() ? $('#nome').val().trim() : '';
        if (nome.length === 0) {
            alert('Por favor, digite o nome.');
            $('#nome').focus();
            return;
        }

            const dados = {
            nome: nome,
            sobrenome: $('#sobrenome').val(),
            email: $('#email').val(),
            ativo: $('#ativo').val(),
            precoAtual: $('#preco-atual').val(),
            precoAlvo: $('#preco-alvo').val(),
            qtd: $('#qtd').val()
        };

        console.log('Enviando pedido:', dados);
        alert('Ordem enviada (simulação). Verifique o console para os dados.');
    });
});
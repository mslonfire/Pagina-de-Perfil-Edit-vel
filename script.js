const editar = document.getElementById('editar');
        const menu = document.getElementById('menu');
        const foto = document.getElementById('foto');
        const nome = document.getElementById('nome');
        const descricao = document.getElementById('descricao');
        
        const inputNome = document.getElementById('inputNome');
        const inputCor = document.getElementById('inputCor');
        const inputDesc = document.getElementById('inputDesc');
        
        const btnNome = document.getElementById('mudarNome');
        const btnCor = document.getElementById('mudarCor');
        const btnDesc = document.getElementById('mudarDesc');

        
        editar.onclick = () => {
            menu.style.display = menu.style.display === 'block' ? 'none' : 'block';
            editar.textContent = menu.style.display === 'block' ? 'Fechar' : 'Editar';
        };

        
        btnNome.onclick = () => {
            const novoNome = prompt('Novo nome:');
            if (novoNome) {
                nome.textContent = novoNome;
                alert('Nome alterado!');
            }
        };

        
        btnCor.onclick = () => {
            const novaCor = prompt('Cor em hex (ex: #ff0000):');
            if (novaCor) {
                foto.style.background = novaCor;
                alert('Cor alterada!');
            }
        };

        
        btnDesc.onclick = () => {
            const novaDesc = prompt('Nova descrição:');
            if (novaDesc) {
                descricao.textContent = novaDesc;
                alert('Descrição alterada!');
            }
        };
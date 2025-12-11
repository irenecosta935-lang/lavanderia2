document.getElementById('loginForm').addEventListener('submit', function(event) {
    event.preventDefault(); 

    const usuario = document.getElementById('usuario').value;
    const senha = document.getElementById('senha').value;


    if (usuario === 'Atendente' && senha === '12345') {
        alert('Login realizado com sucesso! Acessando a Interface Principal...');
        
     
        window.location.href = 'ordem_servico.html'; 
    } else {
        alert('Usuário ou senha inválidos. Tente novamente.');
        document.getElementById('senha').value = ''; 
    }
});
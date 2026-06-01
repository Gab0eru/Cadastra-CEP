//ouvir o evento de quando o usuario sair do campo do cep
document.getElementById("cep").addEventListener("blur", (evento)=> {
    const elemento = evento.target;
    const cepInformado = evento.target.value;

     function salvar(){
        localStorage.setItem('cepSave', cepInformado);
        localStorage.getItem('cepSave');
        }

    //validar o CEP
    if(!(cepInformado.length === 8))
        return;
        
    //fazer a busca no viacep
    fetch(`https://viacep.com.br/ws/${cepInformado}/json/`)
        .then(response => response.json())
        .then(data => {
            if(!data.erro){
                document.getElementById('logradouro').value = data.logradouro;
                document.getElementById('bairro').value = data.bairro;
                document.getElementById('cidade').value = data.localidade;
                document.getElementById('estado').value = data.uf;
            }
            else{
                alert("CEP não encontrado!")
            }
        })
        .catch(error => console.error("Erro ao buscar o CEP", error ));
        
       
});


 //carrega um CEP ja existente
    window.addEventListener("load", () => {
        const cepSalvo = localStorage.getItem("cepSave");
        if(cepSalvo) {
            document.getElementById("cep").value = cepSalvo;
        }
    })

//ouvir o evento de quando o usuario sair do campo do cep
document.getElementById("cep").addEventListener("blur", (evento)=> {

    const cepInformado = evento.target.value;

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

function salvar(){
    const cepInformado = document.getElementById("cep").value;
        localStorage.setItem('cepSave', cepInformado);
        alert("CEP salvo com sucesso!");
    }

    

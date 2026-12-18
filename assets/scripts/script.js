console.log("SkillMatch Web conectado!");

const campoNome = document.getElementById("nome")
const campoEmail = document.getElementById("email");
const campoArea = document.getElementById("area");
const campoExperiencia = document.getElementById("experiencia");
const campoJaTrabalhou = document.querySelectorAll('input[name="ja-trabalhou"]');
const campoHabilidades = document.querySelectorAll('input[name="habilidades"]');


const formulario = document.getElementById("form-candidato");


const perfilCandidato = {
    nome: "",
    email: "",
    areaInteresse: "",
    habilidades: [],
    tempoExperiencia: "",
    jaTrabalhouArea: false
};


formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    console.log("Formulário enviado");

    perfilCandidato.nome = campoNome.value;
    perfilCandidato.email = campoEmail.value;
    perfilCandidato.areaInteresse = campoArea.value;
    perfilCandidato.tempoExperiencia = campoExperiencia.value;
    perfilCandidato.habilidades = [];

    campoHabilidades.forEach(function(campo){
        if (campo.checked) {
            perfilCandidato.habilidades.push(campo.value);
        }
    });

    if (perfilCandidato.habilidades.length === 0) {
        alert("Selecione pelo menos uma habilidade");
        return;
    }

    campoJaTrabalhou.forEach(function(campo) {
    if (campo.checked) {
        perfilCandidato.jaTrabalhouArea = campo.value === "sim";
    }

    console.log(perfilCandidato)
});

    console.log(perfilCandidato)
});
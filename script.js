 document.addEventListener("DOMContentLoaded", function () {
 
    emailjs.init({
        publicKey: "xhWaU4iyEAhQN4Otx"
    });
 
    const formulario = document.getElementById("formContato");
    const retorno = document.getElementById("retornoFormulario");
 
    if (!formulario) {
        console.error("Formulário não encontrado!");
        return;
    }
 
    formulario.addEventListener("submit", function (event) {
        event.preventDefault();
 
        retorno.textContent = "Enviando mensagem...";
 
        emailjs.sendForm(
            "service_uk1hvhl",
            "template_b86qa4d",
            formulario
        )
        .then(function () {
            retorno.textContent = "Mensagem enviada com sucesso! ❤️";
            formulario.reset();
        })
        .catch(function (erro) {
            console.error("Erro ao enviar:", erro);
            retorno.textContent = "Não foi possível enviar. Tente novamente.";
        });
 
    });
 
});



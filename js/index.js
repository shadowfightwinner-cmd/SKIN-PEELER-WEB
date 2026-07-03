  function salvarNome(){
     let nome = document.getElementById("nome").value
        localStorage.setItem("nomeUsuario", nome);
   }

   function salvarMensagem(){
     let mensagem = document.getElementById("mensagem").value
        localStorage.setItem("mensagemUsuario", mensagem);
   }

   function tocarAudio(){
      var audio = document.getElementById("audio");
      audio.play();
      alert("i see you");
   }

   

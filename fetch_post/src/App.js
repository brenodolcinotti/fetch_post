export default function App(){

  const addUser = async () => {
    try{
      const response = await fetch("http://localhost:3000/users", // await da um tempo, ou seja, aguardar alguns segundos ate o servidor responder se nao chegar a resposta segue o servidor
        {
          method : "POST", // parametro de post
          headers : {"Content-Type":"application/json"}, // um parametro recebe um chave-valor em formato json
          body : JSON.stringify({"name":"Ronaldo Gaúcho", "email":"ronaldinhogaucho@gmail.com"}) // o corpo da mensagem para ser cadastrado, o "stringify" faz a conversao de caracteres dentro das chaves para json
        }
      )
      const data = await response.json();
      console.log("Usúario criado:", data); // resposta do fetch 
    }catch(error){
      console.error("ERROR: error ao adicionar", error);
    }
  }

  return <button onClick={addUser}>Adicionar</button>
}
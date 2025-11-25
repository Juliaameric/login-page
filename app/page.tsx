export default function Home(){
  return(
    <section>
      <div className="imagem">
        <img src="login.png" alt="" />
      </div>
      <div className="formulario">
        <form action="">
          <div className="logoTexto">
<h2>Sistema de Login </h2>
</div>
<label htmlFor="usuarios">Usuarios</label>
<input type="text"  name="usuario" placeholder="digite seu usuario"/>
<label htmlFor="senha">senha</label>
<input type="password" name="senha" placeholder="digite sua senha" />
<button>entrar</button>
<a href="/"> nao tem uma conta? cadastre-se</a>
        </form>
        </div>
    </section>
  );
}
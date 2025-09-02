class Livro {
  private titulo: string;
  private autor: string;
  private paginas: number;

  constructor(titulo: string, autor: string, paginas: number) {
    this.titulo = titulo;
    this.autor = autor;
    this.paginas = paginas;
  }

  public ler(): void {
    console.log(
      `Lendo o livro "${this.titulo}" de ${this.autor}, que tem ${this.paginas} páginas.`
    );
  }

  public exibirDetalhes(): void {
    console.log(
      `Título: ${this.titulo}, Autor: ${this.autor}, Páginas: ${this.paginas}`
    );
  }
}

export default Livro;

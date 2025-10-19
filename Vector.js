class Vector {

  constructor(...coordenadas) {
    if (coordenadas.length === 0) {
      console.log("Insira as Coordenadas do vetor!")
      return
    }

    this.dim = coordenadas.length
    this.coordenadas = coordenadas

  }

  get(i) {
    return this.coordenadas[i]
  }

print() {
  console.log(`(${this.coordenadas.join(", ")})`);
}






}

module.exports = Vector;
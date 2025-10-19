class Matrix {

  constructor(rows, cols, elements) {
    if (!Number.isInteger(rows) || !Number.isInteger(cols) || rows <= 0 || cols <= 0) { // Restringe a construção para apenas linhas e colunas inteiras e positivas
      console.log(`Linhas e colunas devem ser números inteiros positivos!`)
      return;
    }
    this.rows = rows
    this.cols = cols
    

    let checkRows = true
    let checkCols = true
    // flags para restrição dos elementos da matriz

    if (elements.length !== rows) {
      console.log(`Número de linhas inválido! Essa matriz precisa de ${rows} linhas.`)
      checkRows = false
      return;
    }
    // checa se os elementos da matriz correspondem com o número de linhas

    for (let i = 0; i < elements.length; i++) {
        if (elements[i].length !== cols) {
      console.log(`Número de colunas inválido na linha ${i}! Cada linha precisa ter ${cols} colunas.`)
      checkCols = false
      return;
        }
    }
    // o mesmo só que para as colunas, for pra poder checar os elementos dentro da array

    if (checkRows && checkCols) {
        this.elements = elements
    }
    // vai checar as flags pra ver se ainda tão verdadeiras e então construir os elementos
}

  get(i, j) {
     if (!this.elements) {
    console.log(`Essa matriz está inválida, não é possível acessar o valor.`)
    return;
  }
    if (!Number.isInteger(i) || !Number.isInteger(j) || i < 0 || j < 0 || i >= this.rows || j >= this.cols) { // natural e compatíveis com a matriz
    console.log(`Índices incompatíveis com a matriz, não é possível acessar o valor.`)
    return;
  }
    return this.elements[i][j];

  }

  set(i, j, value) {
    if (!this.elements) {
    console.log(`Essa matriz está inválida, não é possível atribuir valores.`)
    return;
  }
   if (!Number.isInteger(i) || !Number.isInteger(j) || i < 0 || j < 0 || i >= this.rows || j >= this.cols) { 
    console.log(`Índices incompatíveis com a matriz, não é possível atribuir valores.`)
    return;
  }
  this.elements[i][j] = value;
}
  
  

 print() {
    if (!this.elements) {
      console.log(`Essa matriz está inválida, não é possível visualizar.`)
      return;
    }
    console.table(this.elements);
}

  // função de print para visualizar a matriz com um "console.table", ela também checa se os elementos foram construídos

}


module.exports = Matrix;
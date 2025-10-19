const Matrix = require("./Matrix");
const Vector = require("./Vector");

class LinearAlgebra {

    // Método para transpor uma matriz ou vetor
    static transpose(obj) {
        
        // Se for uma matriz, inverte linhas e colunas
        if (obj instanceof Matrix) {
            if (!obj.elements) {
        console.log("Essa matriz está inválida, não é possível transpor.");
        return;
            }

            let newElements = [];
            for (let j = 0; j < obj.cols; j++) { // percorre colunas
                let row = [];
                for (let i = 0; i < obj.rows; i++) { // percorre linhas
                    row.push(obj.get(i, j)); // troca posição (i,j) por (j,i)
                }
                newElements.push(row);
            }
            return new Matrix(obj.cols, obj.rows, newElements);
        }

        // Se for um vetor, apenas muda orientação (row → column ou column → row)
        if (obj instanceof Vector) {
            if (!obj.elements) {
        console.log("Esse vetor está inválido, não é possível transpor.");
        return;
            }

            let newOrientation = obj.orientation === "row" ? "column" : "row";

            // Caso vetor linha → vetor coluna
            if (obj.orientation === "row") {
                let colElements = obj.elements.map(e => [e]);
                return new Vector(obj.dim, colElements, newOrientation);
            }
            // Caso vetor coluna → vetor linha
            else {
                let rowElements = obj.elements.map(e => e[0]);
                return new Vector(obj.dim, rowElements, newOrientation);
            }
        }

        // Caso não seja matriz nem vetor
        console.log("Objeto inválido para transposição");
        return;
    }

    // Método para somar duas matrizes ou dois vetores
    static sum(a, b) {
        // Soma de matrizes
        if (a instanceof Matrix && b instanceof Matrix) {
            if (!a.elements || !b.elements) {
            console.log("Uma das matrizes está inválida, não é possível somar.");
            return;
        }

            if (a.rows !== b.rows || a.cols !== b.cols) {
                console.log("As matrizes devem ter as mesmas dimensões para soma");
                return;
            }

            let newElements = [];
            for (let i = 0; i < a.rows; i++) {
                let row = [];
                for (let j = 0; j < a.cols; j++) {
                    row.push(a.get(i, j) + b.get(i, j)); // soma elemento a elemento
                }
                newElements.push(row);
            }

            return new Matrix(a.rows, a.cols, newElements);
        }

        // Soma de vetores
        if (a instanceof Vector && b instanceof Vector) {
            if (!a.elements || !b.elements) {
            console.log("Um dos vetores está inválido, não é possível somar.");
            return;
        }

            if (a.dim !== b.dim || a.orientation !== b.orientation) {
                console.log("Vetores devem ter mesmo tamanho e mesma orientação para soma");
                return;
            }

            let newElements;
            if (a.orientation === "row") {
                newElements = a.elements.map((val, i) => val + b.elements[i]);
            } else {
                newElements = a.elements.map((val, i) => [val[0] + b.elements[i][0]]);
            }

            return new Vector(a.dim, newElements, a.orientation);
        }

        console.log("Objetos inválidos para soma");
        return;
    }

    // Método para multiplicação (escalar × matriz/vetor ou matriz × matriz)
    static times(a, b) {
        // Caso escalar × matriz ou vetor
        if (typeof a === "number") {
            if (b instanceof Matrix) {
                if (!b.elements) { 
                console.log("Essa matriz está inválida, não é possível multiplicar.");
                return;
            }

                let newElements = [];
                for (let i = 0; i < b.rows; i++) {
                    let row = [];
                    for (let j = 0; j < b.cols; j++) {
                        row.push(b.get(i, j) * a); // multiplica cada elemento pelo escalar
                    }
                    newElements.push(row);
                }
                return new Matrix(b.rows, b.cols, newElements);
            }

            if (b instanceof Vector) {
                if (!b.elements) { 
                console.log("Esse vetor está inválido, não é possível multiplicar.");
                return;
            }
                let newElements;
                if (b.orientation === "row") {
                    newElements = b.elements.map(val => val * a);
                } else {
                    newElements = b.elements.map(val => [val[0] * a]);
                }
                return new Vector(b.dim, newElements, b.orientation);
            }
        }

        // Caso número seja o segundo parâmetro (inverte a ordem e reutiliza)
        if (typeof b === "number") {
            return LinearAlgebra.times(b, a);
        }

        // Caso matriz × matriz
        if (a instanceof Matrix && b instanceof Matrix) {
            if (!a.elements || !b.elements) { 
            console.log("Uma das matrizes está inválida, não é possível multiplicar.");
            return;
        }

            if (a.cols !== b.rows) {
                console.log("As dimensões das matrizes não permitem multiplicação");
                return;
            }

            let newElements = [];
            for (let i = 0; i < a.rows; i++) {
                let row = [];
                for (let j = 0; j < b.cols; j++) {
                    let sum = 0;
                    for (let k = 0; k < a.cols; k++) {
                        sum += a.get(i, k) * b.get(k, j); // soma produto dos elementos
                    }
                    row.push(sum);
                }
                newElements.push(row);
            }

            return new Matrix(a.rows, b.cols, newElements);
        }

        // Caso vetor x vetor
        if (a instanceof Vector && b instanceof Vector) {
            if (!a.elements || !b.elements) {
            console.log("Um dos vetores está inválido, não é possível multiplicar.");
            return;
        }

            if (a.dim !== b.dim || a.orientation !== b.orientation) {
                console.log("Vetores devem ter mesmo tamanho e mesma orientação para multiplicação");
                return;
            }
            let newElements = [];
            if (a.orientation === "row") {
                for (let i = 0; i < a.dim; i++) {
                    newElements.push(a.elements[i] * b.elements[i]);
                }
            }
            else {
                for (let i = 0; i < a.dim; i++) {
                     newElements.push([a.elements[i][0] * b.elements[i][0]]);
                }
            }
            return new Vector(a.dim, newElements, a.orientation);
        }
            
        



        console.log("Objetos inválidos para multiplicação");
        return;
    }

    static dot(a,b) {
        if (a instanceof Matrix && b instanceof Matrix) {
            if (!a.elements || !b.elements) { 
            console.log("Uma das matrizes está inválida, não é possível multiplicar.");
            return;
        }

            if (a.cols !== b.rows) {
                console.log("As dimensões das matrizes não permitem multiplicação");
                return;
            }

            let newElements = [];
            for (let i = 0; i < a.rows; i++) {
                let row = [];
                for (let j = 0; j < b.cols; j++) {
                    let sum = 0;
                    for (let k = 0; k < a.cols; k++) {
                        sum += a.get(i, k) * b.get(k, j); // soma produto dos elementos
                    }
                    row.push(sum);
                }
                newElements.push(row);
            }

            return new Matrix(a.rows, b.cols, newElements);
            
        }
        console.log("Objetos inválidos para multiplicação de Matrizes");
        return;
    }



    static gauss(a) { // na primeira parte dessa função definimos as 2 operações que serão usadas na matriz, depois disso a matriz será percorrida, achando o pivô de cada linha e zerando os elementos abaixo dele
        if (a instanceof Matrix) {
            if (!a.elements) { 
            console.log("A matriz está inválida, não é possível realizar a eliminação gaussiana.");
            return;
        }

        const m = a.rows
        const n = a.cols
        let r = 0 // linha atual do pivô

        function swapRows(i, j) { // operação troca de linhas da matriz
            const temp = a.elements[i]
            a.elements[i] = a.elements[j]
            a.elements[j] = temp
        }

        function eliminateRow(i, r, c) { // operação de multiplicar uma linha e somar com outra, usada pra zerar o elemento
            // i é a linha abaixo do pivô, r é a linha do pivô, c é coluna
            const factor = a.get(i,c) / a.get(r,c) 

            for (let j = c; j < n; j++) { // usa a variável da coluna para poder alterar todas as colunas da linha que o elemento foi zerado
                const newVal = a.get(i,j) - factor * a.get(r,j) // realiza o cálculo da operação, diminuindo da linha abaixo o pivô vezes o fator necessário para zerar
                a.set(i, j, newVal)

            }
        }

        for (let c = 0; c < n; c++) { // percorrer cada coluna

            let pivoRow = r; // procura o pivô na coluna que está sendo percorrida

            while (pivoRow < m && a.get(pivoRow, c) === 0) { // caso os primeiros elementos sejam zero pula para procurar a próxima linha
                pivoRow++
            }

            if (pivoRow === m) continue; // caso não haja pivô, ele passa para a próxima coluna
            
            if (pivoRow !== r) { // caso o primeiro elemento diferente de zero não esteja na linha atual, trocamos as linhas de posição
                swapRows(r, pivoRow)
            }

            for (let i = r + 1; i < m; i++) { // agora que temos o pivô indetificado percorremos as linhas abaixo do pivô
                eliminateRow(i, r, c); // zera o elemento na coluna atual 
            }

            r++ // agora repetimos o for tentando achar o pivô da próxima linha


        }

        return a;

        }
        console.log("Objeto inválido para eliminação gaussiana")
        return;

    }

    static solve(a) {
        if (a instanceof Matrix) {
            if (!a.elements) {
                console.log("A matriz está inválida, não é possível solucionar o sistema")
                return;
            }


            const m = a.rows;
            const n = a.cols;

            if (n !== m + 1) { // checagem para verificar se a Matriz está aumentada
                console.log("A matriz deve ser aumentada (n colunas = m linhas + 1)")
                return;
            }

            this.gauss(a); // aplica elimanção gaussiana na Matriz

            // vai ser um vetor coluna aonde será armazenada a solução do sistema
            const x = new Vector(m, Array(m).fill().map(() => [0]), "column");


            for (let i = m-1; i >=0; i--) { // começa pela última linha e vai subindo
                let ctn = a.get(i, n-1); // pega o elemento da última coluna da linha que está sendo percorrida atualmente, o termo constante

                for (let j = i+1; j < m; j++) { // não vai ser rodado na primeira vez pq só existe 1 variável, então o calculo não é necessário
                    ctn -= a.get(i,j) * x.get(j); // vai ir diminuindo ctn conforme os valores na direita do pivô, que são calculados com os valores de Xn já achados
                }


                const xi = ctn / a.get(i,i); //acha o valor de Xn dividindo ctn pelo cofator do pivô da linha atual
                x.set(i, xi); // vai construindo o vetor coluna de baixo pra cima com os valores achados

            }

            return x; // retorna o vetor solução

            




        }
        console.log("Objeto inválido para a solução de um sistema de equações lineares")
        return;

    }


}

    

module.exports = LinearAlgebra;
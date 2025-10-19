const Vector = require("./Vector");
const LinearAlgebra = require("./LinearAlgebra");
const Matrix = require("./Matrix");


class Transformations {

    static translate2D(vector, dx,dy) {

        if (!(vector instanceof Vector)) {
            console.log("O parâmetro precisa ser um vetor!")
            return;
        }

        if (vector.dim !== 2) {
            console.log("Essa transformação é apenas para vetores 2D!")
            return;
        }

        //pega os valores do vetor no parâmetro pra construir a matriz
        const x1 = vector.get(0)
        const y1 = vector.get(1)


        //matriz da translação com dx e dy fornecidos no parâmetro 
        const m1 = new Matrix(3, 3, [
            [1, 0, dx],
            [0, 1, dy],
            [0, 0, 1]
        ]);

        //matriz com os valores pegos do vetor
        const m2 = new Matrix(3, 1, [
            [x1],
            [y1],
            [1]
        ]);

        //faz o produto das duas matrizes e depois pega os valores dela para transformar em vetor depois
        //as entradas e sáidas precisam ser vetores, mas dentro da função se trabalha com matrizes
        const result = LinearAlgebra.times(m1,m2)
        const x2 = result.get(0,0)
        const y2 = result.get(1,0)
        
        //vetor construído com os dados pegos da matriz resultado
        const v = new Vector(x2,y2)
        
        //mostra o vetor no console
        v.print();

    }

    static translate3D(vector, dx,dy,dz) { 

        if (!(vector instanceof Vector)) {
            console.log("O parâmetro precisa ser um vetor!")
            return;
        }

        if (vector.dim !== 3) {
            console.log("Essa transformação é apenas para vetores 3D!")
            return;
        }

        const x1 = vector.get(0)
        const y1 = vector.get(1)
        const z1 = vector.get(2)


        const m1 = new Matrix(4, 4, [
            [1, 0, 0, dx],
            [0, 1, 0, dy],
            [0, 0, 1, dz],
            [0, 0, 0, 1]
        ]);


        const m2 = new Matrix(4, 1, [
            [x1],
            [y1],
            [z1],
            [1]
        ]);

        const result = LinearAlgebra.times(m1,m2)
        const x2 = result.get(0,0)
        const y2 = result.get(1,0)
        const z2 = result.get(2,0)
        
        const v = new Vector(x2,y2,z2)
        
        v.print();

    }    

    
    






}

module.exports = Transformations
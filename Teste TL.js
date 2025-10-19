const Matrix = require("./Matrix");
const Vector = require("./Vector");
const LinearAlgebra = require("./LinearAlgebra");
const Transformations = require("./Transformations");

const v2D = new Vector(2,5)
const v3D = new Vector(2,5,8)



Transformations.translate2D(v2D, 3,4)
console.log("////////////////////")
Transformations.translate3D(v3D, 3,6,9)












import { ArraySimples } from "./ArraySimples";

const numeros = new ArraySimples([1, 2, 2, 3, 4, 4, 5]);
const numerosUnicos = numeros.removeDuplicado();
console.log('Array de Números:', numerosUnicos);

const numerosIguais = new ArraySimples([7, 7, 7, 7]);
const numerosIguaisUnicos = numerosIguais.removeDuplicado();
console.log('Array com todos os elementos iguais:', numerosIguaisUnicos);

const arrayVazia = new ArraySimples([]);
const arrayVaziaUnica = arrayVazia.removeDuplicado();
console.log('Array Vazia:', arrayVaziaUnica);

const strings = new ArraySimples(["maçã", "banana", "maçã", "laranja"]);
const stringsUnicas = strings.removeDuplicado();
console.log('Array de Strings:', stringsUnicas);

const chars = new ArraySimples(["a", "b", "a", "c", "b"]);
const charsUnicos = chars.removeDuplicado();
console.log('Array de Strings (caracteres):', charsUnicos);

const misto = new ArraySimples([1, "1", 2, "2", 1, "1"]);
const mistoUnico = misto.removeDuplicado();
console.log('Array de Tipos Mistos:', mistoUnico);

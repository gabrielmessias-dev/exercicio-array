export class ArraySimples {
    private arrayInicial: any[] = [];

    constructor(array: any[]) {
        this.arrayInicial = array;
    }

    public removeDuplicado() {
        let newArray: any[] = [];

        for (let array of this.arrayInicial) {
            if (newArray.indexOf(array) === -1) {
                newArray.push(array);
            }
        }
        return newArray;

    }
}
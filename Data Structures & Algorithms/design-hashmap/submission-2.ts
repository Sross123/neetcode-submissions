class MyHashMap {
    private size: number;
    private bucket: [number, number][][]

    constructor(){
        this.size = 1000;
        this.bucket = Array.from({length: this.size}, ()=> []);
    }

    private hash(key: number): number{
        return key % this.size;
    }

    /**
     * @param {number} key
     * @param {number} value
     * @return {void}
     */
    put(key: number, value: number): void { 
        const bucket = this.bucket[this.hash(key)];

        for(let i = 0; i < bucket.length; i++){
            if(bucket[i][0] === key){
                bucket[i][1] = value;
                return ;
            }
        }
        bucket.push([key, value])
    }

    /**
     * @param {number} key
     * @return {number}
     */
    get(key: number): number { 
        const bucket = this.bucket[this.hash(key)];

        for(let i = 0; i < bucket.length; i++){
            if(bucket[i][0] === key){
                return bucket[i][1]
            }
        }
        return -1;
    }

    /**
     * @param {number} key
     * @return {void}
     */
    remove(key: number): void {
        const bucket = this.bucket[this.hash(key)];

        for(let i = 0; i < bucket.length; i++){
            if(bucket[i][0] === key){
                bucket.splice(i, 1);
                return;
            }
        }
    }
}

/**
 * Your MyHashMap object will be instantiated and called as such:
 * var obj = new MyHashMap()
 * obj.put(key,value)
 * var param_2 = obj.get(key)
 * obj.remove(key)
 */

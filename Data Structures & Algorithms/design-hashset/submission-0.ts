class MyHashSet {
    private size: number;
    private bucket: number[][];

    constructor() {
        this.size = 100;
        this.bucket = Array.from({length: this.size}, ()=> []);
    }

    private hash(key: number):number{
        return key % this.size;
    }

    /**
     * @param {number} key
     * @return {void}
     */
    add(key: number): void {
        const bucket = this.bucket[this.hash(key)];

        for(let i = 0; i < bucket.length; i++){
            if(bucket[i] === key){
                return ;
            }
        }

        bucket.push(key)
    }

    /**
     * @param {number} key
     * @return {void}
     */
    remove(key: number): void {
        const bucket = this.bucket[this.hash(key)];

        for(let i = 0; i < bucket.length; i++){
            if(bucket[i] === key){
                bucket.splice(i, 1);
                return;
            }
        }
    }

    /**
     * @param {number} key
     * @return {boolean}
     */
    contains(key: number): boolean {
        const bucket = this.bucket[this.hash(key)];

        for(let i = 0; i < bucket.length; i++){
            if(bucket[i] === key){
                return true;
            }
        }
        return false;
    }
}

/**
 * Your MyHashSet object will be instantiated and called as such:
 * var obj = new MyHashSet()
 * obj.add(key)
 * obj.remove(key)
 * var param_3 = obj.contains(key)
 */

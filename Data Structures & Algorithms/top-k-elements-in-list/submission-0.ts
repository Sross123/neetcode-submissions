class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums: number[], k: number): number[] {
        const map = new Map<number, number>();
        const buckets: number[][] = Array.from({length: nums.length + 1}, ()=> []);
        const result: number[] = []

        for(let i = 0; i < nums.length; i++){
            if(map.has(nums[i])){
                map.set(nums[i], map.get(nums[i]!) + 1)
            }else{
                map.set(nums[i], 1)
            }
        }

        for(const [n, counts] of map){
            buckets[counts].push(n)
        }

        for(let i = buckets.length - 1; i >= 0; i--){
            for(const nums of buckets[i]){
                result.push(nums);
                if(result.length === k){
                    return result;
                }
            }
        }
        return result
    }
}

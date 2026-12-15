class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums: number[], k: number): number[] {
        const map = new Map<number, number>();
        const bucket: number[][] = Array.from({ length: nums.length + 1 }, () => []);
        const result: number[] = [];

        for (let i = 0; i <= nums.length - 1; i++) {
            map.set(nums[i], (map.get(nums[i]) ?? 0) + 1)
        }

        for (let [index, count] of map) {
            bucket[count].push(index)
        }

        for (let i = bucket.length - 1; i >= 0; i--) {
            for (let nums of bucket[i]) {
                if (result.length === k) {
                    return result;
                } else {
                    result.push(nums)
                }
            }
        }
        return result;
    }
}
